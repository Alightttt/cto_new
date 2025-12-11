'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage as ChatMessageType, ChatStreamResponse } from '@fullstack-monorepo/shared';
import { chatStyles } from './styles';

interface ChatInterfaceProps {
  sessionId: string;
  userId: string;
  apiUrl: string;
  onBack: () => void;
}

export function ChatInterface({ sessionId, userId, apiUrl, onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const eventSourceRef = useRef<EventSource | null>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Load existing messages when component mounts
    loadMessages();

    return () => {
      // Clean up EventSource when component unmounts
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
    };
  }, [sessionId]);

  const loadMessages = async () => {
    try {
      const response = await fetch(`${apiUrl}/chat/sessions/${sessionId}/messages`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setMessages(data.data || []);
        }
      }
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const sendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      sessionId,
      role: 'user',
      content: message.trim(),
      createdAt: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    setIsStreaming(true);
    setError(null);

    // Add empty assistant message that will be populated with streaming
    const assistantMessageId = `temp-${Date.now()}`;
    const assistantMessage: ChatMessageType = {
      id: assistantMessageId,
      sessionId,
      role: 'assistant',
      content: '',
      createdAt: new Date(),
    };
    setMessages(prev => [...prev, assistantMessage]);

    try {
      // Create EventSource for streaming response
      const eventSource = new EventSource(
        `${apiUrl}/chat/stream?sessionId=${sessionId}&message=${encodeURIComponent(message.trim())}`
      );

      eventSourceRef.current = eventSource;

      let accumulatedContent = '';

      eventSource.onmessage = (event) => {
        try {
          const data: ChatStreamResponse = JSON.parse(event.data);
          
          if (data.type === 'message' && data.content) {
            accumulatedContent += data.content;
            
            setMessages(prev => prev.map(msg => 
              msg.id === assistantMessageId 
                ? { ...msg, content: accumulatedContent }
                : msg
            ));
          }
          
          if (data.type === 'done') {
            setIsStreaming(false);
            eventSource.close();
          }
          
          if (data.type === 'error') {
            setError(data.error || 'An error occurred');
            setIsStreaming(false);
            eventSource.close();
            
            // Remove the temporary assistant message
            setMessages(prev => prev.filter(msg => msg.id !== assistantMessageId));
          }
        } catch (err) {
          console.error('Error parsing streaming data:', err);
        }
      };

      eventSource.onerror = (event) => {
        console.error('Stream error:', event);
        setError('Connection lost. Please try again.');
        setIsStreaming(false);
        eventSource.close();
      };

    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message. Please try again.');
      setIsLoading(false);
      setIsStreaming(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(date));
  };

  return (
    <div style={chatStyles.container}>
      {/* Header */}
      <div style={chatStyles.header}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={onBack}
            style={{
              padding: '0.5rem',
              backgroundColor: 'transparent',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              color: '#6b7280',
              transition: 'background-color 0.2s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = '#f3f4f6';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            ←
          </button>
          <div>
            <h2 style={{ margin: 0, color: '#1f2937', fontSize: '1.25rem', fontWeight: '600' }}>
              Future You
            </h2>
            <p style={{ margin: 0, color: '#6b7280', fontSize: '0.875rem' }}>
              {isStreaming ? 'Thinking...' : 'Ready to help'}
            </p>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div style={{
          padding: '1rem',
          backgroundColor: '#fef2f2',
          borderBottom: '1px solid #fecaca',
          color: '#dc2626',
        }}>
          {error}
          <button
            onClick={() => setError(null)}
            style={{
              float: 'right',
              background: 'none',
              border: 'none',
              color: '#dc2626',
              cursor: 'pointer',
              fontSize: '1.25rem',
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Messages */}
      <div style={chatStyles.messages}>
        {messages.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: '#6b7280',
            textAlign: 'center',
            padding: '2rem',
          }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              backgroundColor: '#e5e7eb',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1rem',
              fontSize: '2rem',
            }}>
              🤖
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.125rem', fontWeight: '600' }}>
              Welcome to your Future You chat
            </h3>
            <p style={{ margin: 0, lineHeight: '1.6' }}>
              Ask me anything about the decision you're facing, and I'll help you explore it from the perspective of your future self.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              style={{
                ...chatStyles.message,
                ...(message.role === 'user' ? chatStyles.userMessage : chatStyles.assistantMessage),
              }}
            >
              <div style={{ 
                fontSize: '0.875rem',
                color: '#6b7280',
                marginBottom: '0.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}>
                <span style={{ fontWeight: '500' }}>
                  {message.role === 'user' ? 'You' : 'Future You'}
                </span>
                <span style={{ fontSize: '0.75rem' }}>
                  {formatTime(message.createdAt)}
                </span>
                {message.role === 'assistant' && isStreaming && message.id.includes('temp-') && (
                  <div style={{
                    width: '1rem',
                    height: '1rem',
                    border: '2px solid #e5e7eb',
                    borderTop: '2px solid #0ea5e9',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }} />
                )}
              </div>
              <div style={{ 
                lineHeight: '1.6',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}>
                {message.content}
                {message.role === 'assistant' && isStreaming && message.content && (
                  <span style={{
                    display: 'inline-block',
                    width: '0.5rem',
                    height: '1.25rem',
                    backgroundColor: '#0ea5e9',
                    marginLeft: '0.25rem',
                    animation: 'pulse 1s infinite',
                  }} />
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={chatStyles.inputContainer}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem' }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={isStreaming ? "Future You is thinking..." : "Ask your future self..."}
            disabled={isLoading || isStreaming}
            style={{
              ...chatStyles.input,
              flex: 1,
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading || isStreaming}
            style={chatStyles.sendButton}
          >
            {isStreaming ? (
              <div style={{
                width: '1rem',
                height: '1rem',
                border: '2px solid transparent',
                borderTop: '2px solid currentColor',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
              }} />
            ) : (
              'Send'
            )}
          </button>
        </form>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { DecisionIntakeForm } from '../components/DecisionIntakeForm';
import { ChatInterface } from '../components/ChatInterface';
import { DecisionIntake, ApiResponse, User } from '@fullstack-monorepo/shared';

export default function HomePage() {
  const [currentView, setCurrentView] = useState<'intake' | 'chat'>('intake');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  // For demo purposes, create a default user if none exists
  const ensureUser = async (): Promise<User> => {
    try {
      // Try to get or create a demo user
      const response = await fetch(`${API_URL}/users`);
      const data: ApiResponse<User[]> = await response.json();
      
      if (data.success && data.data && data.data.length > 0) {
        return data.data[0]; // Use first existing user
      }

      // Create demo user
      const createUserResponse = await fetch(`${API_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: 'Demo User',
          email: 'demo@example.com',
        }),
      });

      const createData: ApiResponse<User> = await createUserResponse.json();
      if (createData.success && createData.data) {
        return createData.data;
      }

      throw new Error('Failed to create demo user');
    } catch (error) {
      console.error('Error ensuring user:', error);
      throw error;
    }
  };

  const handleDecisionSubmit = async (decisionData: Omit<DecisionIntake, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Ensure we have a user
      let user = currentUser;
      if (!user) {
        user = await ensureUser();
        setCurrentUser(user);
      }

      // Submit decision intake
      const response = await fetch(`${API_URL}/decision-intakes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          ...decisionData,
        }),
      });

      const data: ApiResponse<DecisionIntake & { chatSessionId: string }> = await response.json();
      
      if (data.success && data.data) {
        setCurrentSessionId(data.data.chatSessionId);
        setCurrentView('chat');
      } else {
        setError(data.error || 'Failed to submit decision intake');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToIntake = () => {
    setCurrentView('intake');
    setCurrentSessionId(null);
    setError(null);
  };

  if (currentView === 'chat' && currentSessionId && currentUser) {
    return (
      <div style={{ height: '100vh' }}>
        <ChatInterface
          sessionId={currentSessionId}
          userId={currentUser.id}
          apiUrl={API_URL}
          onBack={handleBackToIntake}
        />
      </div>
    );
  }

  return (
    <main style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '2rem 1rem',
    }}>
      {error && (
        <div style={{
          maxWidth: '600px',
          margin: '0 auto 2rem auto',
          padding: '1rem',
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '0.5rem',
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
              padding: 0,
            }}
          >
            ×
          </button>
        </div>
      )}

      <DecisionIntakeForm
        onSubmit={handleDecisionSubmit}
        isLoading={isSubmitting}
      />

      <div style={{
        marginTop: '3rem',
        textAlign: 'center',
        color: '#6b7280',
        fontSize: '0.875rem',
      }}>
        <p>
          Connect your mind with your future self to make better decisions today.
        </p>
      </div>
    </main>
  );
}
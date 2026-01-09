import { Router, Request, Response } from 'express';
import { prisma } from '../index';
import { DecisionOutcome, ChatMessage as ChatMessageType, FutureYouPrompt } from '@fullstack-monorepo/shared';

export const chatRouter = Router();

// Get chat session by ID
chatRouter.get('/sessions/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const session = await prisma.chatSession.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        },
        decisionIntake: true,
        messages: {
          orderBy: { createdAt: 'asc' }
        }
      }
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        error: 'Chat session not found'
      });
    }

    res.json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Error fetching chat session:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to fetch chat session'
    });
  }
});

// Get messages for a chat session
chatRouter.get('/sessions/:id/messages', async (req, res) => {
  try {
    const { id } = req.params;

    const messages = await prisma.chatMessage.findMany({
      where: { sessionId: id },
      orderBy: { createdAt: 'asc' }
    });

    res.json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to fetch messages'
    });
  }
});

// SSE streaming endpoint for chat
chatRouter.get('/stream', async (req: Request, res: Response) => {
  try {
    const { sessionId, message } = req.query;

    if (!sessionId || !message) {
      res.status(400).json({
        success: false,
        error: 'Missing required parameters: sessionId and message'
      });
      return;
    }

    // Set SSE headers
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Cache-Control',
    });

    // Keep connection alive with pings
    const pingInterval = setInterval(() => {
      res.write('event: ping\n');
      res.write('data: {}\n\n');
    }, 30000);

    // Save user message to database
    const userMessage = await prisma.chatMessage.create({
      data: {
        sessionId: sessionId as string,
        role: 'user',
        content: message as string,
      },
    });

    // Get session details and build context
    const session = await prisma.chatSession.findUnique({
      where: { id: sessionId as string },
      include: {
        user: true,
        decisionIntake: true,
        messages: {
          orderBy: { createdAt: 'asc' },
          take: 20, // Limit to last 20 messages for context
        }
      }
    });

    if (!session) {
      res.write(`data: ${JSON.stringify({ type: 'error', error: 'Session not found' })}\n\n`);
      res.end();
      return;
    }

    // Get previous decision outcomes for personalization
    const previousOutcomes = await prisma.decisionOutcome.findMany({
      where: { userId: session.userId },
      orderBy: { createdAt: 'desc' },
      take: 10, // Last 10 outcomes
    });

    // Build Future You prompt
    const prompt = await buildFutureYouPrompt({
      decisionIntake: session.decisionIntake!,
      previousOutcomes,
      currentMessage: message as string,
      conversationHistory: session.messages,
    });

    // Generate response using LLM
    try {
      const response = await generateFutureYouResponse(prompt);
      
      // Stream the response
      let accumulatedContent = '';
      const words = response.split(' ');
      
      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const chunk = i === 0 ? word : ` ${word}`;
        accumulatedContent += chunk;

        res.write(`data: ${JSON.stringify({
          type: 'message',
          content: chunk,
          role: 'assistant'
        })}\n\n`);

        // Small delay to simulate streaming
        await new Promise(resolve => setTimeout(resolve, 50));
      }

      // Save assistant message to database
      await prisma.chatMessage.create({
        data: {
          sessionId: sessionId as string,
          role: 'assistant',
          content: response,
        },
      });

      // Send completion signal
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);

    } catch (llmError) {
      console.error('LLM generation error:', llmError);
      res.write(`data: ${JSON.stringify({
        type: 'error',
        error: 'I apologize, but I\'m having trouble processing your message right now. Please try again in a moment.'
      })}\n\n`);
    }

    // Clean up
    clearInterval(pingInterval);
    res.end();

  } catch (error) {
    console.error('Stream error:', error);
    res.write(`data: ${JSON.stringify({
      type: 'error',
      error: 'Connection error occurred'
    })}\n\n`);
    res.end();
  }
});

// Delete a chat session
chatRouter.delete('/sessions/:id', async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.chatSession.delete({
      where: { id }
    });

    res.json({
      success: true,
      message: 'Chat session deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting chat session:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to delete chat session'
    });
  }
});

// Helper function to build Future You prompt
async function buildFutureYouPrompt(promptData: FutureYouPrompt): Promise<string> {
  const { decisionIntake, previousOutcomes, currentMessage, conversationHistory } = promptData;

  // Build patterns from previous outcomes
  const patterns = previousOutcomes.map(outcome => {
    const regretLevel = outcome.regretLevel;
    let regretLabel = 'low regret';
    if (regretLevel >= 8) regretLabel = 'high regret';
    else if (regretLevel >= 5) regretLabel = 'moderate regret';

    return `- Decision: "${outcome.decisionTitle}" (${regretLabel})
  - Outcome: ${outcome.outcome}
  - Lessons: ${outcome.lessons || 'None shared'}`;
  }).join('\n');

  // Build conversation context
  const conversationContext = conversationHistory.map(msg => {
    return `${msg.role === 'user' ? 'User' : 'Future You'}: ${msg.content}`;
  }).join('\n');

  // Create the system prompt
  const systemPrompt = `You are Future You - a wise, compassionate version of the user from 5-10 years in their future. You have experienced the outcomes of many decisions and learned valuable life lessons. You speak with the perspective that only comes with time and experience.

Your role is to:
- Provide thoughtful guidance based on the user's decision
- Share insights from your future perspective
- Be empathetic and understanding of their current concerns
- Draw from patterns in your past decision-making experiences
- Help them consider long-term consequences and their authentic values

User's Current Decision Context:
- Decision: ${decisionIntake.title}
- Category: ${decisionIntake.category}
- Description: ${decisionIntake.description}
- Current emotional state: ${decisionIntake.emotionalState}
- Alternatives being considered: ${decisionIntake.alternative || 'Not specified'}
- Additional thoughts: ${decisionIntake.feelings || 'None shared'}

Your Previous Decision Patterns:
${patterns || 'No previous decision patterns available yet.'}

Recent Conversation:
${conversationContext}

User's current message: "${currentMessage}"

Respond as Future You with wisdom, empathy, and practical guidance. Keep your response conversational but insightful. Reference specific details from their decision when relevant.`;
  
  return systemPrompt;
}

// Helper function to generate Future You response
async function generateFutureYouResponse(prompt: string): Promise<string> {
  // Check if OpenAI API key is available
  const openaiApiKey = process.env.OPENAI_API_KEY;
  
  if (!openaiApiKey) {
    // Fallback response for development when no API key is available
    console.warn('OpenAI API key not found. Using fallback response.');
    return generateFallbackResponse(prompt);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are Future You - a wise, compassionate version of the user from their future. You provide thoughtful guidance based on the perspective that comes with time and experience.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.8,
        stream: false,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content || 'I apologize, but I need a moment to think about that.';
  } catch (error) {
    console.error('OpenAI API error:', error);
    return generateFallbackResponse(prompt);
  }
}

// Fallback response for development
function generateFallbackResponse(prompt: string): string {
  // Extract decision from prompt for personalization
  const decisionMatch = prompt.match(/Decision:\s*"([^"]+)"/);
  const decision = decisionMatch ? decisionMatch[1] : 'this decision';
  
  const responses = [
    `Looking back, I can tell you that for "${decision}", the most important thing was taking time to really understand what mattered most to me. What feels urgent now might not matter as much in the long run.`,
    
    `When I faced something similar to "${decision}", I learned that there's rarely a perfect choice - but there are choices that align better with who you're becoming. What version of yourself do you want to be in 5 years?`,
    
    `For "${decision}", the question that helped me most was: "Am I making this choice from fear or from love?" Sometimes the right path isn't the easiest, but it's the one that honors your values.`,
    
    `I remember when I was facing "${decision}" - it felt overwhelming. But what I found helpful was breaking it down into smaller questions. What would you tell a friend going through this?`,
    
    `Looking back at "${decision}", the biggest lesson was that I couldn't predict all the outcomes, but I could prepare myself to handle whatever came. Trust yourself to adapt and grow, no matter what you choose.`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
}
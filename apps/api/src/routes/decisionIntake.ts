import { Router } from 'express';
import { prisma } from '../index';
import { DecisionIntake, ApiResponse } from '@fullstack-monorepo/shared';

export const decisionIntakeRouter = Router();

// Create a new decision intake
decisionIntakeRouter.post('/', async (req, res) => {
  try {
    const { userId, title, description, category, emotionalState, alternative, feelings } = req.body;

    if (!userId || !title || !description || !category || !emotionalState) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'userId, title, description, category, and emotionalState are required'
      });
    }

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const decisionIntake = await prisma.decisionIntake.create({
      data: {
        userId,
        title,
        description,
        category,
        emotionalState,
        alternative,
        feelings,
      },
    });

    // Create a chat session for this decision intake
    const chatSession = await prisma.chatSession.create({
      data: {
        userId,
        decisionIntakeId: decisionIntake.id,
        title: `Discussion about: ${title}`,
      },
    });

    res.status(201).json({
      success: true,
      data: {
        ...decisionIntake,
        chatSessionId: chatSession.id,
      },
      message: 'Decision intake created successfully'
    });
  } catch (error) {
    console.error('Error creating decision intake:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to create decision intake'
    });
  }
});

// Get decision intake by ID
decisionIntakeRouter.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const decisionIntake = await prisma.decisionIntake.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        },
        chatSession: true
      }
    });

    if (!decisionIntake) {
      return res.status(404).json({
        success: false,
        error: 'Decision intake not found'
      });
    }

    res.json({
      success: true,
      data: decisionIntake
    });
  } catch (error) {
    console.error('Error fetching decision intake:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to fetch decision intake'
    });
  }
});

// Get all decision intakes for a user
decisionIntakeRouter.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const decisionIntakes = await prisma.decisionIntake.findMany({
      where: { userId },
      include: {
        chatSession: {
          select: { id: true, createdAt: true, updatedAt: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json({
      success: true,
      data: decisionIntakes
    });
  } catch (error) {
    console.error('Error fetching user decision intakes:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to fetch decision intakes'
    });
  }
});

// Create decision outcome (feedback loop)
decisionIntakeRouter.post('/:id/outcome', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, outcome, regretLevel, lessons } = req.body;

    // Verify decision intake exists
    const decisionIntake = await prisma.decisionIntake.findUnique({
      where: { id },
      include: { user: true }
    });

    if (!decisionIntake) {
      return res.status(404).json({
        success: false,
        error: 'Decision intake not found'
      });
    }

    if (decisionIntake.userId !== userId) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: 'You can only create outcomes for your own decisions'
      });
    }

    const decisionOutcome = await prisma.decisionOutcome.create({
      data: {
        userId,
        decisionTitle: decisionIntake.title,
        decisionDesc: decisionIntake.description,
        outcome,
        regretLevel,
        lessons,
      },
    });

    res.status(201).json({
      success: true,
      data: decisionOutcome,
      message: 'Decision outcome recorded successfully'
    });
  } catch (error) {
    console.error('Error creating decision outcome:', error);
    res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to create decision outcome'
    });
  }
});
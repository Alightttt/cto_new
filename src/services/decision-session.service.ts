import prisma from '../config/database';
import {
  CreateDecisionSessionDTO,
  DecisionSessionDTO,
  DecisionSessionWithMessagesDTO,
  UpdateDecisionSessionDTO,
} from '../types';

export class DecisionSessionService {
  async createSession(data: CreateDecisionSessionDTO): Promise<DecisionSessionDTO> {
    const session = await prisma.decisionSession.create({
      data,
    });
    return session;
  }

  async getSessionById(id: string): Promise<DecisionSessionWithMessagesDTO | null> {
    const session = await prisma.decisionSession.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { timestamp: 'asc' },
        },
        outcomeLogs: {
          orderBy: { timestamp: 'desc' },
        },
      },
    });
    return session;
  }

  async getSessionsByUserId(userId: string): Promise<DecisionSessionDTO[]> {
    const sessions = await prisma.decisionSession.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });
    return sessions;
  }

  async getAllSessions(): Promise<DecisionSessionDTO[]> {
    const sessions = await prisma.decisionSession.findMany({
      orderBy: { updatedAt: 'desc' },
    });
    return sessions;
  }

  async updateSession(
    id: string,
    data: UpdateDecisionSessionDTO
  ): Promise<DecisionSessionDTO> {
    const session = await prisma.decisionSession.update({
      where: { id },
      data,
    });
    return session;
  }

  async deleteSession(id: string): Promise<void> {
    await prisma.decisionSession.delete({
      where: { id },
    });
  }

  async getSessionsByStatus(status: string): Promise<DecisionSessionDTO[]> {
    const sessions = await prisma.decisionSession.findMany({
      where: { status },
      orderBy: { updatedAt: 'desc' },
    });
    return sessions;
  }
}

export default new DecisionSessionService();

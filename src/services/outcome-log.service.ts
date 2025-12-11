import prisma from '../config/database';
import { CreateOutcomeLogDTO, OutcomeLogDTO } from '../types';

export class OutcomeLogService {
  async createOutcomeLog(data: CreateOutcomeLogDTO): Promise<OutcomeLogDTO> {
    const outcomeLog = await prisma.outcomeLog.create({
      data,
    });
    return outcomeLog;
  }

  async getOutcomeLogById(id: string): Promise<OutcomeLogDTO | null> {
    const outcomeLog = await prisma.outcomeLog.findUnique({
      where: { id },
    });
    return outcomeLog;
  }

  async getOutcomeLogsBySessionId(sessionId: string): Promise<OutcomeLogDTO[]> {
    const outcomeLogs = await prisma.outcomeLog.findMany({
      where: { decisionSessionId: sessionId },
      orderBy: { timestamp: 'desc' },
    });
    return outcomeLogs;
  }

  async getOutcomeLogsByUserId(userId: string): Promise<OutcomeLogDTO[]> {
    const outcomeLogs = await prisma.outcomeLog.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });
    return outcomeLogs;
  }

  async deleteOutcomeLog(id: string): Promise<void> {
    await prisma.outcomeLog.delete({
      where: { id },
    });
  }
}

export default new OutcomeLogService();

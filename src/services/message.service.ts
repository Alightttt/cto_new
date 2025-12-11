import prisma from '../config/database';
import { CreateMessageDTO, MessageDTO } from '../types';

export class MessageService {
  async createMessage(data: CreateMessageDTO): Promise<MessageDTO> {
    const message = await prisma.message.create({
      data,
    });
    return message;
  }

  async getMessageById(id: string): Promise<MessageDTO | null> {
    const message = await prisma.message.findUnique({
      where: { id },
    });
    return message;
  }

  async getMessagesBySessionId(sessionId: string): Promise<MessageDTO[]> {
    const messages = await prisma.message.findMany({
      where: { decisionSessionId: sessionId },
      orderBy: { timestamp: 'asc' },
    });
    return messages;
  }

  async getMessagesByUserId(userId: string): Promise<MessageDTO[]> {
    const messages = await prisma.message.findMany({
      where: { userId },
      orderBy: { timestamp: 'desc' },
    });
    return messages;
  }

  async deleteMessage(id: string): Promise<void> {
    await prisma.message.delete({
      where: { id },
    });
  }
}

export default new MessageService();

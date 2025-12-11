import { Request, Response } from 'express';
import messageService from '../services/message.service';
import { CreateMessageDTO } from '../types';
import { asyncHandler, AppError } from '../middleware/error-handler';

export class MessageController {
  createMessage = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateMessageDTO = req.body;
    const message = await messageService.createMessage(data);
    
    res.status(201).json({
      success: true,
      data: message,
    });
  });

  getMessageById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const message = await messageService.getMessageById(id);
    
    if (!message) {
      throw new AppError('Message not found', 404);
    }
    
    res.json({
      success: true,
      data: message,
    });
  });

  getMessagesBySessionId = asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const messages = await messageService.getMessagesBySessionId(sessionId);
    
    res.json({
      success: true,
      data: messages,
    });
  });

  deleteMessage = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await messageService.deleteMessage(id);
    
    res.json({
      success: true,
      message: 'Message deleted successfully',
    });
  });
}

export default new MessageController();

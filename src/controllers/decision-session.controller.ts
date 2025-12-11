import { Request, Response } from 'express';
import decisionSessionService from '../services/decision-session.service';
import { CreateDecisionSessionDTO, UpdateDecisionSessionDTO } from '../types';
import { asyncHandler, AppError } from '../middleware/error-handler';

export class DecisionSessionController {
  createSession = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateDecisionSessionDTO = req.body;
    const session = await decisionSessionService.createSession(data);
    
    res.status(201).json({
      success: true,
      data: session,
    });
  });

  getSessionById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const session = await decisionSessionService.getSessionById(id);
    
    if (!session) {
      throw new AppError('Decision session not found', 404);
    }
    
    res.json({
      success: true,
      data: session,
    });
  });

  getSessionsByUserId = asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.params;
    const sessions = await decisionSessionService.getSessionsByUserId(userId);
    
    res.json({
      success: true,
      data: sessions,
    });
  });

  getAllSessions = asyncHandler(async (req: Request, res: Response) => {
    const sessions = await decisionSessionService.getAllSessions();
    
    res.json({
      success: true,
      data: sessions,
    });
  });

  updateSession = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data: UpdateDecisionSessionDTO = req.body;
    const session = await decisionSessionService.updateSession(id, data);
    
    res.json({
      success: true,
      data: session,
    });
  });

  deleteSession = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await decisionSessionService.deleteSession(id);
    
    res.json({
      success: true,
      message: 'Decision session deleted successfully',
    });
  });

  getSessionsByStatus = asyncHandler(async (req: Request, res: Response) => {
    const { status } = req.params;
    const sessions = await decisionSessionService.getSessionsByStatus(status);
    
    res.json({
      success: true,
      data: sessions,
    });
  });
}

export default new DecisionSessionController();

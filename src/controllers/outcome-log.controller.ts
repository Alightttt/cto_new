import { Request, Response } from 'express';
import outcomeLogService from '../services/outcome-log.service';
import { CreateOutcomeLogDTO } from '../types';
import { asyncHandler, AppError } from '../middleware/error-handler';

export class OutcomeLogController {
  createOutcomeLog = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateOutcomeLogDTO = req.body;
    const outcomeLog = await outcomeLogService.createOutcomeLog(data);
    
    res.status(201).json({
      success: true,
      data: outcomeLog,
    });
  });

  getOutcomeLogById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const outcomeLog = await outcomeLogService.getOutcomeLogById(id);
    
    if (!outcomeLog) {
      throw new AppError('Outcome log not found', 404);
    }
    
    res.json({
      success: true,
      data: outcomeLog,
    });
  });

  getOutcomeLogsBySessionId = asyncHandler(async (req: Request, res: Response) => {
    const { sessionId } = req.params;
    const outcomeLogs = await outcomeLogService.getOutcomeLogsBySessionId(sessionId);
    
    res.json({
      success: true,
      data: outcomeLogs,
    });
  });

  deleteOutcomeLog = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await outcomeLogService.deleteOutcomeLog(id);
    
    res.json({
      success: true,
      message: 'Outcome log deleted successfully',
    });
  });
}

export default new OutcomeLogController();

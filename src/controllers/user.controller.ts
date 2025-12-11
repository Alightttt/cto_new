import { Request, Response } from 'express';
import userService from '../services/user.service';
import { CreateUserDTO } from '../types';
import { asyncHandler, AppError } from '../middleware/error-handler';

export class UserController {
  createUser = asyncHandler(async (req: Request, res: Response) => {
    const data: CreateUserDTO = req.body;
    const user = await userService.createUser(data);
    
    res.status(201).json({
      success: true,
      data: user,
    });
  });

  getUserById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = await userService.getUserById(id);
    
    if (!user) {
      throw new AppError('User not found', 404);
    }
    
    res.json({
      success: true,
      data: user,
    });
  });

  getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const users = await userService.getAllUsers();
    
    res.json({
      success: true,
      data: users,
    });
  });

  updateUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const data = req.body;
    const user = await userService.updateUser(id, data);
    
    res.json({
      success: true,
      data: user,
    });
  });

  deleteUser = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await userService.deleteUser(id);
    
    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  });
}

export default new UserController();

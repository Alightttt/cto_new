import prisma from '../config/database';
import { CreateUserDTO, UserDTO } from '../types';

export class UserService {
  async createUser(data: CreateUserDTO): Promise<UserDTO> {
    const user = await prisma.user.create({
      data,
    });
    return user;
  }

  async getUserById(id: string): Promise<UserDTO | null> {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  }

  async getUserByEmail(email: string): Promise<UserDTO | null> {
    const user = await prisma.user.findUnique({
      where: { email },
    });
    return user;
  }

  async getAllUsers(): Promise<UserDTO[]> {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users;
  }

  async updateUser(id: string, data: Partial<CreateUserDTO>): Promise<UserDTO> {
    const user = await prisma.user.update({
      where: { id },
      data,
    });
    return user;
  }

  async deleteUser(id: string): Promise<void> {
    await prisma.user.delete({
      where: { id },
    });
  }
}

export default new UserService();

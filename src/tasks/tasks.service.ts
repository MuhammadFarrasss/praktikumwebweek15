import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  findAll(userId: number) {
    return this.prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(userId: number, data: { title: string; description?: string }) {
    return this.prisma.task.create({
      data: { ...data, userId },
    });
  }

  update(userId: number, id: number, data: { completed?: boolean; title?: string }) {
    return this.prisma.task.updateMany({
      where: { id, userId },
      data,
    });
  }

  remove(userId: number, id: number) {
    return this.prisma.task.deleteMany({
      where: { id, userId },
    });
  }
}
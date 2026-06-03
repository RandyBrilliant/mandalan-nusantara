import type { PrismaClient, Village } from '@prisma/client';

export interface IVillageRepository {
  findById(id: string): Promise<Village | null>;
  findByUserAndWorld(userId: string, worldId: string): Promise<Village[]>;
}

export function createVillageRepository(prisma: PrismaClient): IVillageRepository {
  return {
    findById: (id) => prisma.village.findUnique({ where: { id } }),
    findByUserAndWorld: (userId, worldId) =>
      prisma.village.findMany({ where: { userId, worldId, deletedAt: null } }),
  };
}

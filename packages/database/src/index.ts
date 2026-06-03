import { PrismaClient } from '@prisma/client';

export type { PrismaClient };
export * from '@prisma/client';

let prisma: PrismaClient | undefined;

export function createPrismaClient(): PrismaClient {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}

export function createRepositories(client: PrismaClient) {
  return {
    user: client.user,
    village: client.village,
    world: client.world,
    mapTile: client.mapTile,
    battle: client.battle,
  };
}

export type Repositories = ReturnType<typeof createRepositories>;

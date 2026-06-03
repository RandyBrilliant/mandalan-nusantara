import { z } from 'zod';

export const mapViewportQuerySchema = z.object({
  worldId: z.string().uuid(),
  minX: z.coerce.number().int(),
  maxX: z.coerce.number().int(),
  minY: z.coerce.number().int(),
  maxY: z.coerce.number().int(),
});

export const launchMarchRequestSchema = z.object({
  originVillageId: z.string().uuid(),
  targetX: z.number().int(),
  targetY: z.number().int(),
  marchType: z.enum(['ATTACK', 'REINFORCE', 'SCOUT', 'TRADE']),
  troops: z.array(
    z.object({
      troopType: z.string(),
      count: z.number().int().positive(),
    }),
  ),
});

export type MapViewportQuery = z.infer<typeof mapViewportQuerySchema>;
export type LaunchMarchRequest = z.infer<typeof launchMarchRequestSchema>;

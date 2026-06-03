import { z } from 'zod';

export const resourceAmountsSchema = z.object({
  pangan: z.number().nonnegative(),
  kayu: z.number().nonnegative(),
  batu: z.number().nonnegative(),
  logam: z.number().nonnegative(),
  rempah: z.number().nonnegative(),
});

export const upgradeResourceFieldRequestSchema = z.object({
  fieldId: z.string().uuid(),
  targetLevel: z.number().int().min(1).max(20),
});

export const upgradeBuildingRequestSchema = z.object({
  buildingId: z.string().uuid(),
  targetLevel: z.number().int().min(1),
});

export const trainTroopsRequestSchema = z.object({
  troopType: z.enum([
    'INFANTRY',
    'SPEARMAN',
    'ARCHER',
    'CAVALRY',
    'SCOUT',
    'SIEGE',
  ]),
  quantity: z.number().int().positive(),
});

export type ResourceAmounts = z.infer<typeof resourceAmountsSchema>;
export type UpgradeResourceFieldRequest = z.infer<typeof upgradeResourceFieldRequestSchema>;
export type UpgradeBuildingRequest = z.infer<typeof upgradeBuildingRequestSchema>;
export type TrainTroopsRequest = z.infer<typeof trainTroopsRequestSchema>;

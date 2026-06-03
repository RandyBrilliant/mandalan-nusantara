import { z } from 'zod';

export const selectFactionRequestSchema = z.object({
  factionId: z.enum([
    'SRIWIJAYA',
    'MAJAPAHIT',
    'MATARAM',
    'SUNDA_GALUH',
    'BUGIS_MAKASSAR',
    'TERNATE_TIDORE',
  ]),
  villageName: z.string().min(3).max(32),
});

export type SelectFactionRequest = z.infer<typeof selectFactionRequestSchema>;

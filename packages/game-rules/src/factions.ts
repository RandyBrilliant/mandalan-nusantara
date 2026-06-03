import { FactionId } from './enums.js';

export interface FactionBonus {
  id: FactionId;
  name: string;
  focus: string;
  /** Multipliers applied in application layer; 1.0 = no change. */
  merchantSpeedMultiplier: number;
  tradeCapacityMultiplier: number;
  attackMultiplier: number;
  defenseMultiplier: number;
  resourceProductionMultiplier: number;
  wallEffectivenessMultiplier: number;
  troopMovementSpeedMultiplier: number;
  spiceProductionMultiplier: number;
}

export const FACTION_BONUSES: Record<FactionId, FactionBonus> = {
  [FactionId.Sriwijaya]: {
    id: FactionId.Sriwijaya,
    name: 'Sriwijaya',
    focus: 'Trade, economy, logistics',
    merchantSpeedMultiplier: 1.2,
    tradeCapacityMultiplier: 1.15,
    attackMultiplier: 1,
    defenseMultiplier: 1,
    resourceProductionMultiplier: 1,
    wallEffectivenessMultiplier: 1,
    troopMovementSpeedMultiplier: 1,
    spiceProductionMultiplier: 1,
  },
  [FactionId.Majapahit]: {
    id: FactionId.Majapahit,
    name: 'Majapahit',
    focus: 'Balanced warfare',
    merchantSpeedMultiplier: 1,
    tradeCapacityMultiplier: 1,
    attackMultiplier: 1.05,
    defenseMultiplier: 1.05,
    resourceProductionMultiplier: 1,
    wallEffectivenessMultiplier: 1,
    troopMovementSpeedMultiplier: 1,
    spiceProductionMultiplier: 1,
  },
  [FactionId.Mataram]: {
    id: FactionId.Mataram,
    name: 'Mataram',
    focus: 'Production',
    merchantSpeedMultiplier: 1,
    tradeCapacityMultiplier: 1,
    attackMultiplier: 1,
    defenseMultiplier: 1,
    resourceProductionMultiplier: 1.1,
    wallEffectivenessMultiplier: 1,
    troopMovementSpeedMultiplier: 1,
    spiceProductionMultiplier: 1,
  },
  [FactionId.SundaGaluh]: {
    id: FactionId.SundaGaluh,
    name: 'Sunda Galuh',
    focus: 'Defense',
    merchantSpeedMultiplier: 1,
    tradeCapacityMultiplier: 1,
    attackMultiplier: 1,
    defenseMultiplier: 1,
    resourceProductionMultiplier: 1,
    wallEffectivenessMultiplier: 1.15,
    troopMovementSpeedMultiplier: 1,
    spiceProductionMultiplier: 1,
  },
  [FactionId.BugisMakassar]: {
    id: FactionId.BugisMakassar,
    name: 'Bugis Makassar',
    focus: 'Mobility',
    merchantSpeedMultiplier: 1,
    tradeCapacityMultiplier: 1,
    attackMultiplier: 1,
    defenseMultiplier: 1,
    resourceProductionMultiplier: 1,
    wallEffectivenessMultiplier: 1,
    troopMovementSpeedMultiplier: 1.15,
    spiceProductionMultiplier: 1,
  },
  [FactionId.TernateTidore]: {
    id: FactionId.TernateTidore,
    name: 'Ternate Tidore',
    focus: 'Rempah economy',
    merchantSpeedMultiplier: 1,
    tradeCapacityMultiplier: 1,
    attackMultiplier: 1,
    defenseMultiplier: 1,
    resourceProductionMultiplier: 1,
    wallEffectivenessMultiplier: 1,
    troopMovementSpeedMultiplier: 1,
    spiceProductionMultiplier: 1.2,
  },
};

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const FACTIONS = [
  { code: 'SRIWIJAYA', name: 'Sriwijaya' },
  { code: 'MAJAPAHIT', name: 'Majapahit' },
  { code: 'MATARAM', name: 'Mataram' },
  { code: 'SUNDA_GALUH', name: 'Sunda Galuh' },
  { code: 'BUGIS_MAKASSAR', name: 'Bugis Makassar' },
  { code: 'TERNATE_TIDORE', name: 'Ternate Tidore' },
];

async function main() {
  for (const faction of FACTIONS) {
    await prisma.faction.upsert({
      where: { code: faction.code },
      update: { name: faction.name },
      create: faction,
    });
  }

  const world = await prisma.world.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Nusantara Dev',
      status: 'PREPARING',
      mapSize: 401,
    },
  });

  console.log('Seeded factions and dev world:', world.name);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

# @mandalan/worker

BullMQ consumers for async game jobs:

- Resource production ticks
- Building / training completion
- March arrival & battle resolution
- NPC spawn (admin)

Runs as a separate process from `@mandalan/api` for horizontal scaling. See `docs/adr/003-worker-separation.md`.

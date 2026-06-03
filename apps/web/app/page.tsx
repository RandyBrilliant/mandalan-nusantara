import { MAP_SIZE } from '@mandalan/game-rules';

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24">
      <h1 className="text-4xl font-bold tracking-tight">Mandalan Nusantara</h1>
      <p className="max-w-lg text-center text-lg text-zinc-600 dark:text-zinc-400">
        Browser-based multiplayer strategy in alternate-history Nusantara. Phase 0 foundation
        is ready — gameplay arrives in Phase 1.
      </p>
      <p className="text-sm text-zinc-500">
        World map MVP: {MAP_SIZE}×{MAP_SIZE} tiles
      </p>
    </div>
  );
}

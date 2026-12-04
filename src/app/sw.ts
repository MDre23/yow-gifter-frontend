import { Serwist } from 'serwist';
import type { PrecacheEntry } from 'serwist';

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

const serwist = new Serwist({
  precacheEntries: [], // ⬅️ Aucun fichier précaché
  skipWaiting: true,
  clientsClaim: true,
  // ⬇️ Pas de runtimeCaching → rien n'est mis en cache
  runtimeCaching: [],
});

serwist.addEventListeners();
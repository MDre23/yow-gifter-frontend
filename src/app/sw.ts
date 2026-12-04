/// <reference lib="webworker" />

import { Serwist } from 'serwist';
import type { PrecacheEntry } from 'serwist';

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
};

const serwist = new Serwist({
  // ⬇️ On utilise le manifeste pour précacher l'App Shell (JS, CSS, polices, icônes)
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  // ⬇️ On laisse runtimeCaching vide pour ne PAS cacher les appels API (données fraîches à chaque fois)
  runtimeCaching: [],
});

serwist.addEventListeners();
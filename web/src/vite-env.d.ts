/// <reference types="vite/client" />
/// <reference types="svelte" />

/** L'indirizzo pubblico del sito, con la barra finale: lo scrive Vite da AI_RADAR_BASE_URL (vite.config.ts). */
declare const __INDIRIZZO_BASE__: string;

declare module '*as=srcset' {
  const srcset: string;
  export default srcset;
}
declare module '*format=webp' {
  const src: string;
  export default src;
}

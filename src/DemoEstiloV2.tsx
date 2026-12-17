import React from "react";
import { CAPITULOS } from "./escenas";
import {
  SerieSegmentos,
  construirItems,
  duracionItemsFrames,
} from "./BtsDocumental";

/**
 * Demo v2 (verificación interna): gancho completo (capítulo 0) +
 * inicio del capítulo 1 (7 s), con la voz real de la Fase 1.
 * Audio: audio/demo-narracion.mp3 (narración 0→fin seg. 2 + bloque 02
 * 0–7 s, música al 11 %).
 */
const capitulosDemo = [
  { ...CAPITULOS[0], segmentos: CAPITULOS[0].segmentos.slice(0, 2) },
  { ...CAPITULOS[1], segmentos: CAPITULOS[1].segmentos.slice(0, 1) },
];

export const ITEMS_DEMO = construirItems(
  capitulosDemo,
  new Map([["seg-02-bang.mp4", 7]]),
);

export const DemoEstiloV2: React.FC = () => (
  <SerieSegmentos items={ITEMS_DEMO} audioSrc="audio/demo-narracion.mp3" />
);

export const DURACION_DEMO_FRAMES = duracionItemsFrames(ITEMS_DEMO);

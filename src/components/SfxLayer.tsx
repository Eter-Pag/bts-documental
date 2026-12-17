import React from "react";
import { Audio, Sequence, staticFile } from "remotion";

export type SfxName =
  | "whoosh"
  | "pop"
  | "ding"
  | "riser"
  | "impacto"
  | "tecleo"
  | "obturador"
  | "error"
  | "aplauso";

interface Cue {
  /** Frame (relativo a la secuencia padre) en el que suena */
  frame: number;
  sfx: SfxName;
  volumen?: number;
}

/**
 * Capa de diseño de sonido: coloca los SFX sintetizados de public/sfx/
 * en los frames indicados. Volúmenes ya normalizados en los archivos.
 */
export const SfxLayer: React.FC<{ cues: Cue[] }> = ({ cues }) => (
  <>
    {cues.map((c, i) => (
      <Sequence key={i} from={c.frame} layout="none">
        <Audio src={staticFile(`sfx/${c.sfx}.mp3`)} volume={c.volumen ?? 0.9} />
      </Sequence>
    ))}
  </>
);

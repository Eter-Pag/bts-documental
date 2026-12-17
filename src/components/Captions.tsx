import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";

export interface Palabra {
  t: string;
  /** Inicio en segundos, relativo al segmento */
  inicio: number;
}

interface Props {
  palabras: Palabra[];
  /** Palabras por grupo en pantalla */
  grupo?: number;
  colorActivo?: string;
}

/**
 * Subtítulos palabra por palabra con tiempos exactos de Whisper
 * (mismo enfoque que el iceberg): grupos cortos, palabra activa
 * resaltada. El texto viene del guion; Whisper solo aporta tiempos.
 */
export const Captions: React.FC<Props> = ({
  palabras,
  grupo = 5,
  colorActivo = COLORS.purpleLight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  let activa = -1;
  for (let i = 0; i < palabras.length; i++) {
    if (palabras[i].inicio <= t) activa = i;
    else break;
  }
  if (activa < 0) return null;

  const inicioGrupo = Math.floor(activa / grupo) * grupo;
  const visibles = palabras.slice(inicioGrupo, inicioGrupo + grupo);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 54,
        display: "flex",
        justifyContent: "center",
        fontFamily: FONT,
      }}
    >
      <div
        style={{
          background: "rgba(5,3,16,0.78)",
          borderRadius: 18,
          padding: "14px 30px",
          fontSize: 44,
          fontWeight: 800,
          color: "#fff",
          display: "flex",
          gap: 18,
          alignItems: "baseline",
        }}
      >
        {visibles.map((p, j) => {
          const idx = inicioGrupo + j;
          const esActiva = idx === activa;
          return (
            <span
              key={idx}
              style={{
                color: esActiva ? colorActivo : "#fff",
                transform: esActiva ? "scale(1.1)" : "scale(1)",
                display: "inline-block",
                padding: "0 2px",
              }}
            >
              {p.t}
            </span>
          );
        })}
      </div>
    </div>
  );
};

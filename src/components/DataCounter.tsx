import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, fmtNum } from "../theme";

interface Props {
  desde?: number;
  hasta: number;
  etiqueta: string;
  /** Frames que tarda el conteo */
  duracion?: number;
  color?: string;
  fontSize?: number;
  sufijo?: string;
}

/**
 * Contador de datos animado: la cifra sube con easing y la etiqueta
 * entra debajo. Capa gráfica propia sobre el clip (blindaje editorial).
 */
export const DataCounter: React.FC<Props> = ({
  desde = 0,
  hasta,
  etiqueta,
  duracion = 55,
  color = COLORS.gold,
  fontSize = 150,
  sufijo = "",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progreso = interpolate(frame, [0, duracion], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => 1 - Math.pow(1 - t, 3),
  });
  const valor = desde + (hasta - desde) * progreso;

  const entrada = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const pulso =
    frame > duracion && frame < duracion + 14
      ? 1 + Math.sin(((frame - duracion) / 14) * Math.PI) * 0.06
      : 1;

  return (
    <div
      style={{
        textAlign: "center",
        fontFamily: FONT,
        opacity: Math.min(1, entrada * 1.6),
        transform: `translateY(${(1 - entrada) * 40}px) scale(${pulso})`,
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 900,
          color,
          lineHeight: 1,
          textShadow: "0 8px 36px rgba(0,0,0,0.6)",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {fmtNum(valor)}
        {sufijo}
      </div>
      <div
        style={{
          marginTop: 14,
          fontSize: 34,
          fontWeight: 700,
          color: COLORS.text,
          textTransform: "uppercase",
          letterSpacing: 3,
        }}
      >
        {etiqueta}
      </div>
    </div>
  );
};

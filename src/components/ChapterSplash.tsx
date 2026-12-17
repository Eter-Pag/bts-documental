import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";

interface Props {
  numero: string;
  titulo: string;
  anio?: string;
  color?: string;
}

/**
 * Splash de capítulo: el año entra con impacto (escala desde grande),
 * el título sube debajo y una línea de acento se despliega.
 * Duración recomendada: 36-45 frames, con riser + impacto.
 */
export const ChapterSplash: React.FC<Props> = ({
  numero,
  titulo,
  anio,
  color = COLORS.purple,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const impacto = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 200, mass: 0.8 },
  });
  const escalaAnio = interpolate(impacto, [0, 1], [2.6, 1]);
  const tituloS = spring({
    frame: frame - 10,
    fps,
    config: { damping: 13, stiffness: 140 },
  });
  const linea = interpolate(frame, [16, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT,
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: COLORS.purpleLight,
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: 8,
          textTransform: "uppercase",
          opacity: Math.min(1, impacto * 1.5),
        }}
      >
        Capítulo {numero}
      </div>
      {anio ? (
        <div
          style={{
            color,
            fontWeight: 900,
            fontSize: 240,
            lineHeight: 1,
            marginTop: 10,
            transform: `scale(${escalaAnio})`,
            opacity: Math.min(1, impacto * 1.4),
            textShadow: "0 16px 60px rgba(0,0,0,0.6)",
          }}
        >
          {anio}
        </div>
      ) : null}
      <div
        style={{
          color: "#fff",
          fontWeight: 900,
          fontSize: 76,
          textTransform: "uppercase",
          maxWidth: 1400,
          lineHeight: 1.08,
          marginTop: 18,
          transform: `translateY(${(1 - tituloS) * 50}px)`,
          opacity: Math.min(1, tituloS * 1.5),
        }}
      >
        {titulo}
      </div>
      <div
        style={{
          marginTop: 30,
          height: 8,
          width: 520 * linea,
          borderRadius: 4,
          background: color,
        }}
      />
    </div>
  );
};

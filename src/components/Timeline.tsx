import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { evolvePath } from "@remotion/paths";
import { COLORS, FONT } from "../theme";

interface Props {
  anios: number[];
  /** Año activo (índice) al final de la animación */
  activo: number;
  ancho?: number;
  /** Frames que tarda en dibujarse la línea */
  duracion?: number;
}

/**
 * Línea de tiempo que se dibuja con @remotion/paths: los años aparecen
 * en orden y el activo crece con un pop. Para situar cada capítulo.
 */
export const Timeline: React.FC<Props> = ({
  anios,
  activo,
  ancho = 1500,
  duracion = 70,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progreso = interpolate(frame, [0, duracion], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pad = 70;
  const d = `M ${pad} 40 L ${ancho - pad} 40`;
  const { strokeDasharray, strokeDashoffset } = evolvePath(progreso, d);

  return (
    <div style={{ width: ancho, fontFamily: FONT }}>
      <svg width={ancho} height={150} viewBox={`0 0 ${ancho} 150`}>
        <path
          d={d}
          stroke="rgba(255,255,255,0.25)"
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={d}
          stroke={COLORS.purple}
          strokeWidth={6}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
        />
        {anios.map((anio, i) => {
          const x = pad + (i / (anios.length - 1)) * (ancho - pad * 2);
          const aparece = spring({
            frame: frame - 6 - i * 9,
            fps,
            config: { damping: 9, stiffness: 170 },
          });
          const esActivo = i === activo;
          const r = (esActivo ? 17 : 10) * Math.max(0.01, aparece);
          return (
            <g key={anio} opacity={Math.min(1, aparece * 1.5)}>
              <circle
                cx={x}
                cy={40}
                r={r}
                fill={esActivo ? COLORS.gold : COLORS.purpleLight}
                stroke="#fff"
                strokeWidth={3}
              />
              <text
                x={x}
                y={110}
                textAnchor="middle"
                fontSize={esActivo ? 44 : 32}
                fontWeight={esActivo ? 900 : 700}
                fill={esActivo ? COLORS.gold : COLORS.muted}
              >
                {anio}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

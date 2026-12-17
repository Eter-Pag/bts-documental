import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { Circle, Star, Triangle } from "@remotion/shapes";
import { COLORS } from "../theme";

/**
 * Fondo animado propio: degradado morado BTS con viñeta, formas
 * flotantes (@remotion/shapes) movidas con ruido (@remotion/noise)
 * y un grano sutil. Da profundidad sin depender de clips.
 */
export const BackgroundFX: React.FC<{ intensidad?: number }> = ({
  intensidad = 1,
}) => {
  const frame = useCurrentFrame();
  const t = frame / 30;

  const formas = [
    { x: 240, y: 200, r: 90, seed: "a" },
    { x: 1650, y: 300, r: 130, seed: "b" },
    { x: 1500, y: 820, r: 70, seed: "c" },
    { x: 380, y: 860, r: 110, seed: "d" },
    { x: 960, y: 140, r: 55, seed: "e" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1200px 800px at 50% 38%, #2e1065 0%, ${COLORS.bg} 55%, ${COLORS.bgDeep} 100%)`,
        overflow: "hidden",
      }}
    >
      {formas.map((f, i) => {
        const dx = noise2D(f.seed, t * 0.25, 0) * 60 * intensidad;
        const dy = noise2D(f.seed, 0, t * 0.25) * 45 * intensidad;
        const rot = noise2D(f.seed, t * 0.15, 5) * 40;
        const comun: React.CSSProperties = {
          position: "absolute",
          left: f.x + dx,
          top: f.y + dy,
          opacity: 0.16,
          transform: `rotate(${rot}deg)`,
        };
        if (i % 3 === 0)
          return (
            <div key={i} style={comun}>
              <Circle radius={f.r} fill={COLORS.purple} />
            </div>
          );
        if (i % 3 === 1)
          return (
            <div key={i} style={comun}>
              <Star
                points={5}
                innerRadius={f.r * 0.45}
                outerRadius={f.r}
                fill={COLORS.pink}
              />
            </div>
          );
        return (
          <div key={i} style={comun}>
            <Triangle length={f.r * 1.6} direction="up" fill={COLORS.violet} />
          </div>
        );
      })}
      {/* viñeta */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

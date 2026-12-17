import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT } from "../theme";

interface Props {
  texto: string;
  fontSize?: number;
  color?: string;
  /** Palabras (índices) que se pintan con el color de acento */
  acentos?: number[];
  colorAcento?: string;
  /** Frames de retraso entre palabras */
  stagger?: number;
  align?: "left" | "center";
  maxWidth?: number;
}

/**
 * Texto cinético: cada palabra entra con spring (overshoot),
 * sube desde abajo y se asienta con un ligero rebote.
 */
export const KineticText: React.FC<Props> = ({
  texto,
  fontSize = 92,
  color = "#ffffff",
  acentos = [],
  colorAcento = "#c084fc",
  stagger = 4,
  align = "center",
  maxWidth = 1600,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palabras = texto.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: fontSize * 0.28,
        rowGap: fontSize * 0.12,
        maxWidth,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize,
        lineHeight: 1.08,
        textTransform: "uppercase",
        letterSpacing: 0.5,
      }}
    >
      {palabras.map((p, i) => {
        const s = spring({
          frame: frame - i * stagger,
          fps,
          config: { damping: 11, stiffness: 160, mass: 0.7 },
        });
        const y = (1 - s) * 70;
        const scale = 0.6 + 0.4 * s;
        const rotate = (1 - s) * (i % 2 === 0 ? -4 : 4);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: acentos.includes(i) ? colorAcento : color,
              opacity: Math.min(1, s * 1.6),
              transform: `translateY(${y}px) scale(${scale}) rotate(${rotate}deg)`,
              textShadow: "0 6px 30px rgba(0,0,0,0.55)",
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

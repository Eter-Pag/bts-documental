import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT } from "../theme";

interface Props {
  nombre: string;
  rol?: string;
  color?: string;
}

/**
 * Rótulo inferior: entra deslizando desde la izquierda con barra de
 * acento que se despliega. Para nombres, lugares y fechas.
 */
export const LowerThird: React.FC<Props> = ({
  nombre,
  rol,
  color = COLORS.purple,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const barra = spring({
    frame: frame - 5,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        fontFamily: FONT,
        transform: `translateX(${(1 - s) * -260}px)`,
        opacity: Math.min(1, s * 1.6),
      }}
    >
      <div
        style={{
          width: 12,
          background: color,
          borderRadius: 6,
          transform: `scaleY(${Math.max(0.01, barra)})`,
          transformOrigin: "top",
        }}
      />
      <div
        style={{
          marginLeft: 18,
          background: COLORS.panel,
          borderRadius: 16,
          padding: "16px 26px",
          backdropFilter: "blur(6px)",
        }}
      >
        <div
          style={{
            color: "#fff",
            fontWeight: 900,
            fontSize: 42,
            textTransform: "uppercase",
            lineHeight: 1.05,
          }}
        >
          {nombre}
        </div>
        {rol ? (
          <div
            style={{
              color: COLORS.purpleLight,
              fontWeight: 700,
              fontSize: 27,
              marginTop: 4,
            }}
          >
            {rol}
          </div>
        ) : null}
      </div>
    </div>
  );
};

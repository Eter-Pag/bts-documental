import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT } from "../theme";

interface Props {
  /** Ruta en public/ de la foto; si falta, se usa una tarjeta tipográfica */
  foto?: string;
  titulo: string;
  subtitulo?: string;
  ancho?: number;
  alto?: number;
  color?: string;
}

/**
 * Tarjeta con inclinación 3D (CSS 3D): entra girando sobre el eje Y,
 * se asienta con un leve balanceo y un brillo que la recorre.
 * Sirve para fotos (prioridad 2) y para fichas de datos.
 */
export const TiltCard3D: React.FC<Props> = ({
  foto,
  titulo,
  subtitulo,
  ancho = 880,
  alto = 620,
  color = COLORS.purple,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 90, mass: 0.9 },
  });
  const rotY = interpolate(s, [0, 1], [-58, 0]);
  const rotX = interpolate(s, [0, 1], [14, 0]);
  const balanceo = Math.sin(frame / 26) * 2.2;
  const brilloX = interpolate(frame, [12, 55], [-60, 160], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ perspective: 1400 }}>
      <div
        style={{
          width: ancho,
          height: alto,
          borderRadius: 28,
          overflow: "hidden",
          position: "relative",
          transform: `rotateY(${rotY + balanceo}deg) rotateX(${rotX}deg) scale(${0.85 + 0.15 * s})`,
          transformStyle: "preserve-3d",
          boxShadow: "0 40px 90px rgba(0,0,0,0.6)",
          border: `3px solid ${color}`,
          background: `linear-gradient(150deg, ${COLORS.violet} 0%, #1e1b4b 55%, ${COLORS.bgDeep} 100%)`,
          opacity: Math.min(1, s * 1.5),
        }}
      >
        {foto ? (
          <Img
            src={staticFile(foto)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : null}
        {/* brillo que recorre la tarjeta */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${brilloX}%`,
            width: "45%",
            background:
              "linear-gradient(100deg, transparent, rgba(255,255,255,0.28), transparent)",
            transform: "skewX(-18deg)",
          }}
        />
        {/* pie de la tarjeta */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "28px 34px",
            background:
              "linear-gradient(transparent, rgba(5,3,16,0.92) 45%)",
            fontFamily: FONT,
          }}
        >
          <div
            style={{
              color: "#fff",
              fontWeight: 900,
              fontSize: 52,
              textTransform: "uppercase",
              lineHeight: 1.05,
            }}
          >
            {titulo}
          </div>
          {subtitulo ? (
            <div
              style={{
                color: COLORS.purpleLight,
                fontWeight: 700,
                fontSize: 30,
                marginTop: 8,
              }}
            >
              {subtitulo}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

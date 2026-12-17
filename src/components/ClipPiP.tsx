import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { COLORS, FONT } from "../theme";

interface Props {
  /** Ruta en public/clips/; si aún no existe el clip, se muestra el marco con la etiqueta */
  src?: string;
  etiqueta: string;
  /** Año y fuente para la esquina de crédito, p. ej. "2016 · actuación en directo" */
  credito?: string;
  color?: string;
  /** Ancho del clip como fracción de pantalla (0.55–0.70 recomendado) */
  fraccion?: number;
}

/**
 * Formato por defecto para clips de terceros (blindaje editorial):
 * el clip ocupa el 55–70 % del ancho dentro de una tarjeta con borde,
 * sombra, etiqueta y crédito de año/fuente, sobre el fondo propio del
 * canal. Así la edición sustancial se ve y el vídeo no sustituye al
 * original. El clip va sin audio: la narración manda.
 */
export const ClipPiP: React.FC<Props> = ({
  src,
  etiqueta,
  credito,
  color = COLORS.purple,
  fraccion = 0.64,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 15, stiffness: 110 } });

  const ancho = Math.round(width * fraccion);
  const alto = Math.round((ancho * 9) / 16);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: ancho,
          height: alto,
          borderRadius: 22,
          overflow: "hidden",
          position: "relative",
          border: `3px solid ${color}`,
          boxShadow: "0 36px 90px rgba(0,0,0,0.65)",
          background: "#000",
          transform: `translateY(${(1 - s) * 46}px) scale(${0.96 + 0.04 * s})`,
          opacity: Math.min(1, s * 1.5),
        }}
      >
        {src ? (
          <Video
            src={src}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: `linear-gradient(150deg, #1e1b4b, ${COLORS.bgDeep})`,
              color: COLORS.muted,
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 32,
              textAlign: "center",
              padding: "0 60px",
            }}
          >
            Clip pendiente: {etiqueta}
          </div>
        )}
        {/* banda inferior con etiqueta */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "18px 24px",
            background: "linear-gradient(transparent, rgba(5,3,16,0.9) 55%)",
            fontFamily: FONT,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div
            style={{
              color: "#fff",
              fontWeight: 900,
              fontSize: 34,
              textTransform: "uppercase",
            }}
          >
            {etiqueta}
          </div>
          {credito ? (
            <div
              style={{ color: COLORS.purpleLight, fontWeight: 700, fontSize: 24 }}
            >
              {credito}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

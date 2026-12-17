import React from "react";
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

interface Props {
  /** Código Twemoji, p. ej. "1f49c" (💜) */
  codigo: string;
  size?: number;
  /** Frame local en el que aparece */
  delay?: number;
  /** Si se queda flotando con un leve vaivén */
  flotar?: boolean;
}

/**
 * Emoji Twemoji (SVG local) con entrada pop: escala con overshoot,
 * giro breve y sombra. Acompaña a la frase narrada.
 * (Sin Trail de motion-blur: su envoltorio desplaza el emoji en flex.)
 */
export const EmojiPop: React.FC<Props> = ({
  codigo,
  size = 180,
  delay = 0,
  flotar = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;
  if (local < 0) return null;

  const s = spring({
    frame: local,
    fps,
    config: { damping: 8, stiffness: 180, mass: 0.6 },
  });
  const scale = 0.2 + 0.8 * s;
  const rotate = (1 - s) * -18;
  const bob = flotar ? Math.sin(local / 14) * 8 : 0;

  return (
    <div style={{ width: size, height: size, flexShrink: 0 }}>
      <Img
        src={staticFile(`emoji/${codigo}.svg`)}
        style={{
          width: size,
          height: size,
          transform: `translateY(${bob}px) scale(${scale}) rotate(${rotate}deg)`,
          filter: "drop-shadow(0 14px 28px rgba(0,0,0,0.5))",
        }}
      />
    </div>
  );
};

import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Circle, Underline } from "@remotion/rough-notation";
import { COLORS } from "../theme";

interface Props {
  children: React.ReactNode;
  tipo?: "circulo" | "subrayado";
  color?: string;
  /** Frame local en el que empieza a dibujarse la anotación */
  delay?: number;
  /** Frames que tarda en dibujarse */
  duracion?: number;
}

/**
 * Anotación tipo rotulador (@remotion/rough-notation) para momentos
 * de análisis: rodear una fecha, subrayar una cifra, marcar un
 * fotograma congelado. Refuerza que el clip se está analizando.
 */
export const Annotate: React.FC<Props> = ({
  children,
  tipo = "circulo",
  color = COLORS.gold,
  delay = 8,
  duracion = 16,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + duracion], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (tipo === "subrayado") {
    return (
      <Underline progress={progress} color={color} strokeWidth={5}>
        {children}
      </Underline>
    );
  }
  return (
    <Circle progress={progress} color={color} strokeWidth={5}>
      {children}
    </Circle>
  );
};

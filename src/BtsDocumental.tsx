import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { CAPITULOS, FPS, type Capitulo, type Segmento } from "./escenas";
import { COLORS, FONT } from "./theme";

/**
 * Documental de BTS — estilo del iceberg (corrección de Aby, 2026-12-16):
 * un clip a pantalla completa por segmento hablado con movimiento variado,
 * etiqueta arriba a la izquierda, ficha de capítulo abajo a la izquierda,
 * subtítulos animados palabra por palabra (tiempos Whisper), splash de
 * capítulo con SFX, línea de años 2013–2026 y transiciones profesionales
 * con @remotion/transitions. Sin emojis, sin 3D, sin textos cinéticos.
 */

export const TRANS_FRAMES = 12;
const SPLASH_FRAMES = Math.round(1.4 * FPS);

export interface ItemSerie {
  capitulo: Capitulo;
  segmento: Segmento;
  indiceGlobal: number;
  esPrimeroCapitulo: boolean;
  anioAnterior: number;
}

export const construirItems = (
  capitulos: Capitulo[],
  recortes?: Map<string, number>,
): ItemSerie[] => {
  const items: ItemSerie[] = [];
  let indice = 0;
  let anioAnterior = 2013;
  for (const cap of capitulos) {
    cap.segmentos.forEach((seg, i) => {
      const recorte = recortes?.get(seg.archivo);
      const segmento =
        recorte !== undefined
          ? {
              ...seg,
              duracionSeg: recorte,
              palabras: seg.palabras.filter((p) => p.inicio < recorte),
            }
          : seg;
      items.push({
        capitulo: cap,
        segmento,
        indiceGlobal: indice++,
        esPrimeroCapitulo: i === 0,
        anioAnterior,
      });
    });
    anioAnterior = cap.anioPos;
  }
  return items;
};

export const duracionItemsFrames = (items: ItemSerie[]): number =>
  items.reduce(
    (acc, it, i) =>
      acc +
      Math.round(it.segmento.duracionSeg * FPS) +
      (i < items.length - 1 ? TRANS_FRAMES : 0),
    0,
  ) -
  (items.length - 1) * TRANS_FRAMES;

export const Toma: React.FC<{ item: ItemSerie }> = ({ item }) => {
  const frame = useCurrentFrame();
  const duracionFrames = Math.max(
    1,
    Math.round(item.segmento.duracionSeg * FPS) + TRANS_FRAMES,
  );
  const modo = item.indiceGlobal % 4;
  const zoomIn = interpolate(frame, [0, duracionFrames], [1.02, 1.14]);
  const zoomOut = interpolate(frame, [0, duracionFrames], [1.14, 1.02]);
  const panX = interpolate(frame, [0, duracionFrames], [-30, 30]);
  const punch = interpolate(frame, [0, 10, duracionFrames], [1.18, 1.06, 1.1], {
    extrapolateRight: "clamp",
  });
  const escala = modo === 0 ? zoomIn : modo === 1 ? zoomOut : modo === 2 ? 1.1 : punch;
  const x = modo === 2 ? panX : 0;
  const vertical = item.segmento.vertical === true;
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <OffthreadVideo
        src={staticFile(`segmentos/${item.segmento.archivo}`)}
        muted
        style={
          vertical
            ? {
                height: "100%",
                width: "auto",
                margin: "0 auto",
                objectFit: "cover",
                transform: `scale(${escala})`,
              }
            : {
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${escala}) translateX(${x}px)`,
              }
        }
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(5,3,16,0.62) 0%, rgba(5,3,16,0) 38%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const Etiqueta: React.FC<{ texto: string; color: string }> = ({
  texto,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame, fps, config: { damping: 150 } });
  const escala = interpolate(entrada, [0, 1], [0.7, 1]);
  const opacidad = interpolate(frame, [0, 8], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 54,
        left: 56,
        transform: `scale(${escala})`,
        transformOrigin: "left top",
        opacity: opacidad,
        backgroundColor: "rgba(10,6,32,0.85)",
        border: `3px solid ${color}`,
        borderRadius: 999,
        padding: "12px 30px",
        color: "#ffffff",
        fontFamily: FONT,
        fontSize: 36,
        fontWeight: 800,
        letterSpacing: 1,
      }}
    >
      {texto}
    </div>
  );
};

export const Ficha: React.FC<{ capitulo: Capitulo; animar: boolean }> = ({
  capitulo,
  animar,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({
    frame: frame - Math.round(1.2 * FPS),
    fps,
    config: { damping: 200 },
  });
  const x = animar ? interpolate(entrada, [0, 1], [-700, 0]) : 0;
  const opacidad = animar
    ? interpolate(frame, [Math.round(1.2 * FPS), Math.round(1.6 * FPS)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        bottom: 196,
        transform: `translateX(${x}px)`,
        opacity: opacidad,
        backgroundColor: "rgba(10,6,32,0.85)",
        borderLeft: `10px solid ${capitulo.color}`,
        borderRadius: 18,
        padding: "20px 28px",
        color: "#ffffff",
        fontFamily: FONT,
        maxWidth: 820,
      }}
    >
      <div
        style={{
          fontSize: 27,
          fontWeight: 700,
          color: capitulo.color,
          letterSpacing: 2,
        }}
      >
        CAPÍTULO {capitulo.numero} · {capitulo.anio}
      </div>
      <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.08, marginTop: 4 }}>
        {capitulo.titulo}
      </div>
      <div style={{ fontSize: 25, marginTop: 8, color: "#e9d5ff", lineHeight: 1.3 }}>
        {capitulo.dato}
      </div>
    </div>
  );
};

export const SplashCapitulo: React.FC<{ capitulo: Capitulo }> = ({
  capitulo,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame > SPLASH_FRAMES) return null;
  const entrada = spring({ frame, fps, config: { damping: 140 } });
  const escala = interpolate(entrada, [0, 1], [1.5, 1]);
  const opacidad = interpolate(frame, [SPLASH_FRAMES - 10, SPLASH_FRAMES], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(5,3,16,0.72)",
        justifyContent: "center",
        alignItems: "center",
        opacity: opacidad,
      }}
    >
      <div
        style={{
          transform: `scale(${escala})`,
          textAlign: "center",
          fontFamily: FONT,
          padding: "0 120px",
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            color: capitulo.color,
            letterSpacing: 8,
          }}
        >
          CAPÍTULO {capitulo.numero} · {capitulo.anio}
        </div>
        <div
          style={{
            fontSize: 88,
            fontWeight: 900,
            color: "#ffffff",
            marginTop: 12,
            lineHeight: 1.05,
          }}
        >
          {capitulo.titulo}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ANIOS_TICKS = [2013, 2015, 2016, 2018, 2019, 2020, 2022, 2025, 2026];

export const LineaAnios: React.FC<{
  anioPos: number;
  anioAnterior: number;
  color: string;
  animar: boolean;
}> = ({ anioPos, anioAnterior, color, animar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const x0 = 360;
  const x1 = 1560;
  const y = 940;
  const pos = (anio: number) => x0 + ((anio - 2013) / (2026 - 2013)) * (x1 - x0);
  const avance = spring({ frame, fps, config: { damping: 120 } });
  const xMarcador = animar
    ? interpolate(avance, [0, 1], [pos(anioAnterior), pos(anioPos)])
    : pos(anioPos);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <div
        style={{
          position: "absolute",
          left: x0,
          top: y,
          width: x1 - x0,
          height: 6,
          borderRadius: 3,
          backgroundColor: "rgba(255,255,255,0.28)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x0,
          top: y,
          width: Math.max(0, xMarcador - x0),
          height: 6,
          borderRadius: 3,
          backgroundColor: color,
        }}
      />
      {ANIOS_TICKS.map((anio) => (
        <div key={anio}>
          <div
            style={{
              position: "absolute",
              left: pos(anio) - 4,
              top: y - 4,
              width: 14,
              height: 14,
              borderRadius: 7,
              backgroundColor: anio <= anioPos ? color : "rgba(255,255,255,0.4)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: pos(anio) - 30,
              top: y + 18,
              width: 60,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 21,
              fontWeight: 700,
              color: anio === anioPos ? "#ffffff" : "rgba(255,255,255,0.55)",
            }}
          >
            {anio}
          </div>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: xMarcador - 13,
          top: y - 10,
          width: 26,
          height: 26,
          borderRadius: 13,
          backgroundColor: "#ffffff",
          boxShadow: "0 0 16px rgba(255,255,255,0.8)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: xMarcador - 50,
          top: y - 52,
          width: 100,
          textAlign: "center",
          fontFamily: FONT,
          fontSize: 30,
          fontWeight: 900,
          color: "#ffffff",
          textShadow: "0 2px 8px rgba(0,0,0,0.8)",
        }}
      >
        {anioPos}
      </div>
    </div>
  );
};

export const Subtitulos: React.FC<{ segmento: Segmento; color: string }> = ({
  segmento,
  color,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let indice = -1;
  for (let i = 0; i < segmento.palabras.length; i++) {
    if (segmento.palabras[i].inicio <= t) indice = i;
    else break;
  }
  if (indice < 0) return null;
  const grupo = 5;
  const inicioGrupo = Math.floor(indice / grupo) * grupo;
  const visibles = segmento.palabras.slice(inicioGrupo, inicioGrupo + grupo);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 40,
        display: "flex",
        justifyContent: "center",
        gap: 24,
        fontFamily: FONT,
        fontSize: 50,
        fontWeight: 900,
        textShadow: "0 3px 0 rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.6)",
      }}
    >
      {visibles.map((p, i) => {
        const activa = inicioGrupo + i === indice;
        return (
          <span
            key={i}
            style={{
              color: activa ? color : "#ffffff",
              transform: activa ? "scale(1.05)" : "scale(1)",
              display: "inline-block",
            }}
          >
            {p.t}
          </span>
        );
      })}
    </div>
  );
};

const ItemComp: React.FC<{ item: ItemSerie }> = ({ item }) => {
  const { capitulo, segmento } = item;
  const dramatico = capitulo.numero === "8" || capitulo.numero === "10";
  return (
    <AbsoluteFill>
      <Toma item={item} />
      <Etiqueta texto={segmento.etiqueta} color={capitulo.color} />
      <Ficha capitulo={capitulo} animar={item.esPrimeroCapitulo} />
      <LineaAnios
        anioPos={capitulo.anioPos}
        anioAnterior={item.anioAnterior}
        color={capitulo.color}
        animar={item.esPrimeroCapitulo}
      />
      <Subtitulos segmento={segmento} color={capitulo.color} />
      {item.esPrimeroCapitulo ? (
        <>
          <SplashCapitulo capitulo={capitulo} />
          <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.5} />
          {dramatico ? (
            <Sequence from={4} layout="none">
              <Audio src={staticFile("sfx/impacto.mp3")} volume={0.55} />
            </Sequence>
          ) : null}
          <Sequence from={Math.round(1.2 * FPS)} layout="none">
            <Audio src={staticFile("sfx/ding.mp3")} volume={0.22} />
          </Sequence>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const SerieSegmentos: React.FC<{
  items: ItemSerie[];
  audioSrc: string;
}> = ({ items, audioSrc }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bgDeep }}>
      <TransitionSeries>
        {items.map((item, i) => {
          const frames =
            Math.round(item.segmento.duracionSeg * FPS) +
            (i < items.length - 1 ? TRANS_FRAMES : 0);
          const timing = springTiming({
            config: { damping: 200 },
            durationInFrames: TRANS_FRAMES,
          });
          return (
            <React.Fragment key={item.indiceGlobal}>
              {i > 0 ? (
                item.esPrimeroCapitulo ? (
                  <TransitionSeries.Transition
                    presentation={slide({ direction: "from-right" })}
                    timing={timing}
                  />
                ) : i % 3 === 1 ? (
                  <TransitionSeries.Transition
                    presentation={wipe({ direction: "from-left" })}
                    timing={timing}
                  />
                ) : (
                  <TransitionSeries.Transition
                    presentation={fade()}
                    timing={timing}
                  />
                )
              ) : null}
              <TransitionSeries.Sequence durationInFrames={frames}>
                <ItemComp item={item} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>
      <Audio src={staticFile(audioSrc)} />
    </AbsoluteFill>
  );
};

export const ITEMS = construirItems(CAPITULOS);

export const BtsDocumental: React.FC = () => (
  <SerieSegmentos items={ITEMS} audioSrc="audio/narracion.mp3" />
);

export const DURACION_FRAMES = duracionItemsFrames(ITEMS);

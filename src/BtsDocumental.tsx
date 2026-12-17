import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { BackgroundFX } from "./components/BackgroundFX";
import { ChapterSplash } from "./components/ChapterSplash";
import { LowerThird } from "./components/LowerThird";
import { Captions } from "./components/Captions";
import { SfxLayer } from "./components/SfxLayer";
import { CAPITULOS, FPS, type Capitulo } from "./escenas";
import { COLORS, FONT } from "./theme";

/**
 * Composición principal del documental.
 * Estado actual: esqueleto con capítulos, splashes, transiciones y
 * huecos de clip. Cuando existan la narración (Whisper) y los clips
 * verificados en public/clips/, cada segmento mostrará su vídeo con
 * su capa gráfica y los subtítulos con tiempos exactos.
 */
const SPLASH_FRAMES = 42;

const SegmentoPlaceholder: React.FC<{
  capitulo: Capitulo;
  etiqueta: string;
  capa: string;
}> = ({ capitulo, etiqueta, capa }) => (
  <AbsoluteFill>
    <BackgroundFX intensidad={0.8} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT,
        color: COLORS.muted,
        fontSize: 34,
        fontWeight: 700,
        textAlign: "center",
        padding: "0 240px",
      }}
    >
      Clip pendiente: {etiqueta} · capa: {capa}
    </div>
    <div style={{ position: "absolute", left: 64, bottom: 64 }}>
      <Sequence from={10} layout="none">
        <LowerThird
          nombre={etiqueta}
          rol={`Capítulo ${capitulo.numero} · ${capitulo.titulo}`}
          color={capitulo.color}
        />
      </Sequence>
    </div>
  </AbsoluteFill>
);

const CapituloComp: React.FC<{ capitulo: Capitulo }> = ({ capitulo }) => {
  let cursor = SPLASH_FRAMES;
  return (
    <AbsoluteFill>
      <BackgroundFX />
      <ChapterSplash
        numero={capitulo.numero}
        titulo={capitulo.titulo}
        anio={capitulo.anio}
        color={capitulo.color}
      />
      <SfxLayer
        cues={[
          { frame: 0, sfx: "riser", volumen: 0.65 },
          { frame: 4, sfx: "impacto", volumen: 0.8 },
        ]}
      />
      {capitulo.segmentos.map((s, i) => {
        const desde = cursor;
        cursor += Math.round(s.duracionSeg * FPS);
        return (
          <Sequence
            key={i}
            from={desde}
            durationInFrames={Math.round(s.duracionSeg * FPS)}
          >
            <SegmentoPlaceholder
              capitulo={capitulo}
              etiqueta={s.etiqueta}
              capa={s.capa}
            />
            {s.palabras.length > 0 ? (
              <Captions palabras={s.palabras} colorActivo={capitulo.color} />
            ) : null}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

export const BtsDocumental: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      {/* Narración + música: se activan cuando exista public/audio/narracion.mp3 */}
      {/* <Audio src={staticFile("audio/narracion.mp3")} /> */}
      <TransitionSeries>
        {CAPITULOS.map((cap, i) => {
          const frames =
            SPLASH_FRAMES +
            cap.segmentos.reduce(
              (acc, s) => acc + Math.round(s.duracionSeg * FPS),
              0,
            );
          return (
            <React.Fragment key={cap.numero}>
              {i > 0 ? (
                <TransitionSeries.Transition
                  presentation={
                    i % 2 === 0
                      ? fade()
                      : slide({ direction: "from-right" })
                  }
                  timing={springTiming({
                    config: { damping: 20 },
                    durationInFrames: 18,
                  })}
                />
              ) : null}
              <TransitionSeries.Sequence durationInFrames={frames}>
                <CapituloComp capitulo={cap} />
              </TransitionSeries.Sequence>
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};

export const DURACION_FRAMES =
  CAPITULOS.reduce(
    (acc, cap) =>
      acc +
      SPLASH_FRAMES +
      cap.segmentos.reduce((a, s) => a + Math.round(s.duracionSeg * FPS), 0),
    0,
  ) -
  (CAPITULOS.length - 1) * 18;

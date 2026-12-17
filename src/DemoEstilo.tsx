import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { cube } from "@remotion/transitions/cube";
import { fade } from "@remotion/transitions/fade";
import { BackgroundFX } from "./components/BackgroundFX";
import { KineticText } from "./components/KineticText";
import { EmojiPop } from "./components/EmojiPop";
import { TiltCard3D } from "./components/TiltCard3D";
import { DataCounter } from "./components/DataCounter";
import { Timeline } from "./components/Timeline";
import { LowerThird } from "./components/LowerThird";
import { Captions, type Palabra } from "./components/Captions";
import { SfxLayer } from "./components/SfxLayer";
import { ThreeAccent } from "./components/ThreeAccent";
import { COLORS } from "./theme";

const fraseDemo =
  "Siete chicos de una agencia pequeña cambiaron la música pop para siempre";
const palabrasDemo: Palabra[] = fraseDemo.split(" ").map((t, i) => ({
  t,
  inicio: 0.3 + i * 0.34,
}));

const centro: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 36,
};

/**
 * Demo de estilo (~24 s): gancho cinético con 3D y emoji, tarjeta 3D,
 * contador de datos, línea de tiempo y subtítulos animados.
 * Sin voz: la narración se genera en la fase de voz aprobada.
 */
export const DemoEstilo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: COLORS.bgDeep }}>
      <TransitionSeries>
        {/* A · Gancho */}
        <TransitionSeries.Sequence durationInFrames={160}>
          <AbsoluteFill>
            <BackgroundFX />
            <div style={{ position: "absolute", top: 40, right: 70 }}>
              <ThreeAccent size={380} />
            </div>
            <div style={centro}>
              <KineticText
                texto="De 24.000 copias a los estadios"
                acentos={[1, 5]}
                fontSize={104}
              />
              <EmojiPop codigo="1f680" size={170} delay={34} />
            </div>
            <SfxLayer
              cues={[
                { frame: 2, sfx: "riser", volumen: 0.7 },
                { frame: 34, sfx: "pop" },
                { frame: 60, sfx: "whoosh", volumen: 0.6 },
              ]}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 18 }, durationInFrames: 20 })}
        />

        {/* B · Tarjeta 3D */}
        <TransitionSeries.Sequence durationInFrames={160}>
          <AbsoluteFill>
            <BackgroundFX intensidad={0.7} />
            <div style={centro}>
              <TiltCard3D
                titulo="BTS · 2013"
                subtitulo="No More Dream — el debut"
                ancho={860}
                alto={560}
              />
            </div>
            <div style={{ position: "absolute", left: 70, bottom: 70 }}>
              <Sequence from={18} layout="none">
                <LowerThird nombre="12 de junio de 2013" rol="Debut en M Countdown" />
              </Sequence>
            </div>
            <SfxLayer
              cues={[
                { frame: 4, sfx: "whoosh" },
                { frame: 22, sfx: "obturador", volumen: 0.8 },
              ]}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 20 }, durationInFrames: 20 })}
        />

        {/* C · Contador de datos */}
        <TransitionSeries.Sequence durationInFrames={160}>
          <AbsoluteFill>
            <BackgroundFX />
            <div style={centro}>
              <DataCounter
                desde={24441}
                hasta={4170000}
                etiqueta="copias en la primera semana · Arirang (2026)"
                duracion={70}
                fontSize={170}
              />
              <EmojiPop codigo="1f4c8" size={150} delay={76} />
            </div>
            <SfxLayer
              cues={[
                { frame: 2, sfx: "tecleo", volumen: 0.7 },
                { frame: 74, sfx: "ding" },
                { frame: 76, sfx: "pop", volumen: 0.8 },
              ]}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={cube({ direction: "from-right", perspective: 1600 })}
          timing={springTiming({ config: { damping: 16 }, durationInFrames: 20 })}
        />

        {/* D · Línea de tiempo */}
        <TransitionSeries.Sequence durationInFrames={160}>
          <AbsoluteFill>
            <BackgroundFX intensidad={0.8} />
            <div style={centro}>
              <KineticText
                texto="Trece años de historia"
                acentos={[0, 1]}
                fontSize={84}
              />
              <Timeline
                anios={[2013, 2015, 2016, 2018, 2020, 2022, 2025, 2026]}
                activo={7}
                ancho={1500}
                duracion={80}
              />
            </div>
            <SfxLayer
              cues={[
                { frame: 4, sfx: "tecleo", volumen: 0.6 },
                { frame: 86, sfx: "ding", volumen: 0.8 },
              ]}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({ config: { damping: 20 }, durationInFrames: 20 })}
        />

        {/* E · Subtítulos + cierre */}
        <TransitionSeries.Sequence durationInFrames={170}>
          <AbsoluteFill>
            <BackgroundFX />
            <div style={{ ...centro, paddingBottom: 120 }}>
              <KineticText
                texto="La historia completa de BTS"
                acentos={[4]}
                fontSize={96}
              />
              <EmojiPop codigo="1f49c" size={170} delay={40} />
            </div>
            <Captions palabras={palabrasDemo} />
            <SfxLayer
              cues={[
                { frame: 2, sfx: "impacto", volumen: 0.85 },
                { frame: 40, sfx: "pop" },
                { frame: 95, sfx: "aplauso", volumen: 0.7 },
              ]}
            />
          </AbsoluteFill>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

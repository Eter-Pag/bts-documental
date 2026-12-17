import React from "react";
import { Composition } from "remotion";
import { BtsDocumental, DURACION_FRAMES } from "./BtsDocumental";
import { DemoEstiloV2, DURACION_DEMO_FRAMES } from "./DemoEstiloV2";
import { FPS } from "./escenas";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BtsDocumental"
        component={BtsDocumental}
        durationInFrames={DURACION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="DemoEstiloV2"
        component={DemoEstiloV2}
        durationInFrames={DURACION_DEMO_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};

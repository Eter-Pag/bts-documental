import React from "react";
import { Composition } from "remotion";
import { BtsDocumental, DURACION_FRAMES } from "./BtsDocumental";
import { DemoEstilo } from "./DemoEstilo";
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
        id="DemoEstilo"
        component={DemoEstilo}
        durationInFrames={160 * 4 + 170 - 20 * 4}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};

import { continueRender, delayRender, staticFile } from "remotion";

// Fuente local (Montserrat variable): la carga remota de Google Fonts
// falla en el render headless, así que se sirve desde public/fonts/.
const handle = delayRender("Cargando Montserrat");
const font = new FontFace(
  "Montserrat",
  `url(${staticFile("fonts/Montserrat.ttf")}) format("truetype")`,
  { weight: "500 900" },
);
font
  .load()
  .then(() => {
    document.fonts.add(font);
    continueRender(handle);
  })
  .catch(() => continueRender(handle));

export const FONT = "Montserrat, sans-serif";

export const COLORS = {
  bg: "#0b0620",
  bgDeep: "#050310",
  purple: "#a855f7",
  purpleLight: "#c084fc",
  violet: "#7c3aed",
  gold: "#facc15",
  pink: "#f472b6",
  text: "#ffffff",
  muted: "#cbd5e1",
  panel: "rgba(10, 6, 32, 0.82)",
};

export const FPS = 30;

/** Formato de miles en español: 4.170.000 */
export const fmtNum = (n: number): string =>
  Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

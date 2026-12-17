import type { Palabra } from "./components/Captions";

export const FPS = 30;
/** Duración objetivo total (s). Se fija con la narración real. */
export const DURACION_TOTAL_SEG = 645;

export interface Segmento {
  /** Archivo esperado en public/clips/ (se rellena al descargar) */
  archivo: string;
  duracionSeg: number;
  etiqueta: string;
  /** Capa gráfica propia que acompaña al clip */
  capa: string;
  texto: string;
  palabras: Palabra[];
}

export interface Capitulo {
  numero: string;
  titulo: string;
  anio: string;
  color: string;
  duracionSeg: number;
  segmentos: Segmento[];
}

const seg = (
  archivo: string,
  duracionSeg: number,
  etiqueta: string,
  capa: string,
): Segmento => ({ archivo, duracionSeg, etiqueta, capa, texto: "", palabras: [] });

/**
 * Estructura del documental. Los tiempos son objetivo; cuando exista
 * la narración se regeneran con los tiempos exactos de Whisper
 * (mismo flujo que el iceberg: texto del guion + tiempos medidos).
 */
export const CAPITULOS: Capitulo[] = [
  {
    numero: "0", titulo: "De 24.000 copias a los estadios", anio: "2026",
    color: "#a855f7", duracionSeg: 45,
    segmentos: [
      seg("seg-01-estadio-2026.mp4", 15, "Gira Arirang 2026", "DataCounter"),
      seg("seg-01-debut-2013.mp4", 15, "Debut 2013", "Timeline"),
      seg("seg-01-onu.mp4", 15, "RM en la ONU", "TiltCard3D"),
    ],
  },
  {
    numero: "1", titulo: "Siete chicos de una agencia pequeña", anio: "2010–2013",
    color: "#38bdf8", duracionSeg: 50,
    segmentos: [
      seg("seg-02-bang.mp4", 12, "Bang Si-hyuk · Big Hit", "LowerThird"),
      seg("seg-02-rm.mp4", 13, "RM, rapero underground", "ficha"),
      seg("seg-02-entrenamiento.mp4", 12, "Entrenamiento", "DataCounter 15 h"),
      seg("seg-02-debut.mp4", 13, "Debut · 12 jun 2013", "ChapterSplash"),
    ],
  },
  {
    numero: "2", titulo: "La etapa escolar y los años duros", anio: "2013–2014",
    color: "#0ea5e9", duracionSeg: 50,
    segmentos: [
      seg("seg-03-nomoredream.mp4", 17, "No More Dream", "ficha ventas"),
      seg("seg-03-boyinluv.mp4", 16, "Boy In Luv", "Timeline"),
      seg("seg-03-army.mp4", 17, "Nace ARMY", "EmojiPop 💜"),
    ],
  },
  {
    numero: "3", titulo: "HYYH y la primera victoria", anio: "2015",
    color: "#3b82f6", duracionSeg: 45,
    segmentos: [
      seg("seg-04-ineedu.mp4", 15, "I Need U", "ficha fecha"),
      seg("seg-04-primera-victoria.mp4", 15, "Primera victoria · The Show", "EmojiPop 🏆 + ding"),
      seg("seg-04-run.mp4", 15, "Run", "parallax"),
    ],
  },
  {
    numero: "4", titulo: "Wings y los dos primeros Daesang", anio: "2016",
    color: "#6366f1", duracionSeg: 50,
    segmentos: [
      seg("seg-05-bst.mp4", 17, "Blood Sweat & Tears", "DataCounter 1M"),
      seg("seg-05-daesang-melon.mp4", 16, "Daesang · Melon 2016", "impacto"),
      seg("seg-05-mama.mp4", 17, "Artista del Año · MAMA", "LowerThird"),
    ],
  },
  {
    numero: "5", titulo: "Love Yourself: Billboard, la ONU y Citi Field", anio: "2017–2018",
    color: "#8b5cf6", duracionSeg: 95,
    segmentos: [
      seg("seg-06-dna.mp4", 16, "DNA", "ficha Hot 100"),
      seg("seg-06-micdrop.mp4", 16, "MIC Drop", "DataCounter n.º 28"),
      seg("seg-06-fakelove.mp4", 16, "Fake Love", "ficha Billboard 200"),
      seg("seg-07-onu.mp4", 16, "Discurso en la ONU", "KineticText"),
      seg("seg-07-citifield.mp4", 15, "Citi Field", "DataCounter <10 min"),
      seg("seg-07-boywithluv.mp4", 16, "Boy With Luv", "ficha récord"),
    ],
  },
  {
    numero: "6", titulo: "Map of the Soul y la gira de estadios", anio: "2019–2020",
    color: "#a855f7", duracionSeg: 50,
    segmentos: [
      seg("seg-08-rosebowl.mp4", 17, "Rose Bowl", "DataCounter 113.040"),
      seg("seg-08-wembley.mp4", 16, "Wembley", "DataCounter 114.583"),
      seg("seg-08-on.mp4", 17, "Map of the Soul: 7", "DataCounter 3.378.633"),
    ],
  },
  {
    numero: "7", titulo: "Dynamite, Butter y la cima del Hot 100", anio: "2020–2021",
    color: "#ec4899", duracionSeg: 50,
    segmentos: [
      seg("seg-09-dynamite.mp4", 17, "Dynamite", "ficha n.º 1"),
      seg("seg-09-butter.mp4", 16, "Butter", "DataCounter 10 sem"),
      seg("seg-09-onu2021.mp4", 17, "ONU 2021", "TiltCard3D"),
    ],
  },
  {
    numero: "8", titulo: "Los Grammy, la pausa y el servicio militar", anio: "2022",
    color: "#f43f5e", duracionSeg: 45,
    segmentos: [
      seg("seg-10-grammy.mp4", 15, "Grammy 2022", "ficha 5 nominaciones"),
      seg("seg-10-yettocome.mp4", 15, "Yet To Come", "tono pausa"),
      seg("seg-10-jin.mp4", 15, "Alistamiento de Jin", "Timeline"),
    ],
  },
  {
    numero: "9", titulo: "El Capítulo 2: solistas y servicio", anio: "2022–2025",
    color: "#f97316", duracionSeg: 50,
    segmentos: [
      seg("seg-11-jimin.mp4", 17, "Jimin · Like Crazy", "ficha n.º 1"),
      seg("seg-11-jungkook.mp4", 16, "Jung Kook · Seven", "ficha n.º 1"),
      seg("seg-11-bajas.mp4", 17, "Bajas completadas · 2025", "DataCounter 7/7"),
    ],
  },
  {
    numero: "10", titulo: "El regreso: Arirang", anio: "2026",
    color: "#facc15", duracionSeg: 50,
    segmentos: [
      seg("seg-12-swim.mp4", 17, "SWIM", "DataCounter 4.170.000"),
      seg("seg-12-gwanghwamun.mp4", 16, "Gwanghwamun · Netflix", "ficha"),
      seg("seg-12-gira.mp4", 17, "Gira mundial 2026", "mapa de gira"),
    ],
  },
  {
    numero: "11", titulo: "Récords, ARMY y legado", anio: "2013–2026",
    color: "#a855f7", duracionSeg: 45,
    segmentos: [
      seg("seg-13-army.mp4", 15, "ARMY", "EmojiPop 💜"),
      seg("seg-13-evolucion.mp4", 15, "Evolución 2013–2026", "Timeline completa"),
      seg("seg-13-cierre.mp4", 15, "Cierre", "KineticText final"),
    ],
  },
];

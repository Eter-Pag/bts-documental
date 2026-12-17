// Generado por scripts/generar-escenas.py — no editar a mano.
// Tiempos: exactos (Whisper, narración completa)
import type { Palabra } from "./components/Captions";

export const FPS = 30;
export const DURACION_TOTAL_SEG = 541.884;

export interface Segmento {
  archivo: string;
  duracionSeg: number;
  etiqueta: string;
  vertical?: boolean;
  palabras: Palabra[];
}

export interface Capitulo {
  numero: string;
  titulo: string;
  anio: string;
  anioPos: number;
  color: string;
  dato: string;
  segmentos: Segmento[];
}

export const CAPITULOS: Capitulo[] = [
  {
    numero: "0", titulo: "De 24.000 copias a los estadios", anio: "2013–2026",
    anioPos: 2013, color: "#c084fc", dato: "24.441 copias en 2013 · estadios en cinco continentes",
    segmentos: [
      {
        archivo: "seg-01-debut2013.mp4", duracionSeg: 6.7,
        etiqueta: "Debut · 2013",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "2013,", inicio: 0.2 }, { t: "siete", inicio: 1.2 }, { t: "chicos", inicio: 1.5 }, { t: "de", inicio: 1.86 }, { t: "una", inicio: 2.06 }, { t: "agencia", inicio: 2.2 }, { t: "pequeña", inicio: 2.56 }, { t: "vendieron", inicio: 3.04 }, { t: "apenas", inicio: 3.42 }, { t: "veinticuatro", inicio: 3.68 }, { t: "mil", inicio: 4.34 }, { t: "copias", inicio: 4.84 }, { t: "de", inicio: 5.34 }, { t: "su", inicio: 5.5 }, { t: "primer", inicio: 5.64 }, { t: "álbum.", inicio: 5.88 }],
      },
      {
        archivo: "seg-01-estadio2026.mp4", duracionSeg: 12.8,
        etiqueta: "Gira Arirang · 2026",
        palabras: [{ t: "Trece", inicio: 0.0 }, { t: "años", inicio: 0.34 }, { t: "después,", inicio: 0.56 }, { t: "llenan", inicio: 0.96 }, { t: "estadios", inicio: 1.58 }, { t: "en", inicio: 2.06 }, { t: "cinco", inicio: 2.3 }, { t: "continentes,", inicio: 2.66 }, { t: "han", inicio: 3.7 }, { t: "liderado", inicio: 3.82 }, { t: "la", inicio: 4.2 }, { t: "lista", inicio: 4.34 }, { t: "de", inicio: 4.54 }, { t: "canciones", inicio: 4.72 }, { t: "más", inicio: 5.1 }, { t: "importante", inicio: 5.46 }, { t: "de", inicio: 6.02 }, { t: "Estados", inicio: 6.28 }, { t: "Unidos", inicio: 6.5 }, { t: "siete", inicio: 6.92 }, { t: "veces", inicio: 7.42 }, { t: "y", inicio: 7.9 }, { t: "acaban", inicio: 8.3 }, { t: "de", inicio: 8.64 }, { t: "regresar", inicio: 8.74 }, { t: "del", inicio: 9.16 }, { t: "servicio", inicio: 9.32 }, { t: "militar", inicio: 9.66 }, { t: "con", inicio: 10.12 }, { t: "el", inicio: 10.4 }, { t: "álbum", inicio: 10.52 }, { t: "más", inicio: 10.76 }, { t: "vendido", inicio: 11.14 }, { t: "de", inicio: 11.64 }, { t: "su", inicio: 11.78 }, { t: "carrera.", inicio: 11.92 }],
      },
      {
        archivo: "seg-01-onu.mp4", duracionSeg: 18.0,
        etiqueta: "RM en la ONU · 2018",
        palabras: [{ t: "Esta", inicio: 0.0 }, { t: "es", inicio: 0.3 }, { t: "la", inicio: 0.46 }, { t: "historia", inicio: 0.56 }, { t: "completa", inicio: 0.84 }, { t: "de", inicio: 1.4 }, { t: "BTS:", inicio: 1.66 }, { t: "cómo", inicio: 2.64 }, { t: "un", inicio: 2.88 }, { t: "grupo", inicio: 3.06 }, { t: "que", inicio: 3.24 }, { t: "casi", inicio: 3.48 }, { t: "nadie", inicio: 3.78 }, { t: "conocía", inicio: 4.14 }, { t: "cambió", inicio: 4.74 }, { t: "para", inicio: 5.26 }, { t: "siempre", inicio: 5.44 }, { t: "la", inicio: 5.9 }, { t: "música", inicio: 6.12 }, { t: "pop.", inicio: 6.52 }, { t: "Prepárate,", inicio: 6.9 }, { t: "porque", inicio: 8.04 }, { t: "el", inicio: 8.24 }, { t: "camino", inicio: 8.44 }, { t: "no", inicio: 8.68 }, { t: "fue", inicio: 9.02 }, { t: "nada", inicio: 9.24 }, { t: "fácil:", inicio: 9.64 }, { t: "hubo", inicio: 10.36 }, { t: "años", inicio: 10.64 }, { t: "de", inicio: 10.86 }, { t: "dormitorios", inicio: 11.06 }, { t: "compartidos,", inicio: 11.58 }, { t: "ventas", inicio: 12.66 }, { t: "mínimas", inicio: 13.02 }, { t: "y", inicio: 13.5 }, { t: "una", inicio: 13.84 }, { t: "industria", inicio: 14.0 }, { t: "que", inicio: 14.42 }, { t: "no", inicio: 14.6 }, { t: "les", inicio: 14.82 }, { t: "abría", inicio: 15.0 }, { t: "la", inicio: 15.3 }, { t: "puerta.", inicio: 15.46 }, { t: "Empezamos", inicio: 16.22 }, { t: "por", inicio: 16.74 }, { t: "el", inicio: 17.04 }, { t: "principio.", inicio: 17.14 }],
      },
    ],
  },
  {
    numero: "1", titulo: "Siete chicos de una agencia pequeña", anio: "2010–2013",
    anioPos: 2013, color: "#38bdf8", dato: "Debut: 12 de junio de 2013 · No More Dream",
    segmentos: [
      {
        archivo: "seg-02-bang.mp4", duracionSeg: 14.32,
        etiqueta: "Bang Si-hyuk · Big Hit",
        palabras: [{ t: "La", inicio: 0.0 }, { t: "historia", inicio: 0.08 }, { t: "arranca", inicio: 0.38 }, { t: "en", inicio: 0.9 }, { t: "2010,", inicio: 1.04 }, { t: "en", inicio: 2.12 }, { t: "Seúl.", inicio: 2.22 }, { t: "Bang", inicio: 3.04 }, { t: "Si-hyuk,", inicio: 3.36 }, { t: "productor", inicio: 4.16 }, { t: "y", inicio: 4.56 }, { t: "fundador", inicio: 4.7 }, { t: "de", inicio: 5.1 }, { t: "Big", inicio: 5.3 }, { t: "Hit", inicio: 5.54 }, { t: "Entertainment,", inicio: 5.78 }, { t: "una", inicio: 6.8 }, { t: "agencia", inicio: 6.96 }, { t: "pequeña", inicio: 7.3 }, { t: "sin", inicio: 7.72 }, { t: "el", inicio: 8.02 }, { t: "músculo", inicio: 8.14 }, { t: "de", inicio: 8.54 }, { t: "las", inicio: 8.66 }, { t: "tres", inicio: 8.82 }, { t: "gigantes", inicio: 9.04 }, { t: "del", inicio: 9.56 }, { t: "K-pop,", inicio: 9.78 }, { t: "decidió", inicio: 10.52 }, { t: "crear", inicio: 10.88 }, { t: "un", inicio: 11.1 }, { t: "grupo", inicio: 11.3 }, { t: "alrededor", inicio: 11.5 }, { t: "de", inicio: 11.76 }, { t: "un", inicio: 12.24 }, { t: "rapero", inicio: 12.36 }, { t: "underground", inicio: 12.7 }, { t: "adolescente:", inicio: 13.3 }],
      },
      {
        archivo: "seg-02-rm.mp4", duracionSeg: 9.68,
        etiqueta: "RM · predebut",
        palabras: [{ t: "Kim", inicio: 0.0 }, { t: "Nam-joon,", inicio: 0.26 }, { t: "hoy", inicio: 1.18 }, { t: "RM.", inicio: 1.38 }, { t: "Durante", inicio: 2.62 }, { t: "tres", inicio: 2.94 }, { t: "años", inicio: 3.2 }, { t: "fue", inicio: 3.5 }, { t: "reuniendo", inicio: 3.76 }, { t: "a", inicio: 4.26 }, { t: "los", inicio: 4.36 }, { t: "demás:", inicio: 4.48 }, { t: "Jin,", inicio: 5.12 }, { t: "Suga,", inicio: 5.84 }, { t: "j-hope,", inicio: 6.6 }, { t: "Jimin,", inicio: 7.36 }, { t: "V", inicio: 8.06 }, { t: "y", inicio: 8.28 }, { t: "Jung", inicio: 8.68 }, { t: "Kook.", inicio: 9.18 }],
      },
      {
        archivo: "seg-02-entrenamiento.mp4", duracionSeg: 10.18,
        etiqueta: "Entrenamiento",
        palabras: [{ t: "Siete", inicio: 0.0 }, { t: "chicos", inicio: 0.3 }, { t: "de", inicio: 0.66 }, { t: "distintas", inicio: 0.86 }, { t: "ciudades", inicio: 1.4 }, { t: "de", inicio: 1.74 }, { t: "Corea", inicio: 1.92 }, { t: "que", inicio: 2.28 }, { t: "vivían", inicio: 2.46 }, { t: "juntos", inicio: 2.8 }, { t: "en", inicio: 3.16 }, { t: "un", inicio: 3.4 }, { t: "dormitorio,", inicio: 3.52 }, { t: "entrenando", inicio: 4.28 }, { t: "hasta", inicio: 4.88 }, { t: "quince", inicio: 5.08 }, { t: "horas", inicio: 5.48 }, { t: "al", inicio: 5.84 }, { t: "día:", inicio: 6.06 }, { t: "canto,", inicio: 6.56 }, { t: "baile,", inicio: 7.42 }, { t: "rap", inicio: 8.12 }, { t: "y", inicio: 8.26 }, { t: "presencia", inicio: 8.6 }, { t: "escénica.", inicio: 9.1 }],
      },
      {
        archivo: "seg-02-debuttv.mp4", duracionSeg: 11.28,
        etiqueta: "Debut en TV · 2013",
        palabras: [{ t: "El", inicio: 0.0 }, { t: "12", inicio: 0.16 }, { t: "de", inicio: 0.36 }, { t: "junio", inicio: 0.52 }, { t: "de", inicio: 0.84 }, { t: "2013", inicio: 0.94 }, { t: "publicaron", inicio: 1.5 }, { t: "su", inicio: 2.2 }, { t: "primer", inicio: 2.38 }, { t: "álbum,", inicio: 2.7 }, { t: "2", inicio: 3.42 }, { t: "Cool", inicio: 3.62 }, { t: "4", inicio: 4.0 }, { t: "Skool,", inicio: 4.28 }, { t: "con", inicio: 4.92 }, { t: "la", inicio: 5.02 }, { t: "canción", inicio: 5.16 }, { t: "No", inicio: 5.5 }, { t: "More", inicio: 5.98 }, { t: "Dream,", inicio: 6.24 }, { t: "y", inicio: 6.92 }, { t: "al", inicio: 7.0 }, { t: "día", inicio: 7.14 }, { t: "siguiente", inicio: 7.26 }, { t: "debutaron", inicio: 7.64 }, { t: "en", inicio: 8.52 }, { t: "televisión.", inicio: 8.68 }, { t: "Su", inicio: 9.56 }, { t: "nombre:", inicio: 9.7 }, { t: "BTS.", inicio: 10.42 }],
      },
    ],
  },
  {
    numero: "2", titulo: "La etapa escolar y los años duros", anio: "2013–2014",
    anioPos: 2014, color: "#0ea5e9", dato: "2013: 24.441 copias · 2014: 34.030 copias",
    segmentos: [
      {
        archivo: "seg-03-nomoredream.mp4", duracionSeg: 13.52,
        etiqueta: "No More Dream · 2013",
        palabras: [{ t: "Los", inicio: 0.0 }, { t: "inicios", inicio: 0.32 }, { t: "fueron", inicio: 0.72 }, { t: "humildes.", inicio: 1.06 }, { t: "Su", inicio: 2.0 }, { t: "trilogía", inicio: 2.14 }, { t: "escolar,", inicio: 2.6 }, { t: "entre", inicio: 3.22 }, { t: "2013", inicio: 3.46 }, { t: "y", inicio: 3.84 }, { t: "2014,", inicio: 4.26 }, { t: "hablaba", inicio: 5.34 }, { t: "de", inicio: 5.66 }, { t: "la", inicio: 5.78 }, { t: "presión", inicio: 5.88 }, { t: "por", inicio: 6.28 }, { t: "las", inicio: 6.48 }, { t: "notas", inicio: 6.66 }, { t: "y", inicio: 7.08 }, { t: "de", inicio: 7.24 }, { t: "los", inicio: 7.34 }, { t: "sueños", inicio: 7.46 }, { t: "aplastados", inicio: 7.76 }, { t: "por", inicio: 8.52 }, { t: "el", inicio: 8.72 }, { t: "sistema", inicio: 8.84 }, { t: "educativo,", inicio: 9.16 }, { t: "un", inicio: 10.12 }, { t: "mensaje", inicio: 10.26 }, { t: "con", inicio: 10.62 }, { t: "el", inicio: 10.84 }, { t: "que", inicio: 10.94 }, { t: "muchos", inicio: 11.06 }, { t: "jóvenes", inicio: 11.38 }, { t: "coreanos", inicio: 11.8 }, { t: "se", inicio: 12.24 }, { t: "identificaron.", inicio: 12.4 }],
      },
      {
        archivo: "seg-03-boyinluv.mp4", duracionSeg: 14.12,
        etiqueta: "Boy In Luv · 2014",
        palabras: [{ t: "Pero", inicio: 0.0 }, { t: "las", inicio: 0.18 }, { t: "ventas", inicio: 0.36 }, { t: "eran", inicio: 0.7 }, { t: "modestas:", inicio: 0.9 }, { t: "unas", inicio: 1.88 }, { t: "veinticuatro", inicio: 2.08 }, { t: "mil", inicio: 2.44 }, { t: "copias", inicio: 2.94 }, { t: "el", inicio: 3.26 }, { t: "primer", inicio: 3.42 }, { t: "año,", inicio: 3.64 }, { t: "treinta", inicio: 4.28 }, { t: "y", inicio: 4.62 }, { t: "cuatro", inicio: 4.9 }, { t: "mil", inicio: 5.04 }, { t: "el", inicio: 5.18 }, { t: "segundo.", inicio: 5.36 }, { t: "Competían", inicio: 6.22 }, { t: "contra", inicio: 6.72 }, { t: "grupos", inicio: 7.0 }, { t: "de", inicio: 7.28 }, { t: "agencias", inicio: 7.48 }, { t: "con", inicio: 7.84 }, { t: "presupuestos", inicio: 8.12 }, { t: "enormes,", inicio: 8.64 }, { t: "y", inicio: 9.68 }, { t: "BTS", inicio: 9.8 }, { t: "no", inicio: 10.14 }, { t: "tenía", inicio: 10.56 }, { t: "ni", inicio: 10.82 }, { t: "siquiera", inicio: 11.02 }, { t: "un", inicio: 11.46 }, { t: "programa", inicio: 11.58 }, { t: "de", inicio: 11.84 }, { t: "televisión", inicio: 12.04 }, { t: "propio", inicio: 12.52 }, { t: "que", inicio: 12.82 }, { t: "los", inicio: 13.02 }, { t: "impulsara.", inicio: 13.14 }],
      },
      {
        archivo: "seg-03-army.mp4", duracionSeg: 14.12,
        etiqueta: "Nace ARMY",
        palabras: [{ t: "Lo", inicio: 0.0 }, { t: "que", inicio: 0.18 }, { t: "sí", inicio: 0.34 }, { t: "tenían", inicio: 0.54 }, { t: "era", inicio: 0.9 }, { t: "algo", inicio: 1.3 }, { t: "distinto:", inicio: 1.58 }, { t: "escribían", inicio: 2.6 }, { t: "y", inicio: 3.2 }, { t: "producían", inicio: 3.42 }, { t: "buena", inicio: 3.9 }, { t: "parte", inicio: 4.22 }, { t: "de", inicio: 4.62 }, { t: "su", inicio: 4.8 }, { t: "música,", inicio: 4.92 }, { t: "y", inicio: 5.58 }, { t: "hablaban", inicio: 5.74 }, { t: "directamente", inicio: 6.08 }, { t: "con", inicio: 6.54 }, { t: "sus", inicio: 7.0 }, { t: "fans", inicio: 7.16 }, { t: "por", inicio: 7.36 }, { t: "redes", inicio: 7.58 }, { t: "sociales.", inicio: 7.8 }, { t: "Sin", inicio: 8.76 }, { t: "saberlo,", inicio: 8.92 }, { t: "estaban", inicio: 9.66 }, { t: "construyendo", inicio: 9.98 }, { t: "la", inicio: 10.62 }, { t: "base", inicio: 10.76 }, { t: "de", inicio: 11.06 }, { t: "ARMY,", inicio: 11.22 }, { t: "el", inicio: 12.02 }, { t: "fandom", inicio: 12.18 }, { t: "que", inicio: 12.48 }, { t: "lo", inicio: 12.72 }, { t: "cambiaría", inicio: 12.86 }, { t: "todo.", inicio: 13.4 }],
      },
    ],
  },
  {
    numero: "3", titulo: "HYYH y la primera victoria", anio: "2015",
    anioPos: 2015, color: "#3b82f6", dato: "Primera victoria: The Show · 5 de mayo de 2015",
    segmentos: [
      {
        archivo: "seg-04-ineedu.mp4", duracionSeg: 11.38,
        etiqueta: "I Need U · 2015",
        palabras: [{ t: "El", inicio: 0.0 }, { t: "punto", inicio: 0.16 }, { t: "de", inicio: 0.38 }, { t: "inflexión", inicio: 0.54 }, { t: "llegó", inicio: 1.0 }, { t: "en", inicio: 1.26 }, { t: "2015", inicio: 1.4 }, { t: "con", inicio: 2.38 }, { t: "la", inicio: 2.48 }, { t: "serie", inicio: 2.62 }, { t: "The", inicio: 2.84 }, { t: "Most", inicio: 3.2 }, { t: "Beautiful", inicio: 3.48 }, { t: "Moment", inicio: 3.82 }, { t: "in", inicio: 4.28 }, { t: "Life,", inicio: 4.52 }, { t: "conocida", inicio: 5.12 }, { t: "como", inicio: 5.56 }, { t: "HYYH.", inicio: 5.84 }, { t: "Su", inicio: 7.42 }, { t: "canción", inicio: 7.74 }, { t: "I", inicio: 8.12 }, { t: "Need", inicio: 8.54 }, { t: "U", inicio: 8.74 }, { t: "les", inicio: 8.96 }, { t: "dio,", inicio: 9.4 }, { t: "el", inicio: 9.64 }, { t: "5", inicio: 9.92 }, { t: "de", inicio: 10.24 }, { t: "mayo", inicio: 10.44 }, { t: "de", inicio: 10.64 }, { t: "2015,", inicio: 10.8 }],
      },
      {
        archivo: "seg-04-primeravictoria.mp4", duracionSeg: 11.36,
        etiqueta: "Primera victoria · The Show",
        palabras: [{ t: "su", inicio: 0.0 }, { t: "primera", inicio: 0.54 }, { t: "victoria", inicio: 0.94 }, { t: "en", inicio: 1.42 }, { t: "un", inicio: 1.54 }, { t: "programa", inicio: 1.64 }, { t: "musical", inicio: 1.9 }, { t: "coreano:", inicio: 2.36 }, { t: "el", inicio: 3.24 }, { t: "primer", inicio: 3.46 }, { t: "trofeo", inicio: 3.84 }, { t: "de", inicio: 4.42 }, { t: "su", inicio: 4.52 }, { t: "carrera,", inicio: 4.64 }, { t: "casi", inicio: 5.3 }, { t: "dos", inicio: 5.58 }, { t: "años", inicio: 5.92 }, { t: "después", inicio: 6.22 }, { t: "del", inicio: 6.58 }, { t: "debut.", inicio: 6.84 }, { t: "Meses", inicio: 7.72 }, { t: "después,", inicio: 8.04 }, { t: "Run", inicio: 8.86 }, { t: "confirmó", inicio: 8.98 }, { t: "que", inicio: 9.5 }, { t: "no", inicio: 9.64 }, { t: "había", inicio: 9.86 }, { t: "sido", inicio: 10.06 }, { t: "casualidad.", inicio: 10.38 }],
      },
      {
        archivo: "seg-04-run.mp4", duracionSeg: 19.86,
        etiqueta: "Run · 2015",
        palabras: [{ t: "La", inicio: 0.0 }, { t: "trilogía", inicio: 0.18 }, { t: "HYYH", inicio: 0.66 }, { t: "contaba", inicio: 1.78 }, { t: "la", inicio: 2.5 }, { t: "juventud", inicio: 2.64 }, { t: "con", inicio: 3.1 }, { t: "una", inicio: 3.28 }, { t: "honestidad", inicio: 3.46 }, { t: "nueva", inicio: 3.94 }, { t: "en", inicio: 4.3 }, { t: "el", inicio: 4.52 }, { t: "K-pop:", inicio: 4.62 }, { t: "amistad,", inicio: 5.42 }, { t: "pérdida,", inicio: 6.38 }, { t: "ansiedad", inicio: 7.1 }, { t: "y", inicio: 7.6 }, { t: "ganas", inicio: 8.02 }, { t: "de", inicio: 8.46 }, { t: "vivir.", inicio: 8.56 }, { t: "Los", inicio: 9.34 }, { t: "vídeos", inicio: 9.54 }, { t: "conectaban", inicio: 9.8 }, { t: "entre", inicio: 10.38 }, { t: "sí", inicio: 10.62 }, { t: "como", inicio: 10.84 }, { t: "una", inicio: 11.06 }, { t: "película,", inicio: 11.28 }, { t: "y", inicio: 12.02 }, { t: "los", inicio: 12.26 }, { t: "fans", inicio: 12.4 }, { t: "empezaron", inicio: 12.62 }, { t: "a", inicio: 13.24 }, { t: "teorizar", inicio: 13.36 }, { t: "sobre", inicio: 13.78 }, { t: "la", inicio: 14.02 }, { t: "historia.", inicio: 14.18 }, { t: "BTS", inicio: 15.02 }, { t: "ya", inicio: 15.48 }, { t: "no", inicio: 15.92 }, { t: "era", inicio: 16.06 }, { t: "un", inicio: 16.22 }, { t: "grupo", inicio: 16.36 }, { t: "más:", inicio: 16.56 }, { t: "era", inicio: 17.26 }, { t: "un", inicio: 17.46 }, { t: "universo", inicio: 17.62 }, { t: "que", inicio: 18.1 }, { t: "la", inicio: 18.32 }, { t: "gente", inicio: 18.42 }, { t: "quería", inicio: 18.66 }, { t: "descifrar.", inicio: 19.12 }],
      },
    ],
  },
  {
    numero: "4", titulo: "Wings y los dos primeros Daesang", anio: "2016",
    anioPos: 2016, color: "#6366f1", dato: "Wings: primer millón en Corea · 2 Daesang en 2016",
    segmentos: [
      {
        archivo: "seg-05-bloodsweattears.mp4", duracionSeg: 8.8,
        etiqueta: "Blood Sweat & Tears · 2016",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "2016", inicio: 0.14 }, { t: "llegó", inicio: 0.72 }, { t: "la", inicio: 1.46 }, { t: "explosión.", inicio: 1.74 }, { t: "Su", inicio: 2.8 }, { t: "álbum", inicio: 2.94 }, { t: "Wings,", inicio: 3.2 }, { t: "con", inicio: 3.92 }, { t: "Blood", inicio: 4.06 }, { t: "Sweat", inicio: 4.34 }, { t: "&", inicio: 4.48 }, { t: "Tears,", inicio: 4.62 }, { t: "fue", inicio: 5.3 }, { t: "el", inicio: 5.46 }, { t: "primero", inicio: 5.58 }, { t: "en", inicio: 5.94 }, { t: "vender", inicio: 6.1 }, { t: "un", inicio: 6.36 }, { t: "millón", inicio: 6.68 }, { t: "de", inicio: 7.0 }, { t: "copias", inicio: 7.14 }, { t: "en", inicio: 7.5 }, { t: "Corea", inicio: 7.7 }, { t: "del", inicio: 8.06 }, { t: "Sur.", inicio: 8.2 }],
      },
      {
        archivo: "seg-05-daesangmelon.mp4", duracionSeg: 8.24,
        etiqueta: "Daesang · Melon 2016",
        palabras: [{ t: "Y", inicio: 0.0 }, { t: "en", inicio: 0.18 }, { t: "noviembre", inicio: 0.3 }, { t: "de", inicio: 0.68 }, { t: "ese", inicio: 0.82 }, { t: "año", inicio: 1.02 }, { t: "ganaron", inicio: 1.32 }, { t: "su", inicio: 1.78 }, { t: "primer", inicio: 1.96 }, { t: "Daesang,", inicio: 2.28 }, { t: "el", inicio: 3.22 }, { t: "premio", inicio: 3.36 }, { t: "mayor", inicio: 3.68 }, { t: "de", inicio: 4.06 }, { t: "la", inicio: 4.2 }, { t: "música", inicio: 4.3 }, { t: "coreana:", inicio: 4.6 }, { t: "Álbum", inicio: 5.4 }, { t: "del", inicio: 5.72 }, { t: "Año", inicio: 5.92 }, { t: "en", inicio: 6.18 }, { t: "los", inicio: 6.44 }, { t: "Melon", inicio: 6.56 }, { t: "Music", inicio: 6.96 }, { t: "Awards.", inicio: 7.24 }],
      },
      {
        archivo: "seg-05-mama2016.mp4", duracionSeg: 25.18,
        etiqueta: "MAMA 2016",
        palabras: [{ t: "Dos", inicio: 0.0 }, { t: "semanas", inicio: 0.18 }, { t: "después", inicio: 0.44 }, { t: "sumaron", inicio: 0.9 }, { t: "otro:", inicio: 1.44 }, { t: "Artista", inicio: 2.12 }, { t: "del", inicio: 2.62 }, { t: "Año", inicio: 2.78 }, { t: "en", inicio: 3.04 }, { t: "los", inicio: 3.32 }, { t: "MAMA.", inicio: 3.48 }, { t: "Para", inicio: 4.11 }, { t: "un", inicio: 4.46 }, { t: "grupo", inicio: 4.62 }, { t: "de", inicio: 4.78 }, { t: "una", inicio: 5.0 }, { t: "agencia", inicio: 5.18 }, { t: "pequeña,", inicio: 5.54 }, { t: "aquello", inicio: 6.52 }, { t: "era", inicio: 6.72 }, { t: "histórico.", inicio: 6.94 }, { t: "Wings", inicio: 8.06 }, { t: "mezclaba", inicio: 8.32 }, { t: "literatura,", inicio: 8.88 }, { t: "arte", inicio: 9.88 }, { t: "y", inicio: 10.14 }, { t: "una", inicio: 10.42 }, { t: "producción", inicio: 10.54 }, { t: "oscura", inicio: 10.86 }, { t: "y", inicio: 11.46 }, { t: "ambiciosa", inicio: 11.58 }, { t: "que", inicio: 12.22 }, { t: "nadie", inicio: 12.38 }, { t: "esperaba", inicio: 12.72 }, { t: "de", inicio: 13.28 }, { t: "un", inicio: 13.42 }, { t: "grupo", inicio: 13.52 }, { t: "de", inicio: 13.74 }, { t: "K-pop.", inicio: 13.92 }, { t: "BTS", inicio: 14.68 }, { t: "había", inicio: 15.18 }, { t: "pasado", inicio: 15.64 }, { t: "de", inicio: 15.98 }, { t: "promesa", inicio: 16.2 }, { t: "a", inicio: 16.68 }, { t: "fenómeno", inicio: 16.96 }, { t: "nacional.", inicio: 17.52 }, { t: "Y", inicio: 18.4 }, { t: "el", inicio: 18.54 }, { t: "siguiente", inicio: 18.66 }, { t: "paso", inicio: 18.9 }, { t: "era", inicio: 19.36 }, { t: "mucho", inicio: 19.7 }, { t: "más", inicio: 20.14 }, { t: "grande:", inicio: 20.44 }, { t: "conquistar", inicio: 21.26 }, { t: "el", inicio: 21.72 }, { t: "mercado", inicio: 21.82 }, { t: "que", inicio: 22.14 }, { t: "nadie", inicio: 22.4 }, { t: "había", inicio: 22.76 }, { t: "conquistado,", inicio: 23.14 }, { t: "Estados", inicio: 24.3 }, { t: "Unidos.", inicio: 24.68 }],
      },
    ],
  },
  {
    numero: "5", titulo: "Love Yourself: Billboard, la ONU y Citi Field", anio: "2017–2018",
    anioPos: 2018, color: "#8b5cf6", dato: "Love Yourself: Tear · n.º 1 en Billboard 200",
    segmentos: [
      {
        archivo: "seg-06-dna.mp4", duracionSeg: 11.58,
        etiqueta: "DNA · 2017",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "2017,", inicio: 0.6 }, { t: "su", inicio: 1.8 }, { t: "canción", inicio: 1.9 }, { t: "DNA", inicio: 2.3 }, { t: "entró", inicio: 3.28 }, { t: "en", inicio: 3.66 }, { t: "el", inicio: 3.78 }, { t: "Billboard", inicio: 3.9 }, { t: "Hot", inicio: 4.22 }, { t: "100,", inicio: 4.66 }, { t: "la", inicio: 5.4 }, { t: "lista", inicio: 5.54 }, { t: "de", inicio: 5.74 }, { t: "canciones", inicio: 5.92 }, { t: "más", inicio: 6.28 }, { t: "importante", inicio: 6.62 }, { t: "de", inicio: 7.3 }, { t: "Estados", inicio: 7.5 }, { t: "Unidos,", inicio: 7.74 }, { t: "algo", inicio: 8.58 }, { t: "inédito", inicio: 8.78 }, { t: "para", inicio: 9.36 }, { t: "un", inicio: 9.58 }, { t: "grupo", inicio: 9.7 }, { t: "coreano", inicio: 9.9 }, { t: "en", inicio: 10.36 }, { t: "ese", inicio: 10.54 }, { t: "momento.", inicio: 10.7 }],
      },
      {
        archivo: "seg-06-micdrop.mp4", duracionSeg: 4.02,
        etiqueta: "MIC Drop · remix",
        palabras: [{ t: "Poco", inicio: 0.0 }, { t: "después,", inicio: 0.26 }, { t: "el", inicio: 1.04 }, { t: "remix", inicio: 1.14 }, { t: "de", inicio: 1.4 }, { t: "MIC", inicio: 1.64 }, { t: "Drop", inicio: 1.86 }, { t: "llegó", inicio: 2.12 }, { t: "al", inicio: 2.5 }, { t: "número", inicio: 2.7 }, { t: "veintiocho.", inicio: 2.96 }],
      },
      {
        archivo: "seg-06-fakelove.mp4", duracionSeg: 28.6,
        etiqueta: "Fake Love · 2018",
        palabras: [{ t: "Pero", inicio: 0.0 }, { t: "el", inicio: 0.2 }, { t: "golpe", inicio: 0.34 }, { t: "definitivo", inicio: 0.58 }, { t: "llegó", inicio: 1.22 }, { t: "en", inicio: 1.48 }, { t: "mayo", inicio: 1.66 }, { t: "de", inicio: 1.9 }, { t: "2018:", inicio: 2.12 }, { t: "Love", inicio: 3.46 }, { t: "Yourself:", inicio: 3.74 }, { t: "Tear", inicio: 4.56 }, { t: "debutó", inicio: 5.12 }, { t: "directamente", inicio: 5.98 }, { t: "en", inicio: 5.98 }, { t: "el", inicio: 6.32 }, { t: "número", inicio: 6.42 }, { t: "uno", inicio: 6.66 }, { t: "del", inicio: 6.96 }, { t: "Billboard", inicio: 7.16 }, { t: "200,", inicio: 7.52 }, { t: "convirtiéndose", inicio: 8.46 }, { t: "en", inicio: 9.2 }, { t: "el", inicio: 9.34 }, { t: "primer", inicio: 9.46 }, { t: "álbum", inicio: 9.74 }, { t: "coreano", inicio: 10.06 }, { t: "en", inicio: 10.54 }, { t: "liderar", inicio: 10.7 }, { t: "la", inicio: 11.06 }, { t: "lista", inicio: 11.18 }, { t: "de", inicio: 11.42 }, { t: "álbumes", inicio: 11.62 }, { t: "de", inicio: 12.04 }, { t: "Estados", inicio: 12.14 }, { t: "Unidos.", inicio: 12.42 }, { t: "Su", inicio: 13.34 }, { t: "sencillo", inicio: 13.52 }, { t: "Fake", inicio: 14.22 }, { t: "Love", inicio: 14.38 }, { t: "entró", inicio: 14.94 }, { t: "en", inicio: 15.24 }, { t: "el", inicio: 15.36 }, { t: "top", inicio: 15.5 }, { t: "diez", inicio: 15.68 }, { t: "del", inicio: 15.96 }, { t: "Hot", inicio: 16.2 }, { t: "100.", inicio: 16.46 }, { t: "La", inicio: 17.04 }, { t: "prensa", inicio: 17.38 }, { t: "estadounidense", inicio: 17.74 }, { t: "ya", inicio: 18.46 }, { t: "no", inicio: 18.7 }, { t: "preguntaba", inicio: 18.82 }, { t: "quiénes", inicio: 19.34 }, { t: "eran:", inicio: 19.88 }, { t: "preguntaba", inicio: 20.36 }, { t: "cómo", inicio: 20.9 }, { t: "lo", inicio: 21.32 }, { t: "habían", inicio: 21.5 }, { t: "hecho.", inicio: 21.78 }, { t: "La", inicio: 22.5 }, { t: "respuesta", inicio: 22.64 }, { t: "tenía", inicio: 23.0 }, { t: "nombre", inicio: 23.54 }, { t: "propio:", inicio: 23.92 }, { t: "ARMY,", inicio: 24.74 }, { t: "una", inicio: 25.48 }, { t: "comunidad", inicio: 25.64 }, { t: "global", inicio: 26.08 }, { t: "organizada", inicio: 26.4 }, { t: "como", inicio: 27.1 }, { t: "ninguna", inicio: 27.38 }, { t: "otra.", inicio: 27.88 }],
      },
      {
        archivo: "seg-07-discursoonu.mp4", duracionSeg: 17.16,
        etiqueta: "Discurso en la ONU · 2018",
        palabras: [{ t: "El", inicio: 0.0 }, { t: "24", inicio: 0.14 }, { t: "de", inicio: 0.56 }, { t: "septiembre", inicio: 0.82 }, { t: "de", inicio: 1.28 }, { t: "2018,", inicio: 1.44 }, { t: "RM", inicio: 2.6 }, { t: "se", inicio: 3.04 }, { t: "subió", inicio: 3.4 }, { t: "al", inicio: 3.7 }, { t: "estrado", inicio: 3.82 }, { t: "de", inicio: 4.18 }, { t: "la", inicio: 4.36 }, { t: "Asamblea", inicio: 4.46 }, { t: "General", inicio: 4.9 }, { t: "de", inicio: 5.2 }, { t: "la", inicio: 5.4 }, { t: "ONU", inicio: 5.5 }, { t: "en", inicio: 5.82 }, { t: "Nueva", inicio: 5.94 }, { t: "York", inicio: 6.16 }, { t: "y", inicio: 6.46 }, { t: "pronunció", inicio: 6.8 }, { t: "el", inicio: 7.3 }, { t: "discurso", inicio: 7.38 }, { t: "Speak", inicio: 7.88 }, { t: "Yourself,", inicio: 8.32 }, { t: "ante", inicio: 9.24 }, { t: "líderes", inicio: 9.52 }, { t: "de", inicio: 10.04 }, { t: "todo", inicio: 10.16 }, { t: "el", inicio: 10.48 }, { t: "mundo:", inicio: 10.68 }, { t: "«Habla", inicio: 11.44 }, { t: "por", inicio: 11.78 }, { t: "ti", inicio: 12.02 }, { t: "mismo».", inicio: 12.18 }, { t: "Un", inicio: 13.16 }, { t: "grupo", inicio: 13.32 }, { t: "de", inicio: 13.5 }, { t: "K-pop", inicio: 13.7 }, { t: "hablando", inicio: 14.14 }, { t: "en", inicio: 14.48 }, { t: "la", inicio: 14.72 }, { t: "ONU", inicio: 14.84 }, { t: "era", inicio: 15.18 }, { t: "algo", inicio: 15.4 }, { t: "nunca", inicio: 15.7 }, { t: "visto.", inicio: 16.04 }],
      },
      {
        archivo: "seg-07-citifield.mp4", duracionSeg: 14.9,
        etiqueta: "Citi Field · 2018",
        palabras: [{ t: "Doce", inicio: 0.0 }, { t: "días", inicio: 0.4 }, { t: "después,", inicio: 0.62 }, { t: "BTS", inicio: 1.34 }, { t: "llenó", inicio: 1.82 }, { t: "el", inicio: 2.32 }, { t: "Citi", inicio: 2.46 }, { t: "Field", inicio: 2.66 }, { t: "de", inicio: 3.0 }, { t: "Nueva", inicio: 3.16 }, { t: "York,", inicio: 3.38 }, { t: "el", inicio: 3.98 }, { t: "primer", inicio: 4.08 }, { t: "estadio", inicio: 4.38 }, { t: "de", inicio: 4.84 }, { t: "Estados", inicio: 4.94 }, { t: "Unidos", inicio: 5.2 }, { t: "encabezado", inicio: 5.62 }, { t: "por", inicio: 6.38 }, { t: "un", inicio: 6.6 }, { t: "artista", inicio: 6.72 }, { t: "coreano,", inicio: 7.14 }, { t: "con", inicio: 7.86 }, { t: "entradas", inicio: 8.0 }, { t: "agotadas", inicio: 8.36 }, { t: "en", inicio: 9.02 }, { t: "menos", inicio: 9.32 }, { t: "de", inicio: 9.58 }, { t: "diez", inicio: 9.8 }, { t: "minutos.", inicio: 10.12 }, { t: "Su", inicio: 11.16 }, { t: "gira", inicio: 11.34 }, { t: "mundial", inicio: 11.56 }, { t: "Love", inicio: 11.94 }, { t: "Yourself", inicio: 12.36 }, { t: "ya", inicio: 12.86 }, { t: "era", inicio: 13.16 }, { t: "un", inicio: 13.3 }, { t: "fenómeno", inicio: 13.46 }, { t: "global.", inicio: 14.04 }],
      },
      {
        archivo: "seg-07-boywithluv.mp4", duracionSeg: 9.96,
        etiqueta: "Boy With Luv · 2019",
        palabras: [{ t: "Y", inicio: 0.0 }, { t: "en", inicio: 0.18 }, { t: "2019,", inicio: 0.3 }, { t: "con", inicio: 1.34 }, { t: "Map", inicio: 1.48 }, { t: "of", inicio: 1.76 }, { t: "the", inicio: 1.9 }, { t: "Soul:", inicio: 2.04 }, { t: "Persona,", inicio: 2.26 }, { t: "lograron", inicio: 3.2 }, { t: "tres", inicio: 3.54 }, { t: "álbumes", inicio: 3.78 }, { t: "número", inicio: 4.36 }, { t: "uno", inicio: 4.56 }, { t: "en", inicio: 4.9 }, { t: "Estados", inicio: 5.04 }, { t: "Unidos", inicio: 5.28 }, { t: "en", inicio: 5.74 }, { t: "menos", inicio: 6.08 }, { t: "de", inicio: 6.36 }, { t: "un", inicio: 6.6 }, { t: "año,", inicio: 6.78 }, { t: "algo", inicio: 7.4 }, { t: "que", inicio: 7.64 }, { t: "solo", inicio: 7.82 }, { t: "The", inicio: 8.06 }, { t: "Beatles", inicio: 8.32 }, { t: "había", inicio: 8.56 }, { t: "conseguido.", inicio: 9.02 }],
      },
    ],
  },
  {
    numero: "6", titulo: "Map of the Soul y la gira de estadios", anio: "2019–2020",
    anioPos: 2019, color: "#a855f7", dato: "Wembley 2019 · 114.583 personas",
    segmentos: [
      {
        archivo: "seg-08-rosebowl.mp4", duracionSeg: 7.12,
        etiqueta: "Rose Bowl · 2019",
        palabras: [{ t: "La", inicio: 0.0 }, { t: "gira", inicio: 0.16 }, { t: "de", inicio: 0.38 }, { t: "estadios", inicio: 0.52 }, { t: "de", inicio: 0.96 }, { t: "2019", inicio: 1.1 }, { t: "dejó", inicio: 1.86 }, { t: "cifras", inicio: 2.36 }, { t: "de", inicio: 2.72 }, { t: "otro", inicio: 2.98 }, { t: "planeta:", inicio: 3.24 }, { t: "ciento", inicio: 3.76 }, { t: "trece", inicio: 4.82 }, { t: "mil", inicio: 5.01 }, { t: "personas", inicio: 5.2 }, { t: "en", inicio: 5.56 }, { t: "el", inicio: 5.84 }, { t: "Rose", inicio: 5.98 }, { t: "Bowl", inicio: 6.16 }, { t: "de", inicio: 6.42 }, { t: "Los", inicio: 6.56 }, { t: "Ángeles", inicio: 6.66 }],
      },
      {
        archivo: "seg-08-wembley.mp4", duracionSeg: 10.5,
        etiqueta: "Wembley · 2019",
        palabras: [{ t: "y", inicio: 0.0 }, { t: "más", inicio: 0.34 }, { t: "de", inicio: 0.5 }, { t: "ciento", inicio: 0.66 }, { t: "catorce", inicio: 1.26 }, { t: "mil", inicio: 1.51 }, { t: "en", inicio: 1.76 }, { t: "Wembley,", inicio: 1.96 }, { t: "Londres,", inicio: 2.58 }, { t: "agotado", inicio: 3.24 }, { t: "en", inicio: 3.7 }, { t: "noventa", inicio: 3.86 }, { t: "minutos.", inicio: 4.4 }, { t: "Fueron", inicio: 5.32 }, { t: "el", inicio: 5.62 }, { t: "primer", inicio: 5.74 }, { t: "acto", inicio: 6.04 }, { t: "asiático", inicio: 6.4 }, { t: "y", inicio: 6.92 }, { t: "no", inicio: 7.2 }, { t: "angloparlante", inicio: 7.4 }, { t: "en", inicio: 8.16 }, { t: "encabezar", inicio: 8.38 }, { t: "y", inicio: 8.98 }, { t: "agotar", inicio: 9.14 }, { t: "Wembley.", inicio: 9.62 }],
      },
      {
        archivo: "seg-08-on.mp4", duracionSeg: 24.84,
        etiqueta: "ON · 2020",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "febrero", inicio: 0.2 }, { t: "de", inicio: 0.54 }, { t: "2020,", inicio: 0.66 }, { t: "su", inicio: 1.68 }, { t: "álbum", inicio: 1.82 }, { t: "Map", inicio: 2.1 }, { t: "of", inicio: 2.52 }, { t: "the", inicio: 2.72 }, { t: "Soul:", inicio: 2.84 }, { t: "7", inicio: 3.14 }, { t: "vendió", inicio: 3.54 }, { t: "tres", inicio: 4.28 }, { t: "millones", inicio: 4.58 }, { t: "trescientas", inicio: 6.32 }, { t: "setenta", inicio: 6.45 }, { t: "y", inicio: 6.515 }, { t: "ocho", inicio: 6.548 }, { t: "mil", inicio: 6.564 }, { t: "copias", inicio: 6.58 }, { t: "en", inicio: 6.96 }, { t: "su", inicio: 7.14 }, { t: "primera", inicio: 7.26 }, { t: "semana", inicio: 7.6 }, { t: "en", inicio: 8.02 }, { t: "Corea,", inicio: 8.24 }, { t: "un", inicio: 8.88 }, { t: "récord", inicio: 9.06 }, { t: "histórico,", inicio: 9.44 }, { t: "y", inicio: 10.46 }, { t: "superó", inicio: 10.54 }, { t: "los", inicio: 10.86 }, { t: "cuatro", inicio: 11.02 }, { t: "millones", inicio: 11.32 }, { t: "en", inicio: 11.76 }, { t: "solo", inicio: 12.12 }, { t: "nueve", inicio: 12.32 }, { t: "días.", inicio: 12.74 }, { t: "BTS", inicio: 13.1 }, { t: "ya", inicio: 14.02 }, { t: "no", inicio: 14.46 }, { t: "competía", inicio: 14.6 }, { t: "con", inicio: 15.1 }, { t: "otros", inicio: 15.28 }, { t: "grupos", inicio: 15.52 }, { t: "de", inicio: 15.84 }, { t: "K-pop:", inicio: 16.06 }, { t: "competía", inicio: 16.74 }, { t: "con", inicio: 17.34 }, { t: "las", inicio: 17.52 }, { t: "mayores", inicio: 17.68 }, { t: "estrellas", inicio: 18.16 }, { t: "del", inicio: 18.8 }, { t: "pop", inicio: 18.96 }, { t: "mundial.", inicio: 19.22 }, { t: "Y", inicio: 20.18 }, { t: "entonces,", inicio: 20.42 }, { t: "en", inicio: 21.22 }, { t: "plena", inicio: 21.4 }, { t: "pandemia,", inicio: 21.72 }, { t: "llegó", inicio: 22.52 }, { t: "la", inicio: 22.72 }, { t: "canción", inicio: 22.9 }, { t: "que", inicio: 23.28 }, { t: "lo", inicio: 23.5 }, { t: "cambió", inicio: 23.62 }, { t: "todo.", inicio: 24.1 }],
      },
    ],
  },
  {
    numero: "7", titulo: "Dynamite, Butter y la cima del Hot 100", anio: "2020–2021",
    anioPos: 2020, color: "#c084fc", dato: "Dynamite: n.º 1 · Butter: 10 semanas en el n.º 1",
    segmentos: [
      {
        archivo: "seg-09-dynamite.mp4", duracionSeg: 17.14,
        etiqueta: "Dynamite · 2020",
        palabras: [{ t: "El", inicio: 0.0 }, { t: "21", inicio: 0.14 }, { t: "de", inicio: 0.48 }, { t: "agosto", inicio: 0.7 }, { t: "de", inicio: 1.02 }, { t: "2020", inicio: 1.18 }, { t: "publicaron", inicio: 1.78 }, { t: "Dynamite,", inicio: 2.52 }, { t: "su", inicio: 3.58 }, { t: "primera", inicio: 3.72 }, { t: "canción", inicio: 4.0 }, { t: "íntegramente", inicio: 4.44 }, { t: "en", inicio: 5.42 }, { t: "inglés.", inicio: 5.58 }, { t: "Debutó", inicio: 6.3 }, { t: "directamente", inicio: 6.78 }, { t: "en", inicio: 7.2 }, { t: "el", inicio: 7.6 }, { t: "número", inicio: 7.7 }, { t: "uno", inicio: 7.92 }, { t: "del", inicio: 8.22 }, { t: "Billboard", inicio: 8.44 }, { t: "Hot", inicio: 8.8 }, { t: "100:", inicio: 9.18 }, { t: "BTS", inicio: 9.9 }, { t: "se", inicio: 10.4 }, { t: "convirtió", inicio: 10.72 }, { t: "en", inicio: 11.18 }, { t: "el", inicio: 11.28 }, { t: "primer", inicio: 11.4 }, { t: "acto", inicio: 11.68 }, { t: "totalmente", inicio: 12.06 }, { t: "surcoreano", inicio: 12.6 }, { t: "en", inicio: 13.38 }, { t: "liderar", inicio: 13.54 }, { t: "esa", inicio: 13.86 }, { t: "lista,", inicio: 14.08 }, { t: "y", inicio: 14.76 }, { t: "se", inicio: 14.82 }, { t: "mantuvo", inicio: 14.94 }, { t: "tres", inicio: 15.3 }, { t: "semanas", inicio: 15.66 }, { t: "en", inicio: 16.1 }, { t: "la", inicio: 16.36 }, { t: "cima.", inicio: 16.48 }],
      },
      {
        archivo: "seg-09-butter.mp4", duracionSeg: 12.06,
        etiqueta: "Butter · 2021",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "2021", inicio: 0.28 }, { t: "repitieron", inicio: 1.16 }, { t: "con", inicio: 1.64 }, { t: "Butter,", inicio: 1.86 }, { t: "diez", inicio: 2.54 }, { t: "semanas", inicio: 2.78 }, { t: "en", inicio: 3.14 }, { t: "el", inicio: 3.44 }, { t: "número", inicio: 3.56 }, { t: "uno,", inicio: 3.82 }, { t: "y", inicio: 4.38 }, { t: "con", inicio: 4.52 }, { t: "Permission", inicio: 4.68 }, { t: "to", inicio: 5.1 }, { t: "Dance,", inicio: 5.32 }, { t: "que", inicio: 5.86 }, { t: "desplazó", inicio: 5.9 }, { t: "a", inicio: 6.38 }, { t: "su", inicio: 6.48 }, { t: "propia", inicio: 6.62 }, { t: "canción", inicio: 6.88 }, { t: "del", inicio: 7.3 }, { t: "primer", inicio: 7.54 }, { t: "puesto:", inicio: 7.9 }, { t: "BTS", inicio: 8.82 }, { t: "se", inicio: 9.12 }, { t: "sustituyó", inicio: 9.5 }, { t: "a", inicio: 10.08 }, { t: "sí", inicio: 10.24 }, { t: "mismo", inicio: 10.36 }, { t: "en", inicio: 10.74 }, { t: "lo", inicio: 10.9 }, { t: "más", inicio: 11.02 }, { t: "alto.", inicio: 11.34 }],
      },
      {
        archivo: "seg-09-onu2021.mp4", duracionSeg: 11.8,
        etiqueta: "ONU · 2021",
        palabras: [{ t: "Ese", inicio: 0.0 }, { t: "año", inicio: 0.26 }, { t: "acumularon", inicio: 0.7 }, { t: "doce", inicio: 1.26 }, { t: "semanas", inicio: 1.5 }, { t: "en", inicio: 1.88 }, { t: "el", inicio: 2.18 }, { t: "número", inicio: 2.3 }, { t: "uno", inicio: 2.5 }, { t: "y", inicio: 3.14 }, { t: "actuaron", inicio: 3.22 }, { t: "en", inicio: 3.6 }, { t: "la", inicio: 3.78 }, { t: "sede", inicio: 3.88 }, { t: "de", inicio: 4.14 }, { t: "la", inicio: 4.3 }, { t: "ONU", inicio: 4.4 }, { t: "como", inicio: 4.72 }, { t: "enviados", inicio: 4.94 }, { t: "especiales", inicio: 5.32 }, { t: "de", inicio: 6.08 }, { t: "Corea", inicio: 6.2 }, { t: "del", inicio: 6.54 }, { t: "Sur.", inicio: 6.68 }, { t: "El", inicio: 7.34 }, { t: "mundo", inicio: 7.48 }, { t: "entero", inicio: 7.76 }, { t: "cantaba", inicio: 8.16 }, { t: "en", inicio: 8.78 }, { t: "su", inicio: 8.92 }, { t: "idioma,", inicio: 9.04 }, { t: "aunque", inicio: 9.7 }, { t: "ellos", inicio: 9.92 }, { t: "cantaran", inicio: 10.26 }, { t: "en", inicio: 10.84 }, { t: "inglés.", inicio: 11.02 }],
      },
    ],
  },
  {
    numero: "8", titulo: "Los Grammy, la pausa y el servicio militar", anio: "2022",
    anioPos: 2022, color: "#94a3b8", dato: "Servicio militar 2022–2025 · sin exención",
    segmentos: [
      {
        archivo: "seg-10-grammy.mp4", duracionSeg: 9.82,
        etiqueta: "Grammy · 2022",
        palabras: [{ t: "Quedaba", inicio: 0.0 }, { t: "una", inicio: 0.26 }, { t: "asignatura", inicio: 0.48 }, { t: "pendiente:", inicio: 1.04 }, { t: "los", inicio: 2.08 }, { t: "Grammy.", inicio: 2.26 }, { t: "BTS", inicio: 3.18 }, { t: "actuó", inicio: 3.58 }, { t: "en", inicio: 4.08 }, { t: "la", inicio: 4.18 }, { t: "gala", inicio: 4.28 }, { t: "tres", inicio: 4.46 }, { t: "años", inicio: 4.8 }, { t: "seguidos", inicio: 5.1 }, { t: "y", inicio: 5.54 }, { t: "acumuló", inicio: 5.94 }, { t: "cinco", inicio: 6.36 }, { t: "nominaciones,", inicio: 6.7 }, { t: "pero", inicio: 7.78 }, { t: "el", inicio: 7.94 }, { t: "premio", inicio: 8.1 }, { t: "nunca", inicio: 8.44 }, { t: "llegó.", inicio: 8.82 }],
      },
      {
        archivo: "seg-10-yettocome.mp4", duracionSeg: 7.98,
        etiqueta: "Yet To Come · 2022",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "junio", inicio: 0.22 }, { t: "de", inicio: 0.52 }, { t: "2022,", inicio: 0.62 }, { t: "tras", inicio: 1.68 }, { t: "publicar", inicio: 1.84 }, { t: "el", inicio: 2.32 }, { t: "álbum", inicio: 2.42 }, { t: "antológico", inicio: 2.62 }, { t: "Proof,", inicio: 3.26 }, { t: "anunciaron", inicio: 4.02 }, { t: "una", inicio: 4.5 }, { t: "pausa", inicio: 4.7 }, { t: "como", inicio: 5.04 }, { t: "grupo", inicio: 5.26 }, { t: "para", inicio: 5.56 }, { t: "centrarse", inicio: 5.82 }, { t: "en", inicio: 6.32 }, { t: "proyectos", inicio: 6.42 }, { t: "en", inicio: 6.92 }, { t: "solitario.", inicio: 7.04 }],
      },
      {
        archivo: "seg-10-alistamientojin.mp4", duracionSeg: 20.88,
        etiqueta: "Alistamiento de Jin · 2022",
        palabras: [{ t: "Y", inicio: 0.0 }, { t: "en", inicio: 0.1 }, { t: "octubre", inicio: 0.18 }, { t: "llegó", inicio: 0.84 }, { t: "la", inicio: 0.98 }, { t: "noticia", inicio: 1.14 }, { t: "que", inicio: 1.5 }, { t: "los", inicio: 1.68 }, { t: "fans", inicio: 1.84 }, { t: "temían:", inicio: 2.1 }, { t: "los", inicio: 3.08 }, { t: "siete", inicio: 3.2 }, { t: "cumplirían", inicio: 3.52 }, { t: "el", inicio: 4.1 }, { t: "servicio", inicio: 4.24 }, { t: "militar", inicio: 4.64 }, { t: "obligatorio", inicio: 5.04 }, { t: "de", inicio: 5.6 }, { t: "Corea", inicio: 5.78 }, { t: "del", inicio: 6.12 }, { t: "Sur,", inicio: 6.26 }, { t: "sin", inicio: 6.94 }, { t: "exención.", inicio: 7.14 }, { t: "Jin", inicio: 8.28 }, { t: "fue", inicio: 8.56 }, { t: "el", inicio: 8.8 }, { t: "primero", inicio: 8.92 }, { t: "en", inicio: 9.22 }, { t: "alistarse,", inicio: 9.4 }, { t: "en", inicio: 9.9 }, { t: "diciembre", inicio: 10.36 }, { t: "de", inicio: 10.78 }, { t: "2022.", inicio: 10.94 }, { t: "Para", inicio: 12.26 }, { t: "muchos,", inicio: 12.46 }, { t: "era", inicio: 13.06 }, { t: "el", inicio: 13.28 }, { t: "principio", inicio: 13.4 }, { t: "del", inicio: 13.86 }, { t: "fin.", inicio: 14.16 }, { t: "Pero", inicio: 14.36 }, { t: "BTS", inicio: 15.02 }, { t: "lo", inicio: 15.42 }, { t: "convirtió", inicio: 15.72 }, { t: "en", inicio: 16.2 }, { t: "un", inicio: 16.32 }, { t: "capítulo", inicio: 16.42 }, { t: "nuevo:", inicio: 16.92 }, { t: "mientras", inicio: 17.64 }, { t: "unos", inicio: 18.0 }, { t: "servían,", inicio: 18.24 }, { t: "otros", inicio: 19.12 }, { t: "brillaban", inicio: 19.32 }, { t: "en", inicio: 19.92 }, { t: "solitario.", inicio: 20.08 }],
      },
    ],
  },
  {
    numero: "9", titulo: "El Capítulo 2: solistas y servicio", anio: "2022–2025",
    anioPos: 2025, color: "#f472b6", dato: "Like Crazy y Seven · n.º 1 del Hot 100",
    segmentos: [
      {
        archivo: "seg-11-jimin.mp4", duracionSeg: 12.56,
        etiqueta: "Jimin · Like Crazy",
        palabras: [{ t: "Entre", inicio: 0.0 }, { t: "2022", inicio: 0.24 }, { t: "y", inicio: 0.82 }, { t: "2025,", inicio: 1.36 }, { t: "el", inicio: 2.56 }, { t: "llamado", inicio: 2.74 }, { t: "Capítulo", inicio: 3.02 }, { t: "2", inicio: 3.62 }, { t: "fue", inicio: 3.9 }, { t: "un", inicio: 4.34 }, { t: "desfile", inicio: 4.48 }, { t: "de", inicio: 4.88 }, { t: "éxitos", inicio: 5.06 }, { t: "individuales.", inicio: 5.44 }, { t: "Jimin", inicio: 6.66 }, { t: "se", inicio: 7.0 }, { t: "convirtió", inicio: 7.24 }, { t: "en", inicio: 7.66 }, { t: "el", inicio: 7.76 }, { t: "primer", inicio: 7.86 }, { t: "solista", inicio: 8.18 }, { t: "surcoreano", inicio: 8.68 }, { t: "en", inicio: 9.28 }, { t: "llegar", inicio: 9.48 }, { t: "al", inicio: 9.66 }, { t: "número", inicio: 9.86 }, { t: "uno", inicio: 10.1 }, { t: "del", inicio: 10.44 }, { t: "Hot", inicio: 10.6 }, { t: "100", inicio: 10.84 }, { t: "con", inicio: 11.12 }, { t: "Like", inicio: 11.4 }, { t: "Crazy.", inicio: 11.68 }],
      },
      {
        archivo: "seg-11-jungkook.mp4", duracionSeg: 17.44,
        etiqueta: "Jung Kook · Seven",
        palabras: [{ t: "Jung", inicio: 0.0 }, { t: "Kook", inicio: 0.21 }, { t: "lo", inicio: 0.42 }, { t: "repitió", inicio: 0.8 }, { t: "con", inicio: 1.24 }, { t: "Seven.", inicio: 1.44 }, { t: "Cuatro", inicio: 2.28 }, { t: "álbumes", inicio: 2.64 }, { t: "en", inicio: 3.1 }, { t: "solitario", inicio: 3.2 }, { t: "debutaron", inicio: 3.72 }, { t: "en", inicio: 4.18 }, { t: "el", inicio: 4.34 }, { t: "número", inicio: 4.46 }, { t: "dos", inicio: 4.7 }, { t: "de", inicio: 5.02 }, { t: "Estados", inicio: 5.16 }, { t: "Unidos", inicio: 5.38 }, { t: "el", inicio: 5.84 }, { t: "mismo", inicio: 6.14 }, { t: "año,", inicio: 6.48 }, { t: "y", inicio: 7.18 }, { t: "cada", inicio: 7.38 }, { t: "miembro", inicio: 7.62 }, { t: "mostró", inicio: 8.02 }, { t: "una", inicio: 8.42 }, { t: "identidad", inicio: 8.56 }, { t: "propia:", inicio: 9.06 }, { t: "el", inicio: 9.4 }, { t: "rap", inicio: 10.06 }, { t: "de", inicio: 10.3 }, { t: "Agust", inicio: 10.48 }, { t: "D,", inicio: 10.92 }, { t: "la", inicio: 11.36 }, { t: "introspección", inicio: 11.46 }, { t: "de", inicio: 12.06 }, { t: "RM,", inicio: 12.26 }, { t: "el", inicio: 13.16 }, { t: "baile", inicio: 13.26 }, { t: "de", inicio: 13.58 }, { t: "j-hope,", inicio: 13.74 }, { t: "la", inicio: 14.64 }, { t: "elegancia", inicio: 14.74 }, { t: "de", inicio: 15.24 }, { t: "V,", inicio: 15.42 }, { t: "la", inicio: 16.06 }, { t: "voz", inicio: 16.2 }, { t: "de", inicio: 16.5 }, { t: "Jin.", inicio: 16.66 }],
      },
      {
        archivo: "seg-11-bajas2025.mp4", duracionSeg: 11.12,
        etiqueta: "Bajas militares · 2025",
        palabras: [{ t: "Uno", inicio: 0.0 }, { t: "a", inicio: 0.28 }, { t: "uno", inicio: 0.46 }, { t: "fueron", inicio: 0.64 }, { t: "completando", inicio: 0.9 }, { t: "el", inicio: 1.5 }, { t: "servicio", inicio: 1.62 }, { t: "militar,", inicio: 1.98 }, { t: "y", inicio: 2.68 }, { t: "el", inicio: 2.88 }, { t: "21", inicio: 2.98 }, { t: "de", inicio: 3.3 }, { t: "junio", inicio: 3.52 }, { t: "de", inicio: 3.84 }, { t: "2025,", inicio: 3.94 }, { t: "con", inicio: 5.1 }, { t: "la", inicio: 5.24 }, { t: "baja", inicio: 5.38 }, { t: "de", inicio: 5.6 }, { t: "Suga,", inicio: 5.74 }, { t: "los", inicio: 6.46 }, { t: "siete", inicio: 6.56 }, { t: "quedaron", inicio: 6.92 }, { t: "libres.", inicio: 7.38 }, { t: "La", inicio: 8.26 }, { t: "cuenta", inicio: 8.4 }, { t: "atrás", inicio: 8.7 }, { t: "para", inicio: 9.06 }, { t: "el", inicio: 9.26 }, { t: "regreso", inicio: 9.36 }, { t: "había", inicio: 9.74 }, { t: "empezado.", inicio: 10.22 }],
      },
    ],
  },
  {
    numero: "10", titulo: "El regreso: Arirang", anio: "2026",
    anioPos: 2026, color: "#facc15", dato: "Arirang · 4,17 millones en su primera semana",
    segmentos: [
      {
        archivo: "seg-12-arirang.mp4", duracionSeg: 27.24,
        etiqueta: "Arirang · 2026",
        palabras: [{ t: "En", inicio: 0.0 }, { t: "julio", inicio: 0.12 }, { t: "de", inicio: 0.44 }, { t: "2025", inicio: 0.56 }, { t: "se", inicio: 1.6 }, { t: "reunieron", inicio: 1.92 }, { t: "para", inicio: 2.3 }, { t: "trabajar", inicio: 2.5 }, { t: "en", inicio: 2.9 }, { t: "música", inicio: 3.08 }, { t: "nueva,", inicio: 3.36 }, { t: "y", inicio: 4.12 }, { t: "el", inicio: 4.28 }, { t: "20", inicio: 4.4 }, { t: "de", inicio: 4.64 }, { t: "marzo", inicio: 4.82 }, { t: "de", inicio: 5.12 }, { t: "2026", inicio: 5.26 }, { t: "publicaron", inicio: 6.36 }, { t: "Arirang,", inicio: 6.92 }, { t: "su", inicio: 7.52 }, { t: "primer", inicio: 8.08 }, { t: "álbum", inicio: 8.44 }, { t: "de", inicio: 8.76 }, { t: "estudio", inicio: 8.94 }, { t: "en", inicio: 9.22 }, { t: "seis", inicio: 9.46 }, { t: "años,", inicio: 9.76 }, { t: "con", inicio: 10.46 }, { t: "catorce", inicio: 10.64 }, { t: "canciones.", inicio: 11.18 }, { t: "El", inicio: 12.4 }, { t: "resultado", inicio: 12.54 }, { t: "superó", inicio: 13.0 }, { t: "todo", inicio: 13.48 }, { t: "lo", inicio: 13.84 }, { t: "anterior:", inicio: 14.04 }, { t: "número", inicio: 14.84 }, { t: "uno", inicio: 15.26 }, { t: "en", inicio: 15.48 }, { t: "Estados", inicio: 15.6 }, { t: "Unidos", inicio: 15.8 }, { t: "con", inicio: 16.24 }, { t: "seiscientas", inicio: 16.52 }, { t: "cuarenta", inicio: 17.72 }, { t: "y", inicio: 17.85 }, { t: "una", inicio: 17.915 }, { t: "mil", inicio: 17.948 }, { t: "unidades,", inicio: 17.98 }, { t: "cuatro", inicio: 18.92 }, { t: "millones", inicio: 19.26 }, { t: "ciento", inicio: 20.28 }, { t: "setenta", inicio: 20.51 }, { t: "mil", inicio: 20.625 }, { t: "copias", inicio: 20.74 }, { t: "en", inicio: 21.08 }, { t: "su", inicio: 21.24 }, { t: "primera", inicio: 21.4 }, { t: "semana", inicio: 21.72 }, { t: "en", inicio: 22.1 }, { t: "Corea,", inicio: 22.3 }, { t: "y", inicio: 23.08 }, { t: "su", inicio: 23.16 }, { t: "séptima", inicio: 23.28 }, { t: "canción", inicio: 23.74 }, { t: "en", inicio: 24.08 }, { t: "el", inicio: 24.42 }, { t: "número", inicio: 24.54 }, { t: "uno", inicio: 24.76 }, { t: "del", inicio: 25.1 }, { t: "Hot", inicio: 25.26 }, { t: "100,", inicio: 25.52 }, { t: "Swim.", inicio: 26.18 }],
      },
      {
        archivo: "seg-12-gwanghwamun.mp4", duracionSeg: 6.9,
        etiqueta: "Gwanghwamun · 2026",
        palabras: [{ t: "Al", inicio: 0.0 }, { t: "día", inicio: 0.2 }, { t: "siguiente", inicio: 0.36 }, { t: "ofrecieron", inicio: 1.2 }, { t: "un", inicio: 1.56 }, { t: "concierto", inicio: 1.68 }, { t: "gratuito", inicio: 2.06 }, { t: "en", inicio: 2.58 }, { t: "la", inicio: 2.74 }, { t: "plaza", inicio: 2.84 }, { t: "Gwanghwamun", inicio: 3.08 }, { t: "de", inicio: 3.78 }, { t: "Seúl,", inicio: 3.92 }, { t: "retransmitido", inicio: 4.6 }, { t: "por", inicio: 5.2 }, { t: "Netflix", inicio: 5.4 }, { t: "a", inicio: 5.78 }, { t: "todo", inicio: 6.08 }, { t: "el", inicio: 6.42 }, { t: "planeta.", inicio: 6.6 }],
      },
      {
        archivo: "seg-12-gira2026.mp4", duracionSeg: 9.42,
        etiqueta: "Gira mundial · 2026",
        palabras: [{ t: "Y", inicio: 0.0 }, { t: "en", inicio: 0.68 }, { t: "abril", inicio: 0.78 }, { t: "arrancó", inicio: 1.34 }, { t: "su", inicio: 1.76 }, { t: "gira", inicio: 1.88 }, { t: "mundial", inicio: 2.1 }, { t: "de", inicio: 2.42 }, { t: "estadios,", inicio: 2.72 }, { t: "que", inicio: 3.42 }, { t: "en", inicio: 3.58 }, { t: "diciembre", inicio: 3.7 }, { t: "de", inicio: 4.08 }, { t: "2026", inicio: 4.22 }, { t: "sigue", inicio: 5.4 }, { t: "recorriendo", inicio: 5.64 }, { t: "Asia", inicio: 6.18 }, { t: "rumbo", inicio: 6.48 }, { t: "a", inicio: 6.86 }, { t: "su", inicio: 6.96 }, { t: "cierre", inicio: 7.04 }, { t: "en", inicio: 7.4 }, { t: "Tokio", inicio: 7.54 }, { t: "en", inicio: 7.9 }, { t: "2027.", inicio: 8.12 }],
      },
    ],
  },
  {
    numero: "11", titulo: "Récords, ARMY y legado", anio: "Cierre",
    anioPos: 2026, color: "#e9d5ff", dato: "Más de 40 millones de álbumes en Corea (2023)",
    segmentos: [
      {
        archivo: "seg-13-army.mp4", duracionSeg: 16.1,
        etiqueta: "ARMY",
        palabras: [{ t: "Los", inicio: 0.0 }, { t: "números", inicio: 0.14 }, { t: "finales", inicio: 0.42 }, { t: "impresionan:", inicio: 0.98 }, { t: "más", inicio: 2.16 }, { t: "de", inicio: 2.36 }, { t: "cuarenta", inicio: 2.48 }, { t: "millones", inicio: 2.86 }, { t: "de", inicio: 3.32 }, { t: "álbumes", inicio: 3.66 }, { t: "vendidos", inicio: 4.02 }, { t: "solo", inicio: 4.44 }, { t: "en", inicio: 4.86 }, { t: "Corea", inicio: 5.04 }, { t: "hasta", inicio: 5.38 }, { t: "2023,", inicio: 5.7 }, { t: "decenas", inicio: 7.1 }, { t: "de", inicio: 7.66 }, { t: "récords", inicio: 7.86 }, { t: "Guinness,", inicio: 8.14 }, { t: "estadios", inicio: 8.96 }, { t: "agotados", inicio: 9.4 }, { t: "en", inicio: 9.9 }, { t: "tres", inicio: 10.14 }, { t: "continentes", inicio: 10.34 }, { t: "y", inicio: 11.36 }, { t: "un", inicio: 11.52 }, { t: "impacto", inicio: 11.62 }, { t: "económico", inicio: 11.96 }, { t: "que", inicio: 12.58 }, { t: "Corea", inicio: 12.74 }, { t: "cifra", inicio: 13.04 }, { t: "en", inicio: 13.44 }, { t: "miles", inicio: 13.68 }, { t: "de", inicio: 14.04 }, { t: "millones", inicio: 14.28 }, { t: "de", inicio: 14.64 }, { t: "dólares", inicio: 14.84 }, { t: "al", inicio: 15.08 }, { t: "año.", inicio: 15.38 }],
      },
      {
        archivo: "seg-13-montajeeras.mp4", duracionSeg: 14.86,
        etiqueta: "2013 → 2026",
        palabras: [{ t: "Pero", inicio: 0.0 }, { t: "la", inicio: 0.2 }, { t: "historia", inicio: 0.34 }, { t: "de", inicio: 0.58 }, { t: "BTS", inicio: 0.8 }, { t: "no", inicio: 1.14 }, { t: "es", inicio: 1.6 }, { t: "solo", inicio: 1.72 }, { t: "una", inicio: 1.88 }, { t: "lista", inicio: 2.06 }, { t: "de", inicio: 2.36 }, { t: "récords.", inicio: 2.54 }, { t: "Es", inicio: 2.82 }, { t: "la", inicio: 3.5 }, { t: "prueba", inicio: 3.62 }, { t: "de", inicio: 3.82 }, { t: "que", inicio: 4.02 }, { t: "siete", inicio: 4.16 }, { t: "chicos", inicio: 4.48 }, { t: "de", inicio: 4.86 }, { t: "una", inicio: 5.06 }, { t: "agencia", inicio: 5.2 }, { t: "pequeña,", inicio: 5.56 }, { t: "que", inicio: 6.4 }, { t: "en", inicio: 6.46 }, { t: "2013", inicio: 6.56 }, { t: "vendieron", inicio: 7.26 }, { t: "veinticuatro", inicio: 7.56 }, { t: "mil", inicio: 7.9 }, { t: "copias,", inicio: 8.5 }, { t: "pudieron", inicio: 9.32 }, { t: "cambiar", inicio: 9.6 }, { t: "la", inicio: 9.9 }, { t: "industria", inicio: 10.12 }, { t: "global", inicio: 10.54 }, { t: "hablando", inicio: 10.86 }, { t: "de", inicio: 11.3 }, { t: "salud", inicio: 11.52 }, { t: "mental,", inicio: 11.78 }, { t: "de", inicio: 12.6 }, { t: "juventud", inicio: 12.68 }, { t: "y", inicio: 13.28 }, { t: "de", inicio: 13.58 }, { t: "amor", inicio: 13.68 }, { t: "propio.", inicio: 13.94 }],
      },
      {
        archivo: "seg-13-conciertofinal.mp4", duracionSeg: 8.344,
        etiqueta: "Cierre",
        palabras: [{ t: "De", inicio: 0.0 }, { t: "un", inicio: 0.2 }, { t: "sótano", inicio: 0.36 }, { t: "de", inicio: 0.74 }, { t: "Seúl", inicio: 0.9 }, { t: "a", inicio: 1.2 }, { t: "la", inicio: 1.5 }, { t: "ONU.", inicio: 1.6 }, { t: "De", inicio: 2.26 }, { t: "No", inicio: 2.44 }, { t: "More", inicio: 2.72 }, { t: "Dream", inicio: 2.9 }, { t: "a", inicio: 3.24 }, { t: "Arirang.", inicio: 3.56 }, { t: "Eso", inicio: 4.48 }, { t: "es", inicio: 4.84 }, { t: "BTS.", inicio: 5.26 }, { t: "Y", inicio: 6.3 }, { t: "esto,", inicio: 6.48 }, { t: "apenas", inicio: 6.78 }, { t: "comienza.", inicio: 7.44 }],
      },
    ],
  },
];

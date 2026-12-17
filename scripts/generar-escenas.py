#!/usr/bin/env python3
"""Genera src/escenas.ts y audio/subtitulos.srt desde la alineación Whisper.

Uso: python3 scripts/generar-escenas.py
- Si existe audio/alineacion.json (narración completa) usa tiempos exactos.
- Si solo existe audio/alineacion-fase1.json, la Fase 1 es exacta y la
  Fase 2 se estima por caracteres (marcado PROVISIONAL en la cabecera).
Segmentos: inicio = primera palabra del segmento; duración mínima 1,5 s
adelantando el inicio sin pisar la última palabra anterior (+0,35 s).
"""
import json
import pathlib
import re
import subprocess
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent

ETIQUETAS = {
    ("01", "debut2013"): "Debut · 2013", ("01", "estadio2026"): "Gira Arirang · 2026",
    ("01", "onu"): "RM en la ONU · 2018",
    ("02", "bang"): "Bang Si-hyuk · Big Hit", ("02", "rm"): "RM · predebut",
    ("02", "entrenamiento"): "Entrenamiento", ("02", "debuttv"): "Debut en TV · 2013",
    ("03", "nomoredream"): "No More Dream · 2013", ("03", "boyinluv"): "Boy In Luv · 2014",
    ("03", "army"): "Nace ARMY",
    ("04", "ineedu"): "I Need U · 2015", ("04", "primeravictoria"): "Primera victoria · The Show",
    ("04", "run"): "Run · 2015",
    ("05", "bloodsweattears"): "Blood Sweat & Tears · 2016",
    ("05", "daesangmelon"): "Daesang · Melon 2016", ("05", "mama2016"): "MAMA 2016",
    ("06", "dna"): "DNA · 2017", ("06", "micdrop"): "MIC Drop · remix",
    ("06", "fakelove"): "Fake Love · 2018",
    ("07", "discursoonu"): "Discurso en la ONU · 2018", ("07", "citifield"): "Citi Field · 2018",
    ("07", "boywithluv"): "Boy With Luv · 2019",
    ("08", "rosebowl"): "Rose Bowl · 2019", ("08", "wembley"): "Wembley · 2019",
    ("08", "on"): "ON · 2020",
    ("09", "dynamite"): "Dynamite · 2020", ("09", "butter"): "Butter · 2021",
    ("09", "onu2021"): "ONU · 2021",
    ("10", "grammy"): "Grammy · 2022", ("10", "yettocome"): "Yet To Come · 2022",
    ("10", "alistamientojin"): "Alistamiento de Jin · 2022",
    ("11", "jimin"): "Jimin · Like Crazy", ("11", "jungkook"): "Jung Kook · Seven",
    ("11", "bajas2025"): "Bajas militares · 2025",
    ("12", "arirang"): "Arirang · 2026", ("12", "gwanghwamun"): "Gwanghwamun · 2026",
    ("12", "gira2026"): "Gira mundial · 2026",
    ("13", "army"): "ARMY", ("13", "montajeeras"): "2013 → 2026",
    ("13", "conciertofinal"): "Cierre",
}

CAPITULOS = [
    # numero, titulo, anio, anioPos, color, dato, bloques
    ("0", "De 24.000 copias a los estadios", "2013–2026", 2013, "#c084fc",
     "24.441 copias en 2013 · estadios en cinco continentes", ["01"]),
    ("1", "Siete chicos de una agencia pequeña", "2010–2013", 2013, "#38bdf8",
     "Debut: 12 de junio de 2013 · No More Dream", ["02"]),
    ("2", "La etapa escolar y los años duros", "2013–2014", 2014, "#0ea5e9",
     "2013: 24.441 copias · 2014: 34.030 copias", ["03"]),
    ("3", "HYYH y la primera victoria", "2015", 2015, "#3b82f6",
     "Primera victoria: The Show · 5 de mayo de 2015", ["04"]),
    ("4", "Wings y los dos primeros Daesang", "2016", 2016, "#6366f1",
     "Wings: primer millón en Corea · 2 Daesang en 2016", ["05"]),
    ("5", "Love Yourself: Billboard, la ONU y Citi Field", "2017–2018", 2018, "#8b5cf6",
     "Love Yourself: Tear · n.º 1 en Billboard 200", ["06", "07"]),
    ("6", "Map of the Soul y la gira de estadios", "2019–2020", 2019, "#a855f7",
     "Wembley 2019 · 114.583 personas", ["08"]),
    ("7", "Dynamite, Butter y la cima del Hot 100", "2020–2021", 2020, "#c084fc",
     "Dynamite: n.º 1 · Butter: 10 semanas en el n.º 1", ["09"]),
    ("8", "Los Grammy, la pausa y el servicio militar", "2022", 2022, "#94a3b8",
     "Servicio militar 2022–2025 · sin exención", ["10"]),
    ("9", "El Capítulo 2: solistas y servicio", "2022–2025", 2025, "#f472b6",
     "Like Crazy y Seven · n.º 1 del Hot 100", ["11"]),
    ("10", "El regreso: Arirang", "2026", 2026, "#facc15",
     "Arirang · 4,17 millones en su primera semana", ["12"]),
    ("11", "Récords, ARMY y legado", "Cierre", 2026, "#e9d5ff",
     "Más de 40 millones de álbumes en Corea (2023)", ["13"]),
]


def norm(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    w = "".join(c for c in w if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]", "", w)


def dur_mp3(p: pathlib.Path):
    if not p.exists():
        return None
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(p)]).decode().strip())


def main() -> None:
    spec = []
    for line in (ROOT / "tmp/segmentos-spec.tsv").read_text().splitlines()[1:]:
        bloque, clave, frase, _dur, archivo = line.split("\t")
        spec.append({"bloque": bloque, "clave": clave, "frase": frase, "archivo": archivo})

    al_full = ROOT / "audio/alineacion.json"
    al_f1 = ROOT / "audio/alineacion-fase1.json"
    alineacion = {}
    exacto = False
    if al_full.exists():
        alineacion = json.loads(al_full.read_text())
        exacto = True
    elif al_f1.exists():
        alineacion = json.loads(al_f1.read_text())

    textos = {p.stem: p.read_text(encoding="utf-8").strip()
              for p in sorted((ROOT / "audio/textos").glob("[0-9]*.txt"))}
    bloques_ord = sorted(textos.keys())

    # Inicios absolutos de bloque: reales si hay MP3; si no, estimados por caracteres.
    dur_bloque = {}
    for b in bloques_ord:
        dur_bloque[b] = dur_mp3(ROOT / f"audio/bloques-elevenlabs/{b}.mp3")
    rate = 253.7 / 3915
    for b in bloques_ord:
        if dur_bloque[b] is None:
            dur_bloque[b] = len(textos[b]) * rate
    inicio_bloque = {}
    acc = 0.0
    for b in bloques_ord:
        inicio_bloque[b] = acc
        acc += dur_bloque[b]
    dur_total = acc

    # Palabras por bloque con tiempo absoluto.
    palabras_bloque = {}
    for b in bloques_ord:
        palabras_txt = textos[b].split()
        if b in alineacion:
            palabras_bloque[b] = [(w["t"], w["inicio"]) for w in alineacion[b]]
        else:
            # Estimación: reparte por posición de caracteres.
            total_chars = sum(len(w) + 1 for w in palabras_txt)
            pos = 0
            lista = []
            for w in palabras_txt:
                t = inicio_bloque[b] + dur_bloque[b] * (pos / total_chars)
                lista.append((w, round(t, 3)))
                pos += len(w) + 1
            palabras_bloque[b] = lista

    # Segmentos: índice de palabra inicial según la frase del spec.
    segmentos = []
    for s in spec:
        b = s["bloque"]
        palabras = palabras_bloque[b]
        frase_norm = [norm(w) for w in s["frase"].split()]
        idx = None
        for i in range(len(palabras) - len(frase_norm) + 1):
            if [norm(palabras[i + k][0]) for k in range(len(frase_norm))] == frase_norm:
                idx = i
                break
        if idx is None:
            # Coincidencia parcial: primera palabra de la frase tras el segmento anterior.
            raise SystemExit(f"No se encontró la frase «{s['frase']}» en {b}")
        segmentos.append({**s, "bloque": b, "idx": idx,
                          "inicio": palabras[idx][1]})

    # Fin de cada segmento = inicio del siguiente; último = duración total.
    for i, s in enumerate(segmentos):
        s["fin"] = segmentos[i + 1]["inicio"] if i + 1 < len(segmentos) else dur_total

    # Duración mínima 1,5 s adelantando el inicio sin pisar la palabra anterior.
    for i, s in enumerate(segmentos):
        if s["fin"] - s["inicio"] < 1.5 and i > 0:
            prev = segmentos[i - 1]
            prev_palabras = palabras_bloque[prev["bloque"]]
            # última palabra del segmento anterior
            if prev["bloque"] == s["bloque"]:
                ultima = palabras_bloque[s["bloque"]][s["idx"] - 1][1]
            else:
                ultima = prev_palabras[-1][1]
            s["inicio"] = max(ultima + 0.35, s["fin"] - 1.5)
            prev["fin"] = s["inicio"]

    for s in segmentos:
        s["duracion"] = round(s["fin"] - s["inicio"], 3)
        palabras = palabras_bloque[s["bloque"]]
        # palabras del segmento: desde idx hasta la del siguiente segmento del mismo bloque
        mismo = [x for x in segmentos if x["bloque"] == s["bloque"]]
        pos = mismo.index(s)
        fin_idx = mismo[pos + 1]["idx"] if pos + 1 < len(mismo) else len(palabras)
        s["palabras"] = [{"t": t, "inicio": round(ti - s["inicio"], 3)}
                         for t, ti in palabras[s["idx"]:fin_idx]]

    # Orientación vertical según el manifiesto de clips (si existe).
    verticales = set()
    manifiesto = ROOT / "segmentos.manifest.tsv"
    if manifiesto.exists():
        for line in manifiesto.read_text().splitlines()[1:]:
            cols = line.split("\t")
            if len(cols) >= 5 and "vertical" in line.lower():
                verticales.add(cols[4])

    # Genera escenas.ts
    def js_str(x: str) -> str:
        return json.dumps(x, ensure_ascii=False)

    out = []
    out.append("// Generado por scripts/generar-escenas.py — no editar a mano.")
    out.append(f"// Tiempos: {'exactos (Whisper, narración completa)' if exacto else 'Fase 1 exacta + Fase 2 PROVISIONAL por caracteres'}")
    out.append('import type { Palabra } from "./components/Captions";')
    out.append("")
    out.append("export const FPS = 30;")
    out.append(f"export const DURACION_TOTAL_SEG = {round(dur_total, 3)};")
    out.append("")
    out.append("export interface Segmento {")
    out.append("  archivo: string;")
    out.append("  duracionSeg: number;")
    out.append("  etiqueta: string;")
    out.append("  vertical?: boolean;")
    out.append("  palabras: Palabra[];")
    out.append("}")
    out.append("")
    out.append("export interface Capitulo {")
    out.append("  numero: string;")
    out.append("  titulo: string;")
    out.append("  anio: string;")
    out.append("  anioPos: number;")
    out.append("  color: string;")
    out.append("  dato: string;")
    out.append("  segmentos: Segmento[];")
    out.append("}")
    out.append("")
    out.append("export const CAPITULOS: Capitulo[] = [")
    for numero, titulo, anio, anio_pos, color, dato, bloques in CAPITULOS:
        segs = [s for s in segmentos if s["bloque"][:2] in bloques]
        out.append("  {")
        out.append(f"    numero: {js_str(numero)}, titulo: {js_str(titulo)}, anio: {js_str(anio)},")
        out.append(f"    anioPos: {anio_pos}, color: {js_str(color)}, dato: {js_str(dato)},")
        out.append("    segmentos: [")
        for s in segs:
            etiqueta = ETIQUETAS.get((s["bloque"][:2], s["clave"]), s["clave"])
            palabras_js = ", ".join(
                f'{{ t: {js_str(p["t"])}, inicio: {p["inicio"]} }}' for p in s["palabras"])
            out.append("      {")
            out.append(f"        archivo: {js_str(s['archivo'])}, duracionSeg: {s['duracion']},")
            out.append(f"        etiqueta: {js_str(etiqueta)},")
            if s["archivo"] in verticales:
                out.append("        vertical: true,")
            out.append(f"        palabras: [{palabras_js}],")
            out.append("      },")
        out.append("    ],")
        out.append("  },")
    out.append("];")
    out.append("")
    (ROOT / "src/escenas.ts").write_text("\n".join(out), encoding="utf-8")
    print(f"escenas.ts: {len(segmentos)} segmentos, duración total {dur_total:.1f} s, exacto={exacto}")

    # Tiempos para re-cortar los clips desde los crudos.
    tiempos = {s["archivo"]: {"duracion": s["duracion"], "inicio": round(s["inicio"], 3)}
               for s in segmentos}
    (ROOT / "tmp/segmentos-tiempos.json").write_text(
        json.dumps(tiempos, ensure_ascii=False, indent=1), encoding="utf-8")

    # SRT: cues de ≤7 palabras, corte en puntuación, sin solapes.
    todas = []
    for s in segmentos:
        for p in s["palabras"]:
            todas.append((s["inicio"] + p["inicio"], p["t"]))
    todas.sort()
    cues = []
    grupo = []
    for t, w in todas:
        grupo.append((t, w))
        if len(grupo) >= 7 or w.endswith((".", ",", ":", ";", "…")):
            cues.append(grupo)
            grupo = []
    if grupo:
        cues.append(grupo)

    def fmt(t: float) -> str:
        h = int(t // 3600); m = int((t % 3600) // 60); s = t % 60
        return f"{h:02d}:{m:02d}:{s:06.3f}".replace(".", ",")

    lineas = []
    for i, g in enumerate(cues):
        ini = g[0][0]
        fin = cues[i + 1][0][0] if i + 1 < len(cues) else ini + 2.0
        fin = max(fin, ini + 0.8)
        if i + 1 < len(cues):
            fin = min(fin, cues[i + 1][0][0])
        texto = " ".join(w for _t, w in g)
        lineas.append(f"{i + 1}\n{fmt(ini)} --> {fmt(fin)}\n{texto}\n")
    (ROOT / "audio/subtitulos.srt").write_text("\n".join(lineas), encoding="utf-8")
    print(f"SRT: {len(cues)} cues")


if __name__ == "__main__":
    main()

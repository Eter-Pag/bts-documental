#!/usr/bin/env python3
"""Tiempos exactos por palabra con faster-whisper (mismo flujo que el iceberg).

Uso:
  ~/workspace/kpop-iceberg/tmp/whisper-venv/bin/python scripts/whisper-tiempos.py

Lee audio/narracion-sin-musica.mp3, transcribe con el modelo small
(int8, CPU) y alinea las palabras del guion (audio/textos/*.txt) con
los tiempos medidos. Salida: audio/alineacion.json con los tiempos
por palabra de cada bloque, listo para regenerar src/escenas.ts.
El texto del guion manda; Whisper solo aporta los tiempos.
"""
import difflib
import json
import pathlib
import re
import subprocess
import sys
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio" / "narracion-sin-musica.mp3"
RAW = ROOT / "tmp" / "narracion-16k.raw"
OUT = ROOT / "audio" / "alineacion.json"


def norm(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    w = "".join(c for c in w if not unicodedata.combining(c))
    return re.sub(r"[^a-z0-9]", "", w)


def main() -> None:
    if not AUDIO.exists():
        sys.exit(f"Falta {AUDIO} (ensambla primero la voz)")
    RAW.parent.mkdir(exist_ok=True)
    subprocess.run(
        ["ffmpeg", "-nostdin", "-y", "-loglevel", "error", "-i", str(AUDIO),
         "-ar", "16000", "-ac", "1", "-f", "f32le", str(RAW)],
        check=True,
    )
    import numpy as np
    from faster_whisper import WhisperModel

    audio = np.fromfile(RAW, dtype=np.float32)
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, _ = model.transcribe(
        audio, language="es", word_timestamps=True, vad_filter=False, beam_size=5
    )
    escuchadas = []
    for s in segments:
        for w in s.words or []:
            escuchadas.append({"t": w.word.strip(), "inicio": round(w.start, 3)})
    print(f"Whisper: {len(escuchadas)} palabras")

    bloques = sorted((ROOT / "audio" / "textos").glob("[0-9]*.txt"))
    guion = []
    for b in bloques:
        for w in b.read_text(encoding="utf-8").split():
            guion.append({"bloque": b.stem, "t": w})

    a = [norm(x["t"]) for x in guion]
    b = [norm(x["t"]) for x in escuchadas]
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    tiempos = [None] * len(guion)
    iguales = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            iguales += i2 - i1
            for k in range(i2 - i1):
                tiempos[i1 + k] = escuchadas[j1 + k]["inicio"]
        elif tag == "replace":
            n = min(i2 - i1, j2 - j1)
            for k in range(n):
                tiempos[i1 + k] = escuchadas[j1 + k]["inicio"]
    # Interpola los huecos
    for i, t in enumerate(tiempos):
        if t is None:
            prev = next((tiempos[j] for j in range(i - 1, -1, -1) if tiempos[j] is not None), 0.0)
            nxt = next((tiempos[j] for j in range(i + 1, len(tiempos)) if tiempos[j] is not None), prev + 0.3)
            tiempos[i] = round((prev + nxt) / 2, 3)

    salida = {}
    for g, t in zip(guion, tiempos):
        salida.setdefault(g["bloque"], []).append({"t": g["t"], "inicio": t})
    OUT.write_text(json.dumps(salida, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"Alineación: {iguales}/{len(guion)} iguales ({iguales/len(guion)*100:.1f} %)")
    print(f"Guardado en {OUT}")


if __name__ == "__main__":
    main()

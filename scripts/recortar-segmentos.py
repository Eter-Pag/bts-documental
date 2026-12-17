#!/usr/bin/env python3
"""Re-corta los clips de public/segmentos/ a las duraciones exactas de
tmp/segmentos-tiempos.json desde los crudos de tmp/raw/.

El crudo de cada segmento es tmp/raw/seg-<bloque>-<clave>.mp4 (ventana
verificada por fotogramas). El corte final toma la duración exacta desde
el inicio del crudo; si el crudo es más corto que la duración exacta,
se reporta para re-descargar una ventana mayor.
"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Desplazamientos dentro del crudo documentados en el manifiesto
# (evitar aperturas oscuras o salas vacías).
OFFSETS = {
    "seg-01-debut2013.mp4": 10,
    "seg-04-ineedu.mp4": 28,
    "seg-04-primeravictoria.mp4": 1,
    "seg-04-run.mp4": 5,
    "seg-05-bloodsweattears.mp4": 15,
    "seg-05-daesangmelon.mp4": 5,
    "seg-05-mama2016.mp4": 24,
    "seg-06-dna.mp4": 2,
    "seg-06-micdrop.mp4": 15,
    "seg-06-fakelove.mp4": 10,
    "seg-07-discursoonu.mp4": 5,
    "seg-07-citifield.mp4": 8,
    "seg-07-boywithluv.mp4": 12,
    "seg-08-rosebowl.mp4": 15,
    "seg-08-wembley.mp4": 12,
    "seg-08-on.mp4": 6,
    "seg-09-dynamite.mp4": 8,
    "seg-09-butter.mp4": 10,
    "seg-09-onu2021.mp4": 12,
    "seg-10-grammy.mp4": 20,
    "seg-10-yettocome.mp4": 5,
    "seg-10-alistamientojin.mp4": 5,
    "seg-11-jimin.mp4": 10,
    "seg-11-jungkook.mp4": 8,
    "seg-11-bajas2025.mp4": 18,
    "seg-12-arirang.mp4": 18,
    "seg-12-gwanghwamun.mp4": 5,
    "seg-12-gira2026.mp4": 12,
    "seg-13-army.mp4": 15,
    "seg-13-montajeeras.mp4": 3,
    "seg-13-conciertofinal.mp4": 20,
}


def dur(p: pathlib.Path) -> float:
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(p)]).decode().strip())


def main() -> None:
    tiempos = json.loads((ROOT / "tmp/segmentos-tiempos.json").read_text())
    spec = {}
    for line in (ROOT / "tmp/segmentos-spec.tsv").read_text().splitlines()[1:]:
        bloque, clave, _frase, _d, archivo = line.split("\t")
        spec[archivo] = (bloque, clave)
    problemas = []
    for archivo, t in sorted(tiempos.items()):
        bloque, clave = spec[archivo]
        crudo = ROOT / f"tmp/raw/seg-{bloque[:2]}-{clave}.mp4"
        destino = ROOT / f"public/segmentos/{archivo}"
        if not crudo.exists():
            # Foto prioridad 2: el clip ya se generó desde la foto; se re-corta igual.
            problemas.append(f"{archivo}: falta crudo {crudo.name}")
            continue
        dur_crudo = dur(crudo)
        objetivo = t["duracion"]
        offset = OFFSETS.get(archivo, 0)
        if dur_crudo - offset < objetivo - 0.05:
            problemas.append(
                f"{archivo}: crudo {dur_crudo:.2f} s - offset {offset} < objetivo {objetivo:.2f} s")
            continue
        # Vertical si el crudo es vertical.
        info = subprocess.check_output(
            ["ffprobe", "-v", "error", "-select_streams", "v:0",
             "-show_entries", "stream=width,height", "-of", "csv=p=0",
             str(crudo)]).decode().strip()
        w, h = (int(x) for x in info.split(",")[:2])
        if h > w:
            vf = "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30"
        else:
            vf = "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30"
        subprocess.run(
            ["ffmpeg", "-nostdin", "-y", "-loglevel", "error",
             "-ss", str(offset), "-i", str(crudo), "-t", str(objetivo),
             "-vf", vf, "-an", "-c:v", "libx264", "-crf", "19",
             "-pix_fmt", "yuv420p", str(destino)], check=True)
        print(f"{archivo}: {objetivo:.2f} s OK")
    if problemas:
        print("\nPROBLEMAS:")
        for p in problemas:
            print(" -", p)
        sys.exit(1)


if __name__ == "__main__":
    main()

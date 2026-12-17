# BTS: la historia completa — documental

Documental en español para YouTube (10–11 min), producido con Remotion.
Pipeline reutilizado del proyecto «El iceberg del K-pop explicado», con
edición reforzada: texto cinético, emojis Twemoji, tarjetas 3D,
contadores de datos, línea de tiempo, transiciones variadas, acento 3D
con three.js y diseño de sonido propio.

## Estructura

- `GUION.md` — guion completo con capítulos, datos y fuentes.
- `audio/textos/` — textos por bloque para ElevenLabs + `bloques.tsv`
  (caracteres por bloque y corte de la Fase 1 de voz).
- `segmentos.plan.tsv` — plan de clips por segmento (qué buscar, prioridad, capa gráfica).
- `src/components/` — componentes reutilizables de edición.
- `public/sfx/` — pack de efectos sintetizados con ffmpeg.
- `public/emoji/` — emojis Twemoji en SVG (licencia CC-BY 4.0, Twitter).
- `scripts/ensamblar-voz.sh` — ensambla la narración y mezcla la música al 11 %.
- `scripts/whisper-tiempos.py` — tiempos exactos por palabra con faster-whisper.
- `out/demo-estilo.mp4` — demo de estilo (~24 s, sin voz).

## Flujo de producción

1. Generar la voz en ElevenLabs (web, navegador en la nube): Fase 1 bloques
   01–06 (3.915 caracteres) con la cuenta actual; Fase 2 bloques 07–13 con la
   segunda cuenta. Guardar en `audio/bloques-elevenlabs/`.
2. `bash scripts/ensamblar-voz.sh` → `public/audio/narracion.mp3`.
3. Whisper: `~/workspace/kpop-iceberg/tmp/whisper-venv/bin/python scripts/whisper-tiempos.py`.
4. Descargar clips según `segmentos.plan.tsv` (yt-dlp, prioridad 1 vídeo del
   tema exacto), verificar con fotogramas, normalizar a `public/clips/`.
5. Regenerar `src/escenas.ts` con tiempos reales y renderizar en GitHub
   Actions (workflow `render.yml`, 2K nativo con `--scale=1.3333333333333333`).
6. Verificar con ffprobe + fotogramas antes de entregar.

## Reglas de clips

- Prioridad: 1 vídeo del tema exacto, 2 imagen real, 3 publicación en
  redes/noticias, 4 relleno solo si no existe nada anterior.
- Verificar cada clip con fotogramas; nunca sustituir el hecho con material genérico.
- Un clip por segmento hablado, lo más cercano a lo que dice la narración.
- Clips sin audio; máximo ~5 s seguidos del mismo vídeo fuente cuando sea viable.

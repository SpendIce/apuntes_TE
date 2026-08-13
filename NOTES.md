# NOTES — preferencias y decisiones de enseñanza

## Perfil del alumno
- Ingeniería Informática. Fuerte en lógica/matemática discreta y programación; NO es electrónico.
- Objetivo: aprobar el final de Tecnología Electrónica. Enfoque conceptual/comparativo.

## Alcance del examen (decisión base)
- La guía `2026 - TE - Preguntas de Autoevaluación.pdf` marca en ROJO las preguntas de la
  versión exigente (electrónicos). **Solo cubrimos las NEGRAS.** Ver mapa en `reference/mapa-preguntas.html`.
- Preguntas rojas confirmadas por lectura visual del PDF (no confiar en extracción de texto para color).
- Además de responder la guía, el final exige presentar una PCB con DFM. El caso elegido es la
  estación meteorológica Rev A de `../TD2/TP_Final/PCB_Estacion_Meteorologica/`.
- Para esa defensa importa explicar el porqué de cada decisión y reconocer límites; no vender
  ERC/DRC como prueba de funcionamiento físico.
- Estado PCB sincronizado el 2026-07-03: 160 × 110 mm, seis bloques numerados, footprints locales
  con courtyards, PTH 1,00/1,50 mm, 40 vías y paridad SCH–PCB sin diferencias.

## Convenciones de las lecciones
- Cada lección = 1 archivo HTML en `lessons/NNNN-<slug>.html`, enlaza `../assets/course.css` y `../assets/quiz.js`.
- Estructura fija: cabecera → misión → preguntas que cubre → conocimiento (con citas U/página) → autoevaluación → fuente primaria → recordatorio "preguntá al profe" → navegación.
- Citas al material: formato "U3 · pág. 52". La fuente son los `*.notes.md`, no el conocimiento paramétrico.
- Erratas de la cátedra: señalarlas con `.errata` (las notes.md ya las documentan; conservar la advertencia).
- Quiz: recuperación activa, feedback inmediato. Opciones de largo similar para no filtrar la respuesta por formato.
- Guías de memorización: agregar la **justificación ("por qué")** al lado de cada dato — el usuario memoriza por criterio, no por lista seca (ver `learning-records/0001`).

## Delegación
- La transformación notes.md → lección HTML es mecánica: se delega a subagentes económicos (sonnet/haiku).
- Opus arma andamiaje (CSS, quiz, glosario, lección modelo U1) y define el estándar; los subagentes replican.

## Pendiente / próximos pasos
- Ver estado de lecciones en `reference/indice.html`.

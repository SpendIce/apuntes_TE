# Mission: Aprobar el final de Tecnología Electrónica (perfil informático)

## Why
El usuario es estudiante de Ingeniería Informática y cursa Tecnología Electrónica
(5º año, UNDEF – FIE). Necesita **aprobar el examen final** entendiendo los
componentes pasivos y los conceptos de confiabilidad/EMC lo suficiente como para
responder con criterio comparativo ("alto/medio/bajo", "mejor/peor"), no memorizar
valores exactos. No busca convertirse en diseñador electrónico: busca dominar el
temario que la cátedra evalúa en su versión para informáticos.

## Success looks like
- Responder de memoria las preguntas NEGRAS de la "Guía de Preguntas de Autoevaluación 2026"
  (las ROJAS quedan fuera: son la versión exigente para electrónicos).
- Explicar la curva de la bañera y calcular confiabilidad de sistemas serie-paralelo (única parte con fórmulas a memorizar).
- Comparar familias de componentes (R, C, L, protecciones) en términos cualitativos: costo, frecuencia, temperatura, vida útil.
- Justificar la elección de un componente para una aplicación dada (preguntas integradoras, sección 13).
- Presentar y defender la PCB Rev A de la estación meteorológica de TD2: explicar su arquitectura,
  justificar decisiones de circuito/layout/DFM y distinguir verificación digital de validación física.

## Constraints
- Perfil informático: prioridad a los CONCEPTOS y las COMPARACIONES, no al cálculo fino ni a valores de tablas.
- Solo se memorizan: fórmulas de confiabilidad serie/paralelo (U1) y la guía de selección de resistor (diapositiva 53, U3).
- Material base: `Presentaciones/*.notes.md` (transcripciones fieles de las clases). Citar unidad + página.
- Caso práctico de DFM: `../TD2/TP_Final/PCB_Estacion_Meteorologica/` (KiCad, memoria técnica,
  BOM, fabricación, reportes y renders).
- Lecciones en español rioplatense, cortas, bellas e imprimibles.

## Out of scope
- Todas las preguntas marcadas en ROJO en la guía (versión para Ing. Electrónica).
- Valores exactos de tolerancias, rangos, frecuencias de operación, códigos completos.
- Cálculo de snubbers RC y ensayos de transformador (son preguntas rojas).
- Geometría genérica avanzada de PCB queda fuera; sí entra justificar las decisiones concretas
  observables en la placa presentada.

# Tecnología Electrónica — Resources

## Knowledge (fuente primaria del curso)
- **Transcripciones de clase** `Presentaciones/*.notes.md`
  Fuente normativa para todas las lecciones. Fieles a los PDF de la cátedra, con erratas señaladas.
  Usar para: TODO el temario. Citar unidad + página.
- **Guía de Preguntas de Autoevaluación 2026** `2026 - TE - Preguntas de Autoevaluación.pdf`
  Define qué entra en el final. Rojas = electrónicos (fuera); negras = nuestro alcance.
- **PCB Rev A de la estación meteorológica** `../TD2/TP_Final/PCB_Estacion_Meteorologica/`
  Fuente primaria para la defensa práctica: esquema/PCB KiCad, memoria técnica, BOM, Gerbers,
  taladros, planos de ensamble, renders, reportes ERC/DRC/paridad y
  `documentacion/MATRIZ_DFM_U9.md` como trazabilidad criterio–decisión–evidencia.
- Bibliografía de cátedra (U1): *Fundamentos de la Teoría y del Cálculo de Fiabilidad* — B. Sotskov (Ed. Mir);
  *Confiabilidad Electrónica y Eléctrica* — Ing. A. M. Mariani (E.S.T. – I.E.S.E.).

## Knowledge (refuerzo externo, alta confianza)
- Kemet / Murata / TDK / Vishay — application notes de capacitores y ferrites (fabricantes, referencia técnica estándar).
  Usar para: contrastar comparativas de familias de C y materiales magnéticos.
- Henry W. Ott, *Electromagnetic Compatibility Engineering* — referencia canónica de ruido/EMC (U8).
- Texas Instruments, **LM393 datasheet/product page** — salida open collector, alimentación y
  rango de modo común del comparador usado en el anemómetro.
- Espressif, **ESP32 Hardware Design Guidelines — PCB Layout Design** — ubicación del módulo,
  keepout de antena, planos de masa y necesidad de validar RF en el producto final.

## Wisdom (Communities)
- Pendiente de confirmar con el usuario si desea sumar comunidad (foro de la cátedra, r/AskElectronics).
  Anotado como opción; no proponer de nuevo hasta que el usuario lo pida.

## Gaps
- Aún no hay simuladores interactivos propios (curva bañera, |Z| vs f). Candidato a componente futuro en `assets/`.

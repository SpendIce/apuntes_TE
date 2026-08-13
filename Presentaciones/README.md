# Presentaciones — guía de acceso para agentes

Este directorio conserva los PDF originales y una transcripción enriquecida
`*.notes.md` junto a cada uno. Para consultar el material, usar primero los
apuntes Markdown y volver al PDF sólo cuando se necesite contrastar la fuente
visual original.

## Cómo están organizados los apuntes

- Cada `## Página N` corresponde a la página `N` del PDF fuente.
- Se conserva el contenido textual, las fórmulas, unidades, tablas y ejemplos.
- Los gráficos incluyen ejes, series, tendencias, valores legibles y la
  conclusión que transmiten.
- Los circuitos y diagramas incluyen componentes, conexiones, flujo y relación
  entre bloques.
- Las fotografías e ilustraciones se describen cuando aportan información
  técnica.
- Las lecturas dudosas se declaran como tales; no deben tratarse como datos
  confirmados.

## Inventario y cobertura

| Unidad | Fuente | Apuntes accesibles | Páginas |
|---|---|---|---:|
| U1 — Confiabilidad | `U1 - Confiabilidad/01- U1 - Confiabilidad.pdf` | `U1 - Confiabilidad/01- U1 - Confiabilidad.notes.md` | 38 |
| U1 — Obtención de α y β | `U1 - Confiabilidad/02 - U1 - Confiabilidad - OBTENCIÓN DE  α  Y  β.pdf` | `U1 - Confiabilidad/02 - U1 - Confiabilidad - OBTENCIÓN DE  α  Y  β.notes.md` | 12 |
| U2 — Componentes pasivos | `U2 - Componentes Pasivos/01 - U2 - Componentes pasivos.pdf` | `U2 - Componentes Pasivos/01 - U2 - Componentes pasivos.notes.md` | 27 |
| U2 — TP de componentes pasivos | `U2 - Componentes Pasivos/02 - U2 - TP componentes pasivos.pdf` | `U2 - Componentes Pasivos/02 - U2 - TP componentes pasivos.notes.md` | 8 |
| U3 — Resistores | `U3 - Resistores/01 - U3 - Resistores.pdf` | `U3 - Resistores/01 - U3 - Resistores.notes.md` | 54 |
| U4 — Capacitores cerámicos | `U4 - Capacitores/01 - U4 - Capacitores Cerámicos.pdf` | `U4 - Capacitores/01 - U4 - Capacitores Cerámicos.notes.md` | 45 |
| U4 — Capacitores de película plástica | `U4 - Capacitores/02 - U4 - Capacitores Película Plástica.pdf` | `U4 - Capacitores/02 - U4 - Capacitores Película Plástica.notes.md` | 54 |
| U4 — Capacitores electrolíticos | `U4 - Capacitores/03 - U4 - Capacitores Electrolíticos.pdf` | `U4 - Capacitores/03 - U4 - Capacitores Electrolíticos.notes.md` | 63 |
| U4 — Capacitores electroquímicos | `U4 - Capacitores/04 - U4 - Capacitores Electroquímicos.pdf` | `U4 - Capacitores/04 - U4 - Capacitores Electroquímicos.notes.md` | 29 |
| U5 — Bobinas | `U5 - Bobinas/01 - U5- Bobinas.pdf` | `U5 - Bobinas/01 - U5- Bobinas.notes.md` | 63 |
| U5 — TP de transformador | `U5 - Bobinas/02 - U5 - TP de transformador.pdf` | `U5 - Bobinas/02 - U5 - TP de transformador.notes.md` | 11 |
| U6 — Protecciones por transitorios | `U6 - Protecciones por transitorios/01 - U6 - Protecciones por transitorios.pdf` | `U6 - Protecciones por transitorios/01 - U6 - Protecciones por transitorios.notes.md` | 48 |
| U7 — Snubbers | `U7 - Snubbers/01 - U7 - Snubbers.pdf` | `U7 - Snubbers/01 - U7 - Snubbers.notes.md` | 36 |
| U8 — Ruido | `U8 - Ruido/01 - U8 - Ruido.pdf` | `U8 - Ruido/01 - U8 - Ruido.notes.md` | 107 |
| U9 — Diseño para manufactura | `U9 - Diseño para manufactura/Diseño para Manufacturabilidad 2023 (RESUMEN).pdf` | `U9 - Diseño para manufactura/Diseño para Manufacturabilidad 2023 (RESUMEN).notes.md` | 32 |
| **Total** | **15 presentaciones** | **15 archivos de apuntes** | **627** |

## Estrategia de consulta

1. Buscar conceptos en todos los apuntes:

   ```sh
   rg -n -i 'weibull|esr|snubber|ruido térmico' Presentaciones -g '*.notes.md'
   ```

2. Abrir la sección de la página indicada.
3. Si la respuesta depende de un valor gráfico fino o de una lectura marcada
   con confianza reducida, contrastar la misma página del PDF.
4. Al citar el material, indicar unidad, archivo y número de página.

Los PDF son la fuente primaria. Los archivos `*.notes.md` son una adaptación
para recuperación y razonamiento de agentes, no un reemplazo normativo del
original.

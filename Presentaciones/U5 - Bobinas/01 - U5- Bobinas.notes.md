# U5 — Bobinas: apuntes accesibles por página

Fuente: `01 - U5- Bobinas.pdf` (63 páginas, 2026). Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio", Tecnología Electrónica (098R), Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata. Los apuntes combinan extracción de texto con revisión visual completa de las 63 páginas, incluidos gráficos, curvas B-H, tablas de materiales, fotografías de laboratorio y de componentes.

---

## Página 1 — Portada

Título **BOBINAS**. Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio". Tecnología Electrónica (098R). Docentes: Prof. Ing. Juan M. Dominici y J.T.P. Ing. Fernanda J. Zapata. Año 2026. Logo del Ejército Argentino / Facultad de Ingeniería en el ángulo superior izquierdo.

## Página 2 — Repaso: Campo eléctrico E

Repaso de electromagnetismo previo al tema bobinas. Campo eléctrico **E** generado en un punto a distancia `r'` por una carga `+q1` en reposo en el laboratorio (sistema S'). Diagrama: ejes x', y' del sistema S'; la carga `+q1` está en el origen; el vector `r'` apunta hacia el punto de observación, donde se dibuja el vector `E'` radial saliente.

Se define el campo a partir de la fuerza que sufriría una carga de prueba infinitesimal (para no perturbar el entorno), llamada "fuerza eléctrica":

```
E = k · q1 / r²
```

La constante `k` se elige tal que `E = Felec / q_prueba`. En el Sistema Internacional (mks): `k = 1/(4π·ε0)`.

## Página 3 — Repaso: Fuerza eléctrica Felec

Fuerza eléctrica ejercida sobre una carga `+q2` inmersa en el campo `E` generado por `+q1`. Diagrama: mismo sistema S', con `+q2` ubicado a distancia `r'`, mostrando los vectores `E'` y `F'elec` (paralelos, ambos radiales).

```
Felec = q2 · E = k · (q1 · q2) / r²
```

Esta es la **ley de Coulomb**. Para que sea válida, la carga `+q1` que genera el campo `E'` debe estar **EN REPOSO** en el laboratorio (sistema S' en el dibujo). La carga `+q2` puede estar en reposo o en movimiento respecto del laboratorio (respecto de S').

## Página 4 — Repaso: Campo magnético B

Campo magnético **B** generado por una carga `+q1` que se desplaza a velocidad `v` en el laboratorio (ahora llamado sistema S, "la estación"). Diagrama: vector campo magnético B representado saliendo del papel (notación de punto/círculo), perpendicular al plano formado por `v` y `r̆` (versor de r). Se muestra el ángulo α entre `v` y `r`.

```
B = k2 · q1 · (v ⊗ r̆) / r²        (⊗ = producto vectorial, r̆ = r/r)
```

equivalente a

```
B = k2 · q1 · (v ⊗ r) / r³
```

donde, en el Sistema Internacional, `k2 = μ0/(4π)`. Nota conceptual: "Mi laboratorio ahora es S. En S' la carga +q1 está en reposo, por lo que no genera campo magnético" — el campo magnético depende del sistema de referencia (es relativo al movimiento).

## Página 5 — Repaso: Fuerza magnética Fmag

Fuerza magnética ejercida sobre una carga `+q2` que se desplaza a velocidad `u` dentro de un campo magnético `B`. Diagrama: campo `B` representado por una grilla de puntos (saliendo del papel) en el sistema S; se muestran los vectores `u`, `r` y `Fmag` sobre la carga `+q2`.

```
Fmag = q2 · (u ⊗ B)        (producto vectorial)
```

Explicación física: el laboratorio sigue siendo S (la estación). El campo B es generado por `+q1`, que está en reposo en S' (el vagón) — por eso `+q1` no genera campo magnético en S', pero sí lo genera en S, pues S' se desplaza respecto de S a velocidad `v`.

## Página 6 — Repaso: Fuerza total (Fuerza de Lorentz)

Sobre una carga `q` se ejerce la combinación de la fuerza eléctrica y la fuerza magnética. La fuerza total, llamada también **"Fuerza de Lorentz"**, es la suma vectorial de ambas:

```
Ftotal = Felec + Fmag        (Fuerza de Lorentz)
```

## Página 7 — Repaso de electricidad y magnetismo (resumen)

Tabla resumen de las cinco fórmulas de las páginas 2 a 6:

| # | Concepto | Fórmula |
|---|---|---|
| 1 | Campo eléctrico E generado en r por una carga +q1 en reposo en el laboratorio | `E = k · q1/r²` |
| 2 | Fuerza eléctrica sobre +q2 dentro de un campo eléctrico E | `Felec = q2·E = k·q1·q2/r²` |
| 3 | Campo magnético B generado por +q1 que se desplaza a velocidad v | `B = k2·q1·(v⊗r̆)/r²` |
| 4 | Fuerza magnética sobre +q2 que se desplaza a velocidad u dentro de un campo B | `Fmag = q2·u⊗B` |
| 5 | Fuerza total sobre una carga eléctrica q | `Ftotal = Felec + Fmag` |

## Página 8 — Transición (repetición de fórmulas)

Diapositiva de enlace/transición hacia el tema de inducción en bobinas: repite únicamente las fórmulas `B = k2·q1·(v⊗r̆)/r²` y `Fmag = q2·u⊗B`, sin texto adicional (aparece la palabra suelta "En" al pie, posiblemente inicio de la frase de la página siguiente).

## Página 9 — Inducción magnética B en el eje de una bobina y en un toroide

Título: "Inducción Magnético B en el eje de una bobina rectilínea, con núcleo de aire, de largo L mucho mayor que su radio a, y en un toroide".

Diagrama 1 (bobina rectilínea/solenoide): vista lateral con espiras dibujadas como círculos con punto (corriente saliendo del papel) en la fila superior y círculos con cruz (corriente entrando al papel) en la fila inferior — representa el devanado visto de costado. Se marca un punto `P` en el eje, con ángulos `θ1` y `θ2` desde P hacia los extremos del bobinado, radio `a` y longitud total `L`.

Diagrama 2 (toroide): vista en corte de un toroide con puntos rojos (corriente) distribuidos en el contorno, radio `r` marcado desde el centro, y el vector `B` tangencial señalado en la parte inferior.

Gráfico: perfil normalizado `B/B0` en función de la posición axial `x` entre `-L` y `L`. Muestra una meseta plana (~1,0) entre `-L/2` y `L/2`, con caída suave hacia los extremos; en `x = ±L/2` el valor cae a ≈0,5 (efecto de borde de un solenoide finito).

Fórmula (para bobina o toroide con núcleo de aire):

```
B = μ0 · N·i / l
```

## Página 10 — B con núcleo ferromagnético, H y Fuerza Magneto Motriz

Si la bobina o el toroide tuvieran núcleo de material ferromagnético, la permeabilidad magnética sería la del material (no la del vacío `μ0`):

```
B = μ · N·i / l        (μ = permeabilidad magnética del material; B depende del medio)
```

El término `N·i / l` **no depende del medio**, y se lo llama **Intensidad de Campo Magnético H**:

```
H = N·i / l   ⟹   B = μ·H
```

Se define la **Fuerza Magneto Motriz**: `FMM = N·i`.

## Página 11 — Tres tipos de materiales magnéticos

Según su comportamiento frente a un campo magnético existen tres tipos de materiales:

1. **Ferromagnéticos**: permeabilidad muy superior a la del vacío.
2. **Paramagnéticos**: permeabilidad levemente superior a la del vacío. Son la mayoría de los materiales; no se aprecia reacción frente a un campo magnético.
3. **Diamagnéticos**: permeabilidad menor a la del vacío; rechazan al campo magnético. Ejemplo: el cobre.

Gráfico B vs H: cuatro rectas/curvas desde el origen — `μf` (ferromagnéticos, curva gris fuertemente creciente y curvada), `μp` (paramagnéticos, recta azul), `μ0` (vacío, recta roja de referencia) y `μd` (diamagnéticos, recta verde, pendiente apenas menor que `μ0`).

## Página 12 — Curva de histéresis: caso del vacío

Título de sección: "Materiales Ferromagnéticos – Curva de histéresis (curva B-H)". Subtítulo: "Curva B-H en el vacío". Gráfico: eje vertical `Bz (tesla)`, eje horizontal `H (oersteds)`; se dibuja una única recta diagonal que pasa por el origen, `B = μ0·H` (relación lineal, sin histéresis, propia del vacío/aire).

## Página 13 — Curva de histéresis: ciclo completo y dominios magnéticos

Curva de histéresis en forma de "S" (lazo mayor) con 6 puntos numerados alrededor del lazo (1 a 6), cada uno acompañado de un pequeño ícono cuadrado con flechas que representa la orientación de los **dominios magnéticos** en ese estado: en el punto 1 (origen, material virgen) los dominios están orientados aleatoriamente; progresan alineándose hasta el punto 3 (saturación `Bs`, dominios totalmente alineados); el punto 4 marca `Br` (inducción remanente, con H=0 tras haber saturado); el ciclo continúa simétricamente hacia `-Bs` (punto 6) y `-Br`.

Curva punteada verde: **"Curva de magnetización inicial (material virgen)"**, va desde el origen (punto 1) pasando por un punto intermedio (2) hasta el punto de saturación (3, `Bs`). Se indica que en la zona de saturación la pendiente vale `μ0` (la del vacío): `∂B/∂H = μ0` en saturación, porque la bobina con núcleo saturado se comporta como si tuviera núcleo de aire.

Fórmulas: `B = (1/A)·φ`, `B/H = μ`, `H = (N/l)·i`. Recuadros de correspondencia: "B ↔ Φ" y "H ↔ i".

## Página 14 — Curva de histéresis: permeabilidad inicial/máxima y fuerza coercitiva

Mismo lazo de histéresis (con los 6 puntos y dominios), ahora etiquetando: **Inducción magnética Residual o Remanente** (`Br`, en el punto 4, sobre el eje B con H=0), **Permeabilidad máxima `μmáx`** (pendiente de la recta tangente más inclinada, cerca del punto 2, la parte más empinada de la curva), **Permeabilidad inicial `μi`** (pendiente cerca del origen/punto 1), y **Fuerza coercitiva** (el valor de H, marcado como `-Hc`, donde la curva cruza el eje H yendo de saturación positiva a negativa, entre los puntos 5 y 1).

Texto: "Los imanes se fabrican con materiales de alta remanencia (campo intenso) y alta coercitividad (difíciles de desmagnetizar). Aunque se correspondan a curvas B-H de gran área, las pérdidas por histéresis no aplican pues no hay corrientes involucradas."

## Página 15 — Familia de lazos de histéresis anidados (gráfico real)

Gráfico de un texto de referencia: eje vertical `B (T)` de -1,8 a 1,8 T, eje horizontal `H (A/m)` de -150 a 150. Se superponen 7 lazos de histéresis anidados correspondientes a distintas inducciones de pico: **1,7 T** (rojo, el más externo), **1,5 T** (naranja), **1,2 T** (verde), **1,0 T** (cian), **0,8 T** (azul), **0,5 T** (magenta) y **0,3 T** (violeta, el más interno). Sobre el lazo externo (1,7 T) se señalan con flechas los puntos `BR` (remanencia, en el eje vertical) y `HC` (coercitividad, en el eje horizontal cerca del origen). Ilustra cómo el área y la forma del lazo crecen con la amplitud de excitación.

## Página 16 — Curvas B-H de un transformador medidas en laboratorio (FIE)

Título: "Curvas B-H de un transformador tomadas en el laboratorio de la FIE". Se muestran **8 fotografías de un osciloscopio** (2 filas de 4), cada una con una traza blanca/verde sobre fondo oscuro con grilla naranja, mostrando la evolución del lazo de histéresis capturado sobre un transformador real a medida que aumenta la excitación: la primera foto muestra un lazo casi imperceptible (una línea fina/inclinada), y las siguientes muestran lazos progresivamente más abiertos y anchos, hasta el último que exhibe un lazo de histéresis plenamente desarrollado (forma de "S" ancha). Ilustra en la práctica el mismo fenómeno de la familia de lazos anidados de la página 15.

## Página 17 — Material de alta coercitividad, alta remanencia, alta pérdida

Título: "Material con alta fuerza coercitiva, alta inducción remanente y alta pérdida por histéresis". Cuatro diagramas pequeños de lazos de histéresis con distinta apertura, cada uno etiquetado según el estado de los dominios magnéticos:

- Arriba-izquierda: "Pocos (o débiles) dominios magnéticos pero fáciles de rotar" → lazo angosto.
- Arriba-derecha: "Pocos (o débiles) dominios magnéticos pero difíciles de rotar" → lazo más ancho/cuadrado.
- Abajo-izquierda: "Muchos (o fuertes) dominios magnéticos pero fáciles de rotar" → lazo intermedio.
- Abajo-derecha: "Muchos (o fuertes) dominios magnéticos pero difíciles de rotar" → lazo más ancho y cuadrado (representa el caso final: material "duro" magnéticamente).

## Página 18 — Material de baja coercitividad, baja remanencia, baja pérdida

Título: "Material con baja fuerza coercitiva, baja inducción remanente y baja pérdida por histéresis". Misma disposición de 4 diagramas de dominios/lazos que la página 17, pero reordenados para llegar al caso de material "blando" magnéticamente:

- Arriba-izquierda: "Muchos (o fuertes) dominios magnéticos y fáciles de rotar" → lazo muy angosto (caso final, bajas pérdidas).
- Arriba-derecha: "Muchos (o fuertes) dominios magnéticos pero difíciles de rotar".
- Abajo-izquierda: "Pocos (o débiles) dominios magnéticos pero fáciles de rotar".
- Abajo-derecha: "Pocos (o débiles) dominios magnéticos pero difíciles de rotar".

## Página 19 — Variación de las curvas B-H con la temperatura

"El aumento de la temperatura reduce el punto de saturación del material." Dos gráficos Bm (Tesla) vs H (oersted), cada uno con dos curvas (25 °C y 100 °C):

- **F Material**: 25 °C → Bm = 0,490 T @ 15 oersted; 100 °C → Bm ≈ 0,340 T @ 15 oersted.
- **W & H Material**: 25 °C → Bm = 0,430 T @ 15 oersted; 100 °C → Bm = 0,220 T @ 15 oersted.

En ambos casos la curva a 100 °C satura a un nivel de B menor que la curva a 25 °C.

## Página 20 — Variación de las curvas B-H con la frecuencia

"A mayor frecuencia mayor área de histéresis." Gráfico B (tesla) vs H (oersteds) con una familia de lazos de histéresis para **DC**, **5.000 Hz** y **10.000 Hz**: a mayor frecuencia, los lazos se ensanchan e inclinan progresivamente más (mayor área). Se etiquetan `B0`, `-B0`, `H0`, `-H0` sobre el lazo de referencia (DC).

## Página 21 — Área del lazo B-H y pérdidas por histéresis (comparación de materiales)

"El área de la curva B-H representa las pérdidas por histéresis del material. A mayor área (o a mayor frecuencia), mayores pérdidas." Comparación directa:

- **Bajas pérdidas por histéresis** — Vitroperm 500F (73,5% Fe, 15,5% Si, 1% Cu): lazo muy angosto e inclinado, "Vitroperm 500F 10 Hz", B hasta ~1,4 T.
- **Altas pérdidas por histéresis** — Magnesil (97% Fe, 3% Si): lazo ancho y cuadrado, "Magnesil DC Hysteresis Loop", B hasta ~1,6 T.

## Página 22 — Pérdidas por corrientes inducidas (Foucault/Eddy)

Las pérdidas por corrientes inducidas, llamadas también corrientes de **Foucault** o de **Eddy** o parásitas, se producen en los núcleos de hierro (motores, transformadores) debido a las f.e.m. inducidas en el propio núcleo. Al circular por el núcleo lo recalientan por efecto Joule, generando pérdidas de energía que se suman a las pérdidas por histéresis. Cuanto más alta la frecuencia, mayor la fem inducida y mayores las pérdidas. Se reducen dividiendo el núcleo en láminas delgadas separadas por una capa de barniz aislante, y aumentando la resistividad de la aleación.

Diagramas: (1) bloque de núcleo macizo con un gran lazo de corriente inducida (rojo) recorriendo todo el bloque, atravesado por el flujo (flecha azul) — corriente de Eddy grande; (2) el mismo bloque dividido en láminas apiladas, cada lámina con su propio lazo de corriente inducida mucho más pequeño — corrientes de Eddy reducidas; (3) dibujo 3D de un "Núcleo de acero laminado" mostrando las "Láminas individuales" apiladas (tipo núcleo E-I).

## Página 23 — Curva de magnetización inicial (hierro templado)

"Curva de magnetización inicial (se mide sobre el material virgen)". Gráfico con doble eje vertical: `B(T)` (0 a 1,6) a la izquierda y `μ(H)` en Wb/(A·v·m) (0 a 8·10⁻³) a la derecha; eje horizontal "Excitación magnética H (A·v·m⁻¹)" de 0 a >1000. Curva roja `B(H)`: sube rápidamente y luego satura cerca de 1,6 T. Curva verde punteada `μ(H)`: parte alta, alcanza un máximo en el punto `a` (H≈100–150) y luego decrece monótonamente. Se incluye una línea de referencia casi plana rotulada "Aire" (pendiente `μ0`, prácticamente nula en esta escala). Pie de figura: "Curva de imantación del hierro templado".

## Página 24 — Comparación de curvas de magnetización inicial (9 materiales)

Gráfico "B field, tesla" (0–2,0) vs "H field, ampere-turns/inch" (0–160), con 9 curvas numeradas:

1. Hoja de acero
2. Acero al silicio
3. Acero de crisol
4. Acero al tungsteno
5. Acero magnético
6. Hierro de crisol
7. Níquel
8. Cobalto
9. Magnetita

La curva 1 (hoja de acero) es la que satura más rápido y al nivel más alto (~1,7 T con H≈20); la curva 9 (magnetita) es la más lenta y baja (~0,3 T con H=160). Las curvas intermedias (2 a 8) se ordenan decrecientemente entre ambos extremos.

## Página 25 — Permeabilidad inicial y permeabilidad máxima

Dos gráficos "Flux Density" (B, tesla) vs "Magnetizing Force" (H), ambos mostrando la curva de magnetización inicial: a la izquierda, "**Permeabilidad inicial**" — recta tangente `μi` trazada muy cerca del origen (con detalle ampliado en un círculo); a la derecha, "**Permeabilidad máxima**" — recta tangente `μmáx` trazada en el punto de mayor pendiente de la curva (la "rodilla").

## Página 26 — ¿Qué permeabilidad dan las hojas de especificaciones?

```
μ = B/H          (permeabilidad del material)
μr = μ/μ0        (permeabilidad relativa)
```

La permeabilidad inicial `μi` se obtiene dividiendo `B/H` a una corriente sumamente baja (normalizada) **sobre la curva de magnetización inicial** (no sobre la curva de histéresis). Advertencia del docente: "Lamentablemente al μ dado en los manuales lo llaman mu inicial pero en realidad es el μr entre el μi y el μ0", es decir:

```
μ"inicial" (del manual) = μi / μ0
```

Diagramas: curva de histéresis con `Br`, `H` y `B` marcados cerca de la rodilla (con flechas rojas indicando ΔH y ΔB); y curva de magnetización inicial con zoom circular sobre `μi` cerca del origen.

## Página 27 — Ejemplo de hoja de especificaciones (Cosmo Ferrites)

Encabezado de fabricante: **COSMO FERRITES LIMITED**, Office No. 517, 5th Floor, Block A, DLF Towers, Jasola, New Delhi 110 025 India. Tabla de propiedades:

| Property | Symbol | Unit | Temp (°C) | CF196 | CF139 | CF297* |
|---|---|---|---:|---:|---:|---:|
| Initial permeability ±20% | µiac | – | 25 | 2000 | 2100 | 2100 |
| Saturation flux density (H=1kA/m) | Bs | mT | 25 | 500 | 490 | 518 |
| Saturation flux density (H=1kA/m) | Bs | mT | 100 | 400 | 390 | 410 |
| Residual flux density | Br | MT | 25 | 210 | – | (sin dato) |
| Coercivity | Hc | A/m | 25 | 16 | 21 | 21 |

Anotación sobre la fila "Initial permeability": la unidad aparece vacía ("–") "porque en realidad es un `μr`" (relación adimensional), confirmando la fórmula de la página 26: `μ"inicial" = μi/μ0`.

## Página 28 — Derivación de la fórmula de inductancia L

```
B = φ/A = μH = μ·(N·i/l)   ⟹   φ = μ·(A·N/l)·i = K·i,   con K = μ·A·N/l
```

Analogía marcada en rojo: `φ ∝ i` si `μ = cte` (igual que `Q ∝ V` si `ε = cte` en un capacitor).

```
fem = -N·dφ/dt = -N·d(K·i)/dt = -N·K·di/dt = -μ·(A·N²/l)·di/dt
```

**"Llamamos inductancia L = -μ·A·N²/l"** (así, con signo negativo, tal como aparece escrito en la diapositiva original —surge directamente de agrupar el coeficiente de `di/dt` en la expresión de la fem).

```
fem = -N·dφ/dt = -L·di/dt   ⟹   N·dφ = L·di   ⟹   L = N·dφ/di   ⟹   L ∝ dφ/di
```

## Página 29 — Zona de saturación y reducción de la inductancia

Gráfico `φ;B` vs `i;H` mostrando la curva de magnetización entrando en la zona de saturación. Se marcan dos pendientes: `L1 ∝ Δφ/Δi` (tomada en la zona lineal, antes de saturar) y `L2 ∝ Δφ/Δi` (tomada ya en la zona de saturación, con la curva casi horizontal). Texto: "La pendiente de L1 es mucho mayor que la de L2, por lo que L1 ≫ L2". En la parte inferior se dibuja una señal de "corriente continua, con ripple superpuesto" (ondulación senoidal sobre un nivel de DC) proyectada sobre el eje `i;H`, mostrando que si el punto de operación DC se ubica cerca de la saturación, el ripple queda en la zona de baja pendiente (L2).

## Página 30 — Ejemplo real de curva de saturación (High Flux HF)

Gráfico de datasheet: núcleo **"High Flux HF 125 Perm"**, `φ;B` (eje vertical, hasta 1,2) vs `i;H` (H, oersted, 0–250). Se repiten los conceptos de la página 29: `L1 ≫ L2`, con `L1` tomada en la parte más inclinada (zona lineal, baja corriente) y `L2` en la parte aplanada (alta corriente, cerca de saturación). También se dibuja la corriente continua con ripple superpuesto proyectada sobre el eje H.

## Página 31 — Consecuencias prácticas de operar cerca de la saturación

Texto explicativo: como la inductancia es proporcional a `dφ/di`, a medida que nos acercamos a la zona de saturación (donde la curva de histéresis se hace casi horizontal) la inductancia se reduce, y la bobina se parece cada vez más a una con núcleo de aire. En esa circunstancia la reactancia `XL = ωL` también será mucho menor. Ejemplo de riesgo: si se usa esa bobina como parte de un filtro LC para reducir el ripple de una fuente de DC, y por error la componente de corriente continua hace trabajar al núcleo casi saturado, la reactancia real es mucho menor a la calculada suponiendo la zona lineal — por lo que la corriente real que circula es mucho mayor a la estimada, pudiendo dañar la bobina o el circuito alimentado.

Dos diagramas pequeños: "Correcto, XL1 coincide con el valor calculado" (pendiente L1 tomada correctamente en zona lineal) vs "Errado, XL2 mucho menor que el valor calculado" (pendiente L2 tomada por error cerca de la saturación).

## Página 32 — Materiales magnéticos: panorama general

"El elemento principal con el que se cuenta al desarrollar componentes magnéticos es el material magnético a utilizar." Se dispone básicamente de:

1. Acero al silicio
2. Aleación de Níquel – Hierro (Permalloy)
3. Aleación de Hierro – Cobalto (Permendur)
4. Aleaciones metálicas amorfas (metales no cristalinos, "vidrios metálicos")
5. Ferrites (cerámicas aglutinadas con materiales ferrosos)
6. Tierras raras, para imanes extremadamente poderosos, aleaciones de Neodimio-Hierro-Boro (Nd₂Fe₁₄B)

Las características que describen y comparan estos materiales son: la saturación, la permeabilidad, la resistividad, la remanencia, la coercitividad y la temperatura de Curie (a la cual el material pierde sus propiedades magnéticas).

## Página 33 — Acero al silicio

Es el material típico para fabricar transformadores e inductores a frecuencia de red (100 Hz–120 Hz). Tiene muy alta inducción de saturación y relativamente alta permeabilidad a niveles altos de flujo. Es de moderadas pérdidas a frecuencias de audio. No se usa a frecuencias mayores porque su resistividad no es suficientemente alta y tendría altas pérdidas por corrientes inducidas. Gráfico: "Silicon B-H Loop: 97% Fe 3% Si" (Figura 2-3), lazo de histéresis cuadrado, B hasta ±1,6 T, H hasta ±1,6 oersted.

## Página 34 — Tabla comparativa de aleaciones de hierro

| Material Name | Composition | Initial Permeability µi | Flux Density Bs (Tesla) | Curie Temp. (°C) | dc Coercive Force Hc (Oersteds) | Density (g/cm³) |
|---|---|---:|---:|---:|---:|---:|
| Silicon | 3% Si, 97% Fe | 1.5 K | 1.5–1.8 | 750 | 0.4–0.6 | 7.63 |
| Supermendur* | 49% Co, 49% Fe, 2% V | 0.8 K | 1.9–2.2 | 940 | 0.15–0.35 | 8.15 |
| Orthonol | 50% Ni, 50% Fe | 2 K | 1.42–1.58 | 500 | 0.1–0.2 | 8.24 |
| Permalloy | 79% Ni, 17% Fe, 4% Mo | 12 K–100 K | 0.66–0.82 | 460 | 0.02–0.04 | 8.73 |
| Supermalloy | 78% Ni, 17% Fe, 5% Mo | 10 K–50 K | 0.65–0.82 | 460 | 0.003–0.008 | 8.76 |

## Página 35 — Lazos B-H: Magnesil y Supermendur

Dos gráficos de lazos de histéresis DC: "Magnesil DC Hysteresis Loop" (Figura 2-3, 97% Fe 3% Si, B hasta ±1,6 T, H hasta ±1,6 oersted) y "Supermendur DC Hysteresis Loop" (Figura 2-4, 49% Fe 49% Co 2% V, B hasta ±2,2 T, H hasta ±1,6 oersted — el lazo con mayor densidad de flujo de saturación de la serie).

## Página 36 — Lazos B-H: Orthonol y Square Permalloy 80

Dos gráficos: "Orthonol DC Hysteresis Loop" (Figura 2-5, 50% Fe 50% Ni, B hasta ±1,6 T, H hasta ±0,8 oersted) y "Square Permalloy 80 DC Hysteresis Loop" (Figura 2-6, 79% Ni 17% Fe 4% Mo, B hasta ±0,8 T, H hasta ±0,16 oersted — lazo muy cuadrado y estrecho en H, típico de materiales de alta permeabilidad).

## Página 37 — Lazo B-H: Supermalloy

Gráfico "Supermalloy DC Hysteresis Loop" (Figura 2-7, 78% Ni 17% Fe 5% Mo), B hasta ±0,8 T, H hasta ±0,16 oersted — lazo extremadamente angosto y cuadrado, coherente con su bajísima fuerza coercitiva (Hc = 0,003–0,008 Oe, tabla de página 34).

## Página 38 — Tabla comparativa de aleaciones metálicas amorfas

| Material Name | Major Composition | Initial Permeability µi | Flux Density Bs (Tesla) | Curie Temp. (°C) | dc Coercive Force Hc (Oersteds) | Density (g/cm³) |
|---|---|---:|---:|---:|---:|---:|
| 2605SC | 81% Fe, 13.5% B, 3.5% Si | 1.5K | 1.5–1.6 | 370 | 0.4–0.6 | 7.32 |
| 2714A | 66% Co, 15% Si, 4% Fe | 0.8K | 0.5–0.65 | 205 | 0.15–0.35 | 7.59 |
| 2714AF | 66% Co, 15% Si, 4% Fe | 2K | 0.5–0.65 | 205 | 0.1–0.2 | 7.59 |
| Nanocrystal Vitroperm 500F* | 73.5% Fe, 1% Cu, 15.5% Si | 30K–80K | 1.0–1.2 | 460 | 0.02–0.04 | 7.73 |

## Página 39 — Lazos B-H: Metglas 2605SC y 2714A

Dos gráficos: "Metglas Type 2605SC DC Hysteresis Loop" (Figura 2-8, 81% Fe 13.5% B 3.5% Si, B hasta ±1,6 T, H hasta ±0,6 oersted, lazo cuadrado y estrecho) y "Metglas Type 2714A DC Hysteresis Loop" (Figura 2-9, 66% Co 15% Si 4% Fe, B hasta ±0,6 T, H hasta ±0,05 oersted — lazo aún más estrecho).

## Página 40 — Lazos B-H: Metglas 2714AF y Vitroperm 500F

Dos gráficos: "Metglas Type 2714AF DC Hysteresis Loop" (Figura 2-10, 66% Co 15% Si 4% Fe, B hasta ±0,6 T, H hasta ±10 oersted — lazo inclinado, no cuadrado) y "Vitroperm 500F 10 Hz" (Figura 2-11, 73,5% Fe 15,5% Si 1% Cu, B hasta ±1,4 T, H hasta ±0,5 oersted — lazo delgado e inclinado, bajas pérdidas, consistente con la página 21).

## Página 41 — Ferrites: Manganeso-Zinc y Níquel-Zinc

**Manganeso-Zinc (MnZn)**: es el tipo de ferrite más común, usado en muchísimas más aplicaciones que el de Níquel-Zinc; viene en una gran variedad de combinaciones; su campo de aplicación es para frecuencias menores a 2 MHz.

**Níquel-Zinc (Ni-Zn)**: se caracteriza por su particularmente alta resistividad, varios órdenes de magnitud mayor que la de Mn-Zn; su empleo típico es para frecuencias desde 1-2 MHz hasta varios cientos de MHz.

| Materials | Initial Permeability µi | Flux Density Bmax (Tesla) | Curie Temperature (°C) | dc Coercive Force Hc (Oersteds) | Resistivity (Ω·cm) |
|---|---:|---:|---:|---:|---:|
| Manganese Zinc | 750–15 K | 0.3–0.5 | 100–300 | 0.04–0.25 | 10–100 |
| Nickel Zinc | 15–1500 | 0.3–0.5 | 150–450 | 0.3–0.5 | 10⁶ |

## Página 42 — Denominación de ferrites del fabricante Magnetics

"Denominación del material según el fabricante Magnetics":

| *Magnetics Material Name | Initial Permeability µi | Flux Density Bs@15 Oe (Tesla) | Residual Flux Br (Tesla) | Curie Temperature (°C) | dc Coercive Force Hc (Oersteds) | Density (g/cm³) |
|---|---:|---:|---:|---:|---:|---:|
| K | 1500 | 0.48T | 0.08T | >230 | 0.2 | 4.7 |
| R | 2300 | 0.50T | 0.12T | >230 | 0.18 | 4.8 |
| P | 2500 | 0.50T | 0.12T | >230 | 0.18 | 4.8 |
| F | 5000 | 0.49T | 0.10T | >250 | 0.2 | 4.8 |
| W | 10,000 | 0.43T | 0.07T | >125 | 0.15 | 4.8 |
| H | 15,000 | 0.43T | 0.07T | >125 | 0.15 | 4.8 |

## Página 43 — Lazos B-H: K Material y P&R Material (ferrites)

Dos gráficos Bm(Tesla) vs H(oersted), cada uno con curvas a 25 °C y 100 °C: "K Material" (Figura 2-12; 25 °C → Bm=0,460T @15 oersted, 100 °C → Bm=0,350T @15 oersted) y "P & R Material" (Figura 2-13; 25 °C → Bm=0,500T @15 oersted, 100 °C → Bm=0,375T @15 oersted).

## Página 44 — Lazos B-H: F Material y W&H Material (ferrites)

Dos gráficos similares: "F Material" (Figura 2-14; 25 °C → Bm=0,490T @15 oersted, 100 °C → Bm=0,340T @15 oersted) y "W & H Material" (Figura 2-15; 25 °C → Bm=0,430T @15 oersted, 100 °C → Bm=0,220T @15 oersted). En ambos casos, mayor temperatura reduce la inducción de saturación — coherente con el fenómeno de la página 19.

## Página 45 — Denominación de ferrites según diferentes fabricantes

Tabla cruzada por permeabilidad y fabricante:

| Permeability | 1500 | 2300 | 2500 | 3000 | 5000 | 10000 | 15000 |
|---|---|---|---|---|---|---|---|
| Application | Power | Power | Power | Power | Filter | Filter | Filter |

Designaciones de material por fabricante (mismo orden de columnas de permeabilidad):

| Manufacturer | 1500 | 2300 | 2500 | 3000 | 5000 | 10000 | 15000 |
|---|---|---|---|---|---|---|---|
| Magnetics | K | R | P | — | F | W | H |
| Ferroxcube | 3F35 | 3F3 | 3C94 | 3C81 | 3E27 | 3E5 | 3E7 |
| Fair-Rite | — | — | 78 | — | 75 | 76 | — |
| Siemens | N49 | N87 | N67 | T41 | T35 | T38 | T46 |
| TDK Corp. | PC50 | PC40 | PC44 | H5A | HP5 | H5C2 | H5C3 |
| MMG | — | — | F44 | F5 | F5C | F-10 | F-39 |
| Ceramic Mag | MN67 | MN80 | MN80 | MN8CX | MN60 | MC25 | MC15K |
| Tokin | — | — | HBM | B25 | B3100 | H5000 | H12000 |
| Ferrite Int. | TSF-5099 | TSF-7099 | TSF-7070 | TSF-8040 | TSF-5000 | TSF-010K | — |

(Nota: los guiones representan celdas sin dato visible en la tabla original; los valores de permeabilidad efectivos de cada fabricante pueden diferir ligeramente del encabezado nominal, como muestran las filas de "Permeability, µi" del original.)

## Página 46 — Circuitos magnéticos: analogía con la ley de Ohm (reluctancia)

Dado un circuito magnético cuadrado de permeabilidad `μ`, largo `l` por tramo (4 tramos, largo total `4l`) y sección de área `A`, que contiene un flujo `φ` generado por la corriente `i` sobre una bobina de `N` vueltas (diagrama: núcleo cuadrado con bobinado de N vueltas, corriente `i` entrante, flujo `Φ` circulando, sección `A` marcada):

```
Inducción:  B = μ·H = μ·(N·i)/(4l)         Fuerza magneto motriz: F = N·i
φ = B·A = μ·(N·i/4l)·A = N·i / [(1/μ)·(4l/A)]
```

Por analogía con la resistencia de un conductor `R = ρ·Largo/A`, se define el término `(1/μ)·(Largo/A)` como una resistencia magnética, llamada **Reluctancia**:

```
R = (1/μ) · (Largo/A)
```

## Página 47 — Ley de Ohm magnética: ejemplo con 4 tramos

Aplicando el equivalente a la ley de Ohm se facilita el cálculo del flujo por cada rama de un circuito magnético. Para el núcleo cuadrado de la página 46, dividido en 4 tramos iguales de largo `l`:

```
Rtotal = (1/μ)·(4l/A) = 4·(1/μ)·(l/A)
Rrama = (1/μ)·(l/A)
Rtotal = 4·Rrama
```

Diagrama de equivalencia: el circuito magnético (núcleo cuadrado con bobinado `F`, N vueltas) se traduce a un circuito eléctrico equivalente de una sola malla, con una fuente `F` (fuerza magneto motriz) y una resistencia `Rtotal`, análogo a la ley de Ohm: `φ = F/Rtotal ⟷ I = V/R`.

## Página 48 — Ejemplo de circuito magnético con dos ramas

"Con la simple aplicación de un equivalente a la ley de Ohm se facilita el cálculo del flujo por cada rama de un circuito magnético." Diagrama: núcleo con forma de "doble ventana" (tipo transformador con rama central), con bobinado `F`, N vueltas, sección `A`, corriente `i`; el flujo principal `Φ` se divide en dos ramas laterales `Φ1` y `Φ2`, cada tramo de largo `l`. Se muestra también el circuito eléctrico equivalente: una fuente `F` en serie con una reluctancia `R`, alimentando dos ramas en paralelo (cada una con dos reluctancias `R` en serie, correspondientes a `Φ1` y `Φ2`), replicando la topología magnética como red de reluctancias tipo "puente" (tres tramos horizontales × dos ramas verticales).

## Página 49 — Circuitos magnéticos: entrehierro (fórmulas)

Diagrama de un núcleo cuadrado con un pequeño entrehierro (gap de aire) de largo `la` en uno de los tramos (largo total del tramo con núcleo `ln`, área `A`), bobinado de N vueltas con corriente `i`. Circuito eléctrico equivalente: fuente `F` con dos reluctancias en serie, `Rn` (núcleo) y `Ra` (entrehierro/aire).

```
Rn = (1/μn)·(ln/A)      Ra = (1/μa)·(la/A)      Rtotal = Rn + Ra
φ = F / (Rn + Ra)
```

Nota en rojo: "Al aplicar un entrehierro aumenta la reluctancia total, por lo tanto, puedo aumentar la Fuerza Magneto Motriz sin que aumente el flujo, o sea que puedo aumentar la corriente sin saturar al núcleo."

## Página 50 — Efecto del entrehierro sobre la curva B-H

"El entrehierro inclina la curva B-H a la derecha, permitiendo mucha más Fuerza Magneto Motriz `F = N·i` sin saturar al núcleo, lo que habilita a trabajarlo con corrientes mucho mayores. Equivale a tener un material con una permeabilidad menor." Dos gráficos B-H comparativos lado a lado: "Sin entrehierro" (lazo de histéresis alto y angosto, satura a `Bmax`/`Br` con poco `H`) vs "Con entrehierro" (mismo lazo pero "acostado"/inclinado hacia la derecha, requiriendo mucho más `H` — más corriente — para alcanzar la misma saturación).

## Página 51 — Bobinas con núcleo de aire: bobina de una capa

Diagrama de una bobina helicoidal de una sola capa (vista como espiras superpuestas), con diámetro `2r` y longitud `l`. Fórmula (Wheeler, para núcleo de aire):

```
L = N²·r² / (228·r + 254·l)     [microhenry]
```

donde `L`: inductancia (el texto original la rotula "en H", aunque por la fórmula el resultado es en microhenrios), `r`: radio de la bobina en mm, `l`: longitud de la bobina en mm (debe ser `l > 0,8·r`), `N`: número de espiras.

## Página 52 — Bobinas con núcleo de aire: bobinas multicapa (bobina de Brooks)

"Bobinas multicapa. Para una dada longitud de alambre, la relación de forma con la que se obtiene mayor inductancia es la de sección cuadrada (c=b) y de radio medio de a=3c/2. Se la denomina **bobina de Brooks**." Diagramas comparativos: bobina "grande" (sección alargada), la "bobina de Brooks" (sección cuadrada c=b, con radio medio marcado `a=3c/2`), y una "bobina con muchas espiras" (sección más delgada/alta).

```
Bobina de Brooks:  L = 1,6994·10⁻⁶ · a · N²   [Henry]     (a en metros)
Caso general (c=b): L = 4·10⁻⁷·π·a·N²·[(0,5 + S1/12)·ln(8/S1) - 0,84834 + 0,2041·S1]   [Henry]
                     con S1 = (c/2a)²   (a en metros)
```

## Página 53 — Bobina toroidal con núcleo ferromagnético (fórmula general)

Diagrama de un toroide con diámetro externo `dext`, diámetro interno `dint` y altura `h`. Fórmula de inductancia:

```
L = 0,0002 · μr · n² · h · ln(dext/dint)
```

donde `μr` es la permeabilidad relativa (algunos fabricantes la llaman "inicial"), `h` en mm, `dext` y `dint` en cualquier unidad siempre que sea la misma para ambos, `n` es el número de espiras. Despejando `n`:

```
n = √[ L / (0,0002 · μr · h · ln(dext/dint)) ]
```

## Página 54 — Ejemplo: núcleo toroidal COSMO CF195 (dimensiones)

Ejemplo con el núcleo que vende Elemon, código FE4518162, código de fabricante CF195 T5818C TCORE, identificado como de COSMO FERRITE LIMITED. Tabla de dimensiones del catálogo (tipo T5818, Fig. 2):

| Type | Fig | A (mm) | B (mm) | C (mm) |
|---|---|---|---|---|
| T5818 | 2 | 58,3±1,0 | 40,8±0,8 | 17,6±0,5 |

Es decir: `dext = 58,3 mm`, `dint = 40,8 mm`, `h = 17,6 mm`. Del mismo catálogo, para el tipo CF195 la permeabilidad relativa (o inicial) es de **5000**.

## Página 55 — Ejemplo: cálculo de espiras y verificación experimental

Para `L = 10 mHy` (10.000 µHy) la fórmula da `n = 40` espiras. Verificación de laboratorio: "Bobinamos 40 espiras en ese toroide y medimos **12,6 mHy**" (diferencia respecto del valor calculado, atribuible a tolerancias de permeabilidad/dimensiones del núcleo real).

## Página 56 — Fórmulas con el factor de inductancia AL

"En general los fabricantes del material magnético toroidal proveen un dato que simplifica los cálculos. Es el número **AL**, llamado 'Factor de inductancia'." Surge de la ecuación general de inductancia del toroide, acomodada para cálculos manuales más sencillos. El número AL acompaña las hojas de datos y en general representa: **mH cada 1000 espiras**, o **µH cada 100 espiras**, o **nH por espira**.

```
Para calcular la inductancia (AL en mH/100 esp): L = AL · (n/100)²
Para calcular el número de espiras (AL en mH/100 esp): n = 100 · √(L_deseada / AL)
```

**Atención**: si AL está dado en mH/1000 espiras, reemplazar el 100 por 1.000 en las fórmulas (resultado en mH). Si AL está dado en nH por espira, reemplazar el 100 por 1 (resultado en nH).

## Página 57 — Verificación del ejemplo con AL

Continuando con el toroide COSMO CF195 (n=40 espiras calculadas para L=10 mH), se verifica usando AL. El catálogo (tabla "AL (nH) +30%/-20%": CF130=3600, CF265=6000, **CF195/195A=6000**, CF19...=7200) indica AL = 6000 dado en nH. Como está en nH, se reemplaza 100 por 1:

```
L = AL · n² = 6000 · 40² = 9,6 mH
```

Resultado: efectivamente se obtiene casi 10 mH, validando la fórmula y el catálogo.

## Página 58 — Efecto skin: concepto y fórmula de penetración

"Al aumentar la frecuencia la circulación de cargas se separa del centro del conductor, reduciendo el área efectiva de conducción; consecuentemente aumenta la resistencia efectiva y se reduce el Q en circuitos resonantes. También reduce el número de líneas de flujo entre espiras, reduciendo la inductancia." Diagrama: sección de un conductor cilíndrico mostrando el diámetro total `Dw`, la profundidad de penetración `Ds` (anillo exterior sombreado = "área de conducción efectiva") y la dirección del "flujo de corriente" a lo largo del conductor.

```
Ds = (1/2π) · √(10⁷·ρ / (μr·f))     [metros]
```

donde `ρ` = resistividad del material conductor (Ω·m), `μr` = permeabilidad relativa, `f` = frecuencia (Hz).

## Página 59 — Efecto skin: tabla de penetración por material y frecuencia

"Penetración (Ds) en metros, para diferentes materiales y frecuencias":

| Material | 50 Hz | 1 kHz | 100 kHz | 1 MHz | 10 MHz |
|---|---:|---:|---:|---:|---:|
| Cobre | 9,3·10⁻³ | 2,09·10⁻³ | 2,09·10⁻⁴ | 6,62·10⁻⁵ | 2,09·10⁻⁵ |
| Aluminio | 1,16·10⁻² | 2,59·10⁻³ | 2,59·10⁻⁴ | 8,19·10⁻⁵ | 2,59·10⁻⁵ |
| Hierro (3% Si) | 2,82·10⁻³ | 6,30·10⁻⁴ | 6,30·10⁻⁵ | 1,99·10⁻⁵ | 6,30·10⁻⁶ |
| Grafito | 2,64·10⁻¹ | 5,90·10⁻² | 5,90·10⁻³ | 1,87·10⁻³ | 5,90·10⁻⁴ |

La penetración se reduce fuertemente al aumentar la frecuencia (más de 2 órdenes de magnitud entre 50 Hz y 10 MHz para todos los materiales listados); el hierro al silicio tiene la penetración más chica de los conductores metálicos listados debido a su alta permeabilidad relativa.

## Página 60 — Galería de componentes: inductores diversos (sin texto)

Página sin título ni texto, únicamente fotografías de componentes reales agrupadas en dos filas: fila superior — inductor SMD tipo "block" con terminales metálicos planos, e inductor SMD wirewound con bobinado visible de alambre dorado sobre núcleo cerámico rectangular; fila inferior — componente de aspecto axial con bandas de colores (similar a un resistor, pero es un inductor axial de RF con código de colores), y un par de núcleos tipo "pot core" (semiesferas negras) con bobinado de cobre visible entre ambas mitades, apiladas.

## Página 61 — Galería de componentes: inductores diversos (sin texto)

Página sin título ni texto, fotografías de componentes: fila superior — inductor de potencia con terminales tipo "lug"/ojal metálico marca **VISHAY**, y un pequeño inductor SMD rojo de perfil bajo con terminales metálicos en gancho; fila inferior — chip inductor/ferrite bead cerámico rectangular con terminaciones metálicas en los extremos (aspecto de capacitor MLCC), y un inductor moldeado negro con núcleo toroidal/doble-D y terminales pasantes (through-hole) tipo "radial".

## Página 62 — Galería de componentes: inductores toroidales (sin texto)

Página sin título ni texto, fotografías: arriba — inductor toroidal con doble bobinado (modo común) sobre base con brida/tornillo de sujeción, y un inductor toroidal amarillo/negro con bobinado de cobre visible sobre carcasa de montaje pasante marcado "PE-53113NL"; abajo — un pequeño toroide amarillo con múltiples espiras de cobre esmaltado y terminales pasantes rígidos, y un inductor SMD negro compacto con bobinado de cobre visible en la base y terminales tipo gullwing.

## Página 63 — (continuación de galería, sin título ni texto)

Nota de recuento de páginas: el PDF reporta 63 páginas totales; el contenido de imágenes de las páginas 60 a 63 forma una única galería fotográfica continua de tipos comerciales de bobinas/inductores (SMD, axiales, toroidales, con núcleo de ferrite, wirewound, moldeados) sin texto explicativo asociado, cerrando la presentación.

---

## Notas de confianza de la transcripción

- Extracción de texto de respaldo: `pdftotext -layout` sobre las 63 páginas; el orden de líneas no siempre coincide con el orden visual de lectura en diapositivas con diagramas complejos (páginas 2–8 en particular), por lo que la transcripción final se basó en la revisión visual de las 16 láminas de contacto (2×2, 150 dpi) más que en el texto crudo.
- Páginas re-renderizadas individualmente a **300 dpi** para verificar detalles de fórmulas: **página 28** (confirmó el signo negativo tal como aparece en el original: `L = -μ·A·N²/l`) y **página 46** (confirmó `B = μ·(N·i)/(4l)` y la reluctancia `R = (1/μ)·(Largo/A)`).
- Páginas 60 a 63 no contienen texto extraíble (confirmado con `pdftotext -f 60 -l 63`, salida vacía); son galerías fotográficas de componentes sin rótulos, descriptas visualmente en detalle.
- Las tablas de comparación de materiales (páginas 27, 34, 38, 41, 42, 45, 59) se transcribieron completas con todos los valores numéricos visibles en las láminas de contacto a 150 dpi; la legibilidad fue suficiente en todos los casos sin necesitar re-render adicional.
- La tabla de la página 45 (denominación cruzada de ferrites por fabricante) presenta algunas celdas sin dato visible en el original (marcadas aquí con "—"); no se trata de una omisión de la transcripción sino de espacios en blanco de la tabla fuente.
- Confianza general: **alta** en todas las 63 páginas. No se identificaron zonas de texto o gráfico ilegibles que requirieran marcarse como de baja confianza.

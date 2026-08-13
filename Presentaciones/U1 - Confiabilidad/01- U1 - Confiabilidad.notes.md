# Tecnología Electrónica — Unidad Nº 1: Confiabilidad

Fuente: `01- U1 - Confiabilidad.pdf` (38 páginas). Instituto: Facultad de Ingeniería del Ejército.

---

## Página 1 — Portada

Diapositiva de título. Logo institucional (escudo "EST" — Escuela Superior Técnica) en la parte superior.

- Título: **Tecnología Electrónica**
- **Unidad Nº 1: Confiabilidad**
- **Instituto:** Facultad de Ingeniería del Ejército

---

## Página 2 — Aseguramiento de la Confiabilidad

- La Confiabilidad está vinculada con todas las etapas de creación y todo el período de empleo del producto.
- Incidencia de las etapas en la confiabilidad:
  1. Se fija durante el diseño y cálculo inicial.
  2. Se asegura en la producción mediante la elección correcta de la tecnología de elaboración y control de calidad de los materiales iniciales, productos semiacabados, producto terminado y control de regímenes y condiciones de producción.
  3. Se conserva utilizando métodos correctos de almacenamiento y respetando las condiciones en el uso del producto.

---

## Página 3 — Etapa de Diseño

Puntos a tener en cuenta en la etapa de diseño:

1. La elección de los componentes y elementos a utilizar → *Calidad*.
2. La unificación de los componentes disminuye las fallas.
3. Diseño modular → Bloques (sistema complejo compuesto de elementos funcionales).
4. Estandarización de las especificaciones.
5. Los regímenes de trabajo deben corresponder a las capacidades de los componentes, no permitir prestaciones más pesadas que las indicadas en la documentación técnica. Prestar atención a los regímenes transitorios.
6. Posición de los componentes. Diferente distribución de los mismos, dan diferentes condiciones térmica, vibraciones, etc.
7. Facilitar la accesibilidad a las diferentes partes del sistema → Los bloques permiten el mantenimiento en la explotación.
8. Dispositivos de protección que eviten la falla de todo el sistema y lo migre a un estado seguro o de emergencia.

---

## Página 4 — Etapa de Producción

Puntos a tener en cuenta en la etapa de producción:

1. Debe mantenerse una serie de condiciones vinculadas con el mantenimiento de la disciplina en las técnicas de montaje.
2. Observación de la constancia de los procesos tecnológicos en la elaboración de los artículos.
3. Estricto control de calidad con respecto a los componentes, tanto propios como adquiridos de terceros.
4. Prohibición de disminución de los estándares de calidad (sustitución o alteración de los componentes).
5. Prohibición de utilización de elementos que han sido almacenados y transportados en forma indebida.
6. Cuidado de las normas ergonométricas del lugar de trabajo.
7. Evitar modificaciones en el ensamblaje y reglas de montaje eléctrico.
8. Control de Calidad permanente de los productos terminados.

---

## Página 5 — Etapa de Almacenamiento y Explotación

Puntos a tener en cuenta en la última etapa:

1. Condiciones climatológicas de explotación (temperatura, humedad, presión, etc.) → *Medio Ambiente*.
2. Un sistema de prevención y mantenimiento adecuado tiene gran importancia para conservar la confiabilidad.

---

## Página 6 — Porcentaje de Incidencia de cada Etapa

Título del gráfico: **"Incidencia de las Etapas"**. Gráfico de torta 3D (pie chart) con 4 porciones, sin ejes (es un gráfico circular de porcentajes de incidencia sobre la confiabilidad total).

Correspondencia porción de color ↔ categoría (verificada por color de leyenda):

| Categoría   | Color en el gráfico       | Porcentaje |
|-------------|---------------------------|-----------|
| Diseño      | Lila/lavanda claro        | 45%       |
| Producción  | Bordó/marrón oscuro       | 20%       |
| Explotación | Azul medio                | 30%       |
| Desgaste Natural | Celeste/cian claro   | 5%        |

Conclusión a extraer: la etapa de **Diseño** es la que más incide en la confiabilidad final del producto (45%), seguida de **Explotación** (30%), luego **Producción** (20%), y en menor medida el **Desgaste Natural** intrínseco (5%). Suma total = 100%.

---

## Página 7 — Portada Unidad Nº 2

Logo institucional (escudo "EST").

- Título: **Tecnología Electrónica**
- **Unidad Nº 2: Tiempos de Vida según una Distribución de Weibull**
- **Instituto:** Facultad de Ingeniería del Ejército

---

## Página 8 — Modelos de Confiabilidad

- Los productos que son capaces de funcionar como se espera por un largo período de tiempo según las condiciones de explotación del fabricante, se dice que son **confiables**.
- **Falla** es cuando un equipo deja de funcionar satisfactoriamente.
- El tiempo transcurrido para fallar o **tiempo de vida** está íntimamente ligado a su confiabilidad.
- Si se toman varios dispositivos iguales y se los ensaya en las mismas condiciones, es intuitivo darse cuenta que no todos fallan al mismo tiempo.
- La aparición de falla es aleatoria → **Variable Aleatoria** (Modelado con Distribución de Probabilidad).
- La relación entre Confiabilidad y Falla es una Función Binomial:

  **R(t) = 1 − F(t)**

- Información que se obtiene de la Confiabilidad:
  1. Probabilidad de falla de un dispositivo antes de un determinado tiempo.
  2. Cantidad de dispositivos que usarán más de un determinado tiempo.
  3. Tiempo de vida esperado para un determinado dispositivo.

---

## Página 9 — Función de Distribución Acumulativa F(t) (definición)

- F(t) es una variable aleatoria → Función de la densidad de probabilidad f(t).
- La Densidad de Probabilidad f(t) me da una imagen de qué sucede en el lapso (t; t+dt), pero para tener una idea más realista, debo conocer qué sucedió en el pasado, es decir desde el inicio hasta el momento actual, para lo cual debo incluir en el análisis todas las muestras que fallaron hasta ese momento:
  1. Debo sumar (integrar) desde t=0 hasta t, la cantidad de equipos que ya han fallado a ese momento.
  2. Por supuesto, para t suficientemente grande, fallará el 100% de las unidades, es decir que tendré la certeza de la falla (Probabilidad=1), lo que significa que esta función tenderá al valor 1.
- La distribución acumulativa de falla F(t) es, entonces, la probabilidad de que falle en un cierto lapso T<t (desde t=0 hasta t), lo que se puede escribir como (siendo P=Probabilidad):

  **F(t) = P(T ≤ t)**

---

## Página 10 — Función de Distribución Acumulativa (fórmula integral)

La expresión de F(t) será entonces:

**F(t) = ∫₀ᵗ f(t) dt**

Por lo que podemos decir que la densidad f(t) también es:

**f(t) = dF(t)/dt**

**Descripción del gráfico:** Curva de F(t) vs. tiempo. Eje vertical f(t)/F(t), eje horizontal "tiempo". La curva parte de 0, crece de forma sigmoide (tipo S) y tiende asintóticamente a una línea horizontal punteada (el valor límite, F(t)→1). Se sombrea el área bajo la curva desde 0 hasta un punto t, representando gráficamente la integral ∫₀ᵗ f(t)dt (el área acumulada = F(t) en ese instante t). Se marca el punto t en el eje horizontal donde termina el área sombreada.

---

## Página 11 — Función Confiabilidad R(t)

- La confiabilidad es la probabilidad de que un sistema sobreviva dado un cierto tiempo t. En vez de considerar las unidades que ya han fallado, consideraríamos las que aún sobreviven, es decir las que no han fallado en el lapso T>t (la probabilidad P(T>t)):

  **R(t) = P(T > t)**

  También puede expresarse como:

  R(t) = P(T > t) = 1 − P(T < t)

  **R(t) = 1 − F(t)**

- Si para un cierto tiempo t son muchas las unidades que ya han fallado (es decir F(t) es grande), serán pocas las que aún sobrevivan (R(t) será pequeño) y viceversa. Para t=0 la probabilidad de encontrar una unidad fallada es nula y hay certeza de que todas están operando, es decir que F(t)=0 y la confiabilidad es máxima (R(t)=1). Para un tiempo t suficientemente grande se dará la situación inversa, todas las unidades habrán fallado, o sea F(t) será máxima (F(t)=1), y la confiabilidad será nula (R(t)=0).

**Descripción del gráfico:** Dos curvas superpuestas sobre los mismos ejes (vertical: valor entre 0 y 1, con línea punteada horizontal en el nivel "1"; horizontal: "tiempo"). La curva F(t) parte de 0 y crece de forma sigmoide hasta acercarse a 1 (curva ascendente). La curva R(t) parte de 1 (en t=0) y decrece de forma sigmoide invertida hasta acercarse a 0 a medida que aumenta t. Ambas curvas son complementarias: se cruzan en un punto intermedio donde F(t)=R(t)=0.5 aproximadamente. Ilustra la relación R(t) = 1 − F(t).

---

## Página 12 — Función de Riesgo

- Otra magnitud importante es la **Función de Riesgo**, simplemente Riesgo o Velocidad Instantánea o Tendencia a la Falla de las unidades.
- En un determinado lapso (t; t+dt) la densidad de probabilidad de falla f(t) puede ser baja. Pero si para ese mismo (t; t+dt) la confiabilidad R(t) también es baja, entonces el riesgo puede ser alto. Una idea del riesgo real lo daría el cociente entre la densidad de probabilidad f(t) dividido el riesgo R(t) para el mismo (t; t+dt):

  **h(t) = f(t) / R(t)**

- Tal como sucede con la función densidad f(t), esta función h(t) de "Riesgo", o "Tendencia a la falla" o "Velocidad de falla" nos describe exclusivamente qué sucede en el lapso (t; t+dt). Nos permite describir el comportamiento del producto en cada instante, a lo largo del tiempo pero, como ocurría con f(t), tampoco considera la historia previa. Para ello veremos más adelante lo que llamaremos la **Función Acumulativa de Riesgo H(t)**.

---

## Página 13 — Función de Riesgo (características)

Características de la Función de Riesgo:

1. Indica la tendencia o inclinación a la falla para la unidad luego de transcurrido un tiempo t.
2. No es una probabilidad, puede ser mayor que uno.
3. Nos da una idea útil del comportamiento de la unidad.
4. En la práctica la función de riesgo de un dispositivo cambia en función del tiempo.

**Descripción de la imagen ("Ejemplos de diferentes velocidades de falla"):** Tres gráficos pequeños apilados, todos con eje vertical h(t) (velocidad de falla / tendencia a la falla) y eje horizontal t:

1. **Velocidad de falla Constante** (curva horizontal plana): La probabilidad de avería es independiente de la edad de la unidad, esto significa que la unidad tiene la misma posibilidad de fallar en cualquier momento durante su tiempo de vida, independientemente de cuán vieja sea la unidad (Ejemplo: parabrisas del automóvil).
2. **Velocidad de falla creciente** (curva que sube de forma exponencial/convexa desde el origen): La unidad es más propensa a fallar a medida que es más vieja, esto se conoce como envejecimiento (Wear out) (Ejemplo: ítems mecánicos).
3. **Velocidad de falla decreciente** (curva que arranca alta y decae asintóticamente hacia el eje t): La unidad es menos propensa a fallar a medida que es más vieja, esto se conoce como mortalidad infantil o Burn in (Ejemplo: automóvil 0 Km, mientras pasa el período de rodaje).

---

## Página 14 — Curva Bañera (Bathtub Curve)

**Descripción del gráfico (icónico, la "curva bañera"):** Eje vertical: h(t) — Velocidad de falla / Tendencia a la falla. Eje horizontal: "Tiempo de vida" (t). La curva tiene forma de "U" o bañera, dividida en tres zonas mediante líneas verticales punteadas:

1. **Velocidad de falla decreciente** (zona izquierda, la curva parte alta y decrece rápidamente): En general debido a la **mortalidad infantil o Burn in**. Corresponde a la distribución de Weibull con β < 1.
2. **Velocidad de falla constante** (zona media, tramo horizontal/plano, la más extensa en el tiempo): Para la mayor parte del tiempo de vida útil. Corresponde al caso **exponencial** (Weibull con β = 1).
3. **Velocidad de falla creciente** (zona derecha, la curva vuelve a subir): En general debido a causas como **desgaste y envejecimiento**. Corresponde a Weibull con β > 1 (más precisamente β > 2 en el detalle de página 22).

Es la curva de referencia central de toda la unidad: resume gráficamente las tres etapas del ciclo de vida de un dispositivo/componente electrónico en términos de su tasa de fallas instantánea h(t).

---

## Página 15 — Función Acumulativa de Riesgo H(t) (definición)

- Como ya vimos, la función Riesgo h(t) nos describe el riesgo exclusivamente en el lapso (t; t+dt). Si deseamos conocer el riesgo considerando la historia previa del producto, desde t=0 hasta el instante actual t, deberemos sumar (integrar) h(t) desde t=0 hasta t. La función así generada se denomina **Función Acumulativa de Riesgo**, y resulta ser el área bajo la curva de la función Riesgo o Velocidad de Falla h(t), o sea que es la integral:

  **H(t) = ∫₀ᵗ h(t) dt**

- Trabajando un poco la expresión de arriba resulta:

  h(t) = f(t)/R(t) = [dF(t)/dt] / R(t) = dH(t)/dt

  R(t) = f(t)/h(t) = [dF(t)/dt] / [dH(t)/dt] = dF(t)/dH(t) = −dR(t)/dH(t)

- De la expresión de arriba se obtiene que es:

  **−dH(t) = dR(t)/R(t)**

---

## Página 16 — Función Acumulativa de Riesgo (resultado e interpretación)

- Integrando la ecuación anterior:

  **H(t) = −ln R(t)  →  R(t) = e^(−H(t))**

- Conclusiones:
  1. Si H(t) es ascendente en el tiempo, es decir que la velocidad es creciente, esto implica que el dispositivo envejece (**wear-out**).
  2. Si H(t) es descendente en el tiempo, la velocidad de falla es decreciente (**burn-in** o mortalidad infantil).
  3. Si H(t) es constante en el tiempo, la velocidad de falla es igual en todo el ciclo de vida del dispositivo.

**Advertencia conceptual sobre el original:** estas tres conclusiones confunden `H(t)` con la tasa instantánea `h(t)`. Por definición, `H(t)=∫₀ᵗh(u)du` es no decreciente si `h(t)≥0`; no puede descender, y sólo sería constante donde el riesgo instantáneo fuese cero. Las formas decreciente/constante/creciente corresponden a `h(t)`, como muestran las páginas 13–14.

---

## Página 17 — Tiempo Medio Entre Fallas (MTBF)

- Es la Esperanza matemática del tiempo de trabajo sin falla, o tiempo de vida promedio. Si tomamos n dispositivos y tᵢ el tiempo que cada uno trabaja sin falla, definimos Tm (o sea el MTBF) como:

  **Tm = (Σᵢ₌₁ⁿ tᵢ) / n**

- Si recordamos lo visto en Estadística, la Esperanza matemática era:

  **MTBF = ∫₀^∞ t · f(t) dt**

- Otra manera de expresar el MTBF es en función de la confiabilidad (no se demostrará), resaltada en amarillo como fórmula clave:

  **MTBF = ∫₀^∞ R(t) dt = ∫₀^∞ [1 − F(t)] dt**

---

## Página 18 — Resumen de las fórmulas generales

Recuadro resumen con todas las fórmulas fundamentales vistas hasta el momento:

- F(t) = ∫₀ᵗ f(t) dt
- R(t) = 1 − F(t)
- f(t) = dF(t)/dt = −dR(t)/dt
- h(t) = f(t)/R(t)
- R(t) = e^(−H(t))
- H(t) = −ln R(t)
- MTBF = ∫₀^∞ t·f(t) dt = ∫₀^∞ R(t) dt

---

## Página 19 — Caso de la Densidad f(t) función de Weibull (fórmula general)

- La función de distribución f(t) de Weibull, en su formato más general, es:

**f(t) = β · α^(−β) · t^(β−1) · e^(−(t/α)^β)**

**Nota de fidelidad:** la fórmula impresa en esta diapositiva muestra el exponente de `e` sin el signo menos, es decir `e^((t/α)^β)`. Eso contradice la fórmula correcta usada en las páginas 2, 20, 21 y 23, y produciría una función que no decae ni puede normalizarse como densidad. Los apuntes conservan arriba la expresión matemáticamente coherente, pero registran esta errata del original.

- α y β son los parámetros fundamentales, siendo el primero el de **escala** (actúa sobre la variable aleatoria t) y el segundo de **forma** de la densidad de probabilidad de falla.

**Descripción de los dos gráficos (f(t) vs. t):**

*Gráfico izquierdo — "Efecto de diferentes parámetros de forma β"* (α=1.0 fijo, β variable): cuatro curvas superpuestas; para β>1 tienen forma de campana asimétrica, mientras β<1 decrece desde el origen:
- α=1.0, β=0.8: densidad muy alta al aproximarse a `t=0` y luego decreciente, sin pico interior.
- α=1.0, β=1.6: pico moderado y ancho, máximo ≈0,85 alrededor de `t≈0,5–0,6`.
- α=1.0, β=2.4: pico más alto y estrecho, máximo ≈1,2–1,3 alrededor de `t≈0,8`.
- α=1.0, β=3.2: es el pico más alto y estrecho del conjunto, ≈1,4–1,5 alrededor de `t≈0,9`; al aumentar β la distribución se concentra alrededor de α.
Eje horizontal t de 0 a 2.5, eje vertical f(t) de 0 a aproximadamente 1.2-1.3.

*Gráfico derecho — "Efecto de diferentes parámetros de escala α"* (β=2.6 fijo, α variable): Dos curvas:
- α=1.0, β=2.6: pico alto y estrecho, máximo ≈1.0 en t≈1, cae rápidamente a 0 hacia t≈2.
- α=5.0, β=2.6: pico bajo y ancho, máximo ≈0.2 en t≈4, extendido hasta t≈9-10.
Eje horizontal t de 0 a 10, eje vertical f(t) de 0 a 1.0. Conclusión visual: aumentar α "estira" la distribución en el tiempo (dispositivos con vida más larga en promedio) y reduce la altura del pico (conserva el área=1 bajo la curva); β controla la forma/asimetría de la campana.

---

## Página 20 — Tiempo de vida Distribución Weibull: casos β<1 y β=1

- **Análisis cuando β < 1:** se conoce como envejecimiento negativo → mortalidad infantil.

  **Descripción del gráfico ("Envejecimiento negativo"):** Eje vertical h(t), eje horizontal t. Recuadro "β < 1". Curva que parte de un valor alto en t=0 y decrece monótonamente de forma asintótica hacia el eje horizontal (forma similar a 1/t), sin mínimo ni inflexión — coincide con la zona de mortalidad infantil de la curva bañera.

- **Análisis cuando β = 1:** caso particular porque la distribución se comporta como una exponencial. La velocidad de falla es constante a pesar del envejecimiento, sistema sin memoria:

  **f(t) = (1/α) · e^(−t/α)**

  **Descripción del gráfico ("Ítem sin memoria"):** Eje vertical h(t), eje horizontal t. Recuadro "β = 1". Se indica λ = 1/α. Curva horizontal completamente plana (constante) en el nivel λ, para todo t — representa que la tasa de falla no depende del tiempo transcurrido (propiedad de "falta de memoria" de la exponencial).

---

## Página 21 — Tiempo de vida Distribución Weibull (fórmulas derivadas)

- La distribución acumulativa de falla es:

  **F(t) = ∫₀^∞ f(t) dt = 1 − e^(−(t/α)^β)**

- La confiabilidad es:

  **R(t) = 1 − F(t) = e^(−(t/α)^β)**

- La función de riesgo:

  h(t) = f(t)/R(t) = [β·α^(−β)·t^(β−1)·e^(−(t/α)^β)] / e^(−(t/α)^β) = **β · α^(−β) · t^(β−1)**

- La función acumulada de riesgo:

  H(t) = ∫₀ᵗ h(t) dt   →   **H(t) = (t/α)^β** (destacado en celeste como resultado clave)

- El tiempo medio entre falla:

  **MTBF = ∫₀^∞ R(t) dt = ∫₀^∞ e^(−(t/α)^β) dt = α · Γ · (1 + 1/β)**

  Donde Γ(x) indica la Función Gama. Su valor se toma de tablas disponibles.

  **Notas de fidelidad matemática:** la diapositiva imprime límite superior `∞` tanto en la integral de `F(t)` como en la de `H(t)`, aunque sus resultados dependen de `t`; los límites coherentes son `∫₀ᵗ` (la línea de `H` ya se normalizó arriba). Además, en la integral del MTBF el exponente aparece como `e^(−(t/β)^β)` (usa β en lugar de α), inconsistente con `R(t)=e^(−(t/α)^β)`. Las formas correctas son `F(t)=∫₀ᵗf(u)du`, `H(t)=∫₀ᵗh(u)du` y `MTBF=∫₀∞e^(−(t/α)^β)dt`.

---

## Página 22 — Tiempo de vida Distribución Weibull: caso 1<β<2 y síntesis con curva bañera

- **Análisis cuando 1 < β < 2:** a medida que pasa el tiempo aumenta la probabilidad de falla, envejecimiento positivo.

  **Descripción del gráfico ("Envejecimiento positivo"):** Eje vertical h(t), eje horizontal t. Recuadro "1 < β < 2". Curva creciente pero cóncava (crece rápido al inicio y luego se va aplanando, tendencia asintótica a pendiente decreciente pero siempre ascendente) — a diferencia de β>2 que crecería de forma convexa/acelerada.

- Curva bañera donde se resume todas las posibilidades.

  **Descripción del gráfico ("Curva bañera para Ítems de Electrónica, Eléctrica y Mecánica"):** Misma forma de "U"/bañera que en página 14 (eje vertical: velocidad de falla/tendencia a la falla h(t); eje horizontal: tiempo de vida t), con las tres zonas etiquetadas y esta vez anotadas con el rango de β correspondiente a cada una:
  - Zona izquierda, decreciente — "Velocidad de falla decreciente", mortalidad infantil o Burn-in: **β < 1**.
  - Zona central, plana — "Velocidad de falla constante", la mayor parte del tiempo de vida (caso exponencial): implícitamente **β = 1**.
  - Zona derecha, creciente — "Velocidad de falla creciente", debido a desgaste y envejecimiento (Weibull): **β > 2**.

  Esta diapositiva conecta explícitamente cada tramo de la curva bañera con el rango del parámetro de forma β de Weibull que lo modela.

---

## Página 23 — Caso de la Densidad f(t) exponencial (definición y F, R)

- Para el caso en que sea **β = 1**, la densidad de probabilidad de falla se denomina de formato exponencial. Si además llamamos **α = 1/λ**, reemplazando en Weibull resulta:

  **f(t) = λ · e^(−λt)**

- La Función Acumulativa de falla resultará ser (desarrollo paso a paso):

  F(t) = P(T<t) = ∫₀ᵗ f(t) dt = ∫₀ᵗ λe^(−λt) dt = λ·[e^(−λt)/(−λ)]₀ᵗ = (λ/−λ)·[e^(−λt) − e⁰] = −1·[e^(−λt) − 1]

  **F(t) = 1 − e^(−λt)**

- Y la Confiabilidad será:

  R(t) = 1 − F(t) = 1 − [1 − e^(−λt)]

  **R(t) = e^(−λt)**

---

## Página 24 — Caso de la Densidad f(t) exponencial (h(t), H(t), MTBF)

- La función de Riesgo o Velocidad Instantánea de Falla será:

  h(t) = f(t)/R(t) = (λe^(−λt)) / e^(−λt)

  **h(t) = λ** (constante — coherente con el tramo plano de la curva bañera)

- La Función Acumulativa de Riesgo será:

  H(t) = ∫₀ᵗ h(t) dt = ∫₀ᵗ λ dt = λt

  **H(t) = λt** (función lineal)

- Y el MTBF será:

  MTBF = ∫₀^∞ R(t) dt = ∫₀^∞ e^(−λt) dt = [e^(−λt)/(−λ)]₀^∞

  **MTBF = 1/λ**

---

## Página 25 — Resumen del caso de Densidad f(t) exponencial

Recuadro resumen con todas las fórmulas del caso exponencial (β=1):

- f(t) = e^(−λt)  *(nota: falta el factor λ multiplicando delante en esta línea del resumen; comparar con página 23 donde sí figura f(t) = λ·e^(−λt) — posible simplificación gráfica/errata menor del resumen, se transcribe tal cual aparece)*
- F(t) = 1 − e^(−λt)
- R(t) = e^(−λt)
- h(t) = λ
- H(t) = λt
- MTBF = 1/λ

---

## Página 26 — Portada Unidad Nº 3

Logo institucional (escudo "EST").

- Título: **Tecnología Electrónica**
- **Unidad Nº 3: Confiabilidad de Sistemas**
- **Instituto:** Facultad de Ingeniería del Ejército

---

## Página 27 — Confiabilidad de Sistemas (introducción)

- Un sistema se constituye mediante el arreglo, agrupación o interconexión de componentes o subsistemas.
- La confiabilidad del sistema dependerá de la confiabilidad de cada elemento y su interconexión.
- Las configuraciones que estudiaremos son las siguientes:
  1. Configuración serie.
  2. Configuración paralelo.
  3. Configuración serie - paralelo.
  4. Configuración paralelo arreglo k de N.
  5. Redundancia.

---

## Página 28 — Configuración Serie (definición)

- Los dispositivos se arreglan lógicamente en una cadena.
- Al fallar uno de los dispositivos de la cadena, deja de funcionar todo el sistema.
- La disfunción de cada elemento es un evento.
- La falla del sistema es un encadenamiento de eventos.

**Descripción del diagrama ("Configuración serie"):** Diagrama de bloques en línea horizontal: flecha de entrada → bloque "1" → flecha → bloque "2" → flecha → tres puntos suspensivos "○ ○ ○" (indicando continuación de la cadena) → flecha → bloque "n" → flecha de salida. Representa n dispositivos conectados lógicamente en serie/cadena.

- La Confiabilidad del sistema está dada por:

  **R_sistema = ∏ᵢ₌₁ⁿ Rᵢ** (productoria de las confiabilidades individuales de i=1 a n)

---

## Página 29 — Configuración Serie (caso exponencial)

- Si la confiabilidad de cada elemento fuera, por ejemplo, de formato exponencial, recordando que en ese caso era R(t) = e^(−λt), resultará que la confiabilidad del sistema será:

  R₁(t) = e^(−λ₁t) ; R₂(t) = e^(−λ₂t) ; R₃(t) = e^(−λ₃t) ; ..... Rᵢ(t) = e^(−λᵢt)

  Rₛ(t) = e^(−(λ₁+λ₂+λ₃+...+λᵢ)t)

  **Rₛ(t) = e^(−(Σᵢ₌₁ⁿ λᵢ)·t)**

- La cadena no puede ser más fuerte que sus eslabones.

**Descripción de la imagen ("Concepto de cadena para la configuración serie"):** Dibujo esquemático de una cadena física (varios eslabones ovalados entrelazados) con flechas en ambos extremos tirando en direcciones opuestas, y una gran "X" roja/tachadura superpuesta sobre uno de los eslabones centrales, simbolizando que basta con que se rompa un solo eslabón (falle un componente) para que toda la cadena/sistema falle — ilustración del principio "la cadena no puede ser más fuerte que su eslabón más débil".

---

## Página 30 — Configuración Serie (mejora del sistema + gráfico)

- La mejora del sistema se logra mejorando la confiabilidad del dispositivo más débil.

**Descripción del gráfico ("Confiabilidad del sistema vs. Confiabilidad del componente"):** Eje horizontal: "Confiabilidad del componente" (0 a 1). Eje vertical: "Confiabilidad del Sistema" (0 a 1). Familia de curvas, una por cada valor de n (n = Número de componentes en serie), etiquetadas n=2, n=3, n=4, n=5, n=6, n=7, n=8. Todas las curvas parten del origen (0,0) y convergen en el punto (1,1). Para un mismo valor de confiabilidad de componente en el eje X, a mayor n (más componentes en serie) la curva queda más por debajo (confiabilidad del sistema menor) — es decir las curvas se ordenan de arriba hacia abajo como n=2 (más alta/cercana a la diagonal), luego n=3, n=4, n=5, n=6, n=7, n=8 (la más baja, más alejada de la diagonal, cóncava hacia abajo/derecha). Conclusión: cuantos más componentes hay en serie, menor es la confiabilidad del sistema para una misma confiabilidad individual de componente — confirma matemáticamente que R_sistema = producto de las Rᵢ, siempre ≤ que la menor de ellas.

---

## Página 31 — Configuración Paralelo (definición)

- Los componentes se arreglan lógicamente en una red en paralelo.
- Al fallar todos los dispositivos el sistema deja de funcionar.

**Descripción del diagrama ("Configuración paralelo"):** Bloques "1", "2", puntos suspensivos verticales (⋮) y bloque "n" dispuestos verticalmente en paralelo entre dos nodos comunes (una entrada común a la izquierda y una salida común a la derecha, unidas por líneas verticales a cada bloque). Representa n dispositivos redundantes: el sistema sigue funcionando mientras al menos uno de ellos funcione.

- La confiabilidad del sistema paralelo es:

  Rₛ = 1 − Fₛ = 1 − F₁ · F₂ · ...... · Fₙ

  **Rₛ = 1 − (1−R₁)·(1−R₂)·.....·(1−Rₙ) = 1 − ∏ᵢ₌₁ⁿ (1−Rᵢ)**

---

## Página 32 — Configuración Paralelo (propiedades + gráfico)

- La confiabilidad del sistema paralelo es mayor que la del componente mayor.
- La mejora del sistema se logra mejorando la confiabilidad del componente mayor.
- A mayor cantidad de componentes, mayor confiabilidad.

**Descripción del gráfico ("Confiabilidad del sistema vs. Confiabilidad del componente"):** Mismos ejes que en página 30 (Confiabilidad del componente en X, Confiabilidad del Sistema en Y, ambos de 0 a 1). Familia de curvas etiquetadas n=1 hasta n=8 (n = Número de componentes). Todas parten de (0,0) y llegan a (1,1). A diferencia del caso serie, aquí a mayor n la curva queda más por ENCIMA de la diagonal (más convexa hacia arriba/izquierda): la curva n=1 es la recta diagonal (o la más baja/cercana a la diagonal), y a medida que aumenta n (n=2, n=3, n=4, n=5, n=6, n=7, n=8) las curvas se despegan cada vez más hacia arriba, acercándose rápidamente a Confiabilidad del Sistema ≈ 1 incluso para valores bajos/medios de confiabilidad de componente. Conclusión: en paralelo, agregar redundancia mejora fuertemente la confiabilidad del sistema por encima de la de cualquier componente individual.

---

## Página 33 — Configuración Serie - Paralelo

- Una combinación posible puede ser (ejemplo mostrado en el diagrama):

**Descripción del diagrama de bloques:** Desde un nodo de entrada común, la red se divide en dos ramas (agrupadas en dos óvalos punteados etiquetados **B** y **C**):
  - **Rama B** (óvalo superior): los bloques "1" y "2" están en **paralelo** entre sí, y esa combinación paralela está en **serie** con el bloque "3".
  - **Rama C** (óvalo inferior): los bloques "4" y "5" están simplemente en **serie** entre sí (no hay paralelismo dentro de C).
  Las ramas B y C están en **paralelo** entre sí (ambas parten del mismo nodo de entrada y confluyen en un nodo común de salida de la sección B∪C). Esa combinación paralela B‖C está finalmente en **serie** con el bloque "6", que conecta a la salida del sistema.

- La confiabilidad del sistema será:

  **Rₛ = [1 − (1−R_B)·(1−R_C)] · R₆**

- Donde:

  R_A = [1 − (1−R₁)·(1−R₂)]

  R_B = R_A · R₃

  R_C = R₄ · R₅

---

## Página 34 — Configuración paralelo arreglo K de N (definición y fórmula)

- En este caso debemos tener en funcionamiento k dispositivos de N; cuando hayan fallado (k+1), el sistema deja de ser operativo.
- Consideremos k=2 y N=4:

**Descripción del diagrama (dos escenarios lado a lado, "Sistema Operativo" vs "Sistema en falla"):** Ambos muestran 4 bloques en paralelo ("Equipo 1", "Equipo 2", "Equipo 3", "Equipo 4") entre un nodo de entrada (círculo) y un nodo de salida (círculo), con flechas desde cada equipo hacia el nodo de salida.
  - **Sistema Operativo** (izquierda): "Equipo 1" está tachado con una X roja (fallado), pero Equipo 2, 3 y 4 siguen funcionando → con 3 de 4 equipos funcionando (≥ k=2) el sistema sigue operativo.
  - **Sistema en falla** (derecha): "Equipo 1", "Equipo 2" y "Equipo 3" están tachados con X roja (fallados), solo "Equipo 4" funciona → con solo 1 de 4 equipos funcionando (< k=2) el sistema ya no es operativo.
  Ilustra que el sistema tolera hasta (N−k)=2 fallas simultáneas y sigue funcionando, pero al fallar (k+1)=3 dispositivos deja de ser operativo.

- La Confiabilidad del sistema es (distribución binomial acumulada):

  **Rₛ(k,N,R) = Σᵢ₌ₖᴺ [C(N,i) · Rⁱ · (1−R)^(N−i)]**

  Donde el coeficiente binomial (combinatorio) es:

  **C(N,i) = N! / [i!·(N−i)!]**

---

## Página 35 — Configuración paralelo arreglo K de N (gráfico de ejemplo)

- Incidencia de la Confiabilidad para un sistema de 6 dispositivos, variando k.

**Descripción del gráfico ("Confiabilidad en función de k, con k fallados para n=6"):** Eje horizontal: k, de 1 a 6. Eje vertical: "Confiabilidad del sistema", de 0.3 a 1.0. Curva descendente (monótona decreciente) con puntos marcados en cada valor entero de k:
  - k=1: confiabilidad ≈ 1.00
  - k=2: confiabilidad ≈ 1.00 (prácticamente igual a k=1, la curva es casi plana entre k=1 y k=2)
  - k=3: confiabilidad ≈ 0.99
  - k=4: confiabilidad ≈ 0.94
  - k=5: confiabilidad ≈ 0.78
  - k=6: confiabilidad ≈ 0.38
  La curva se mantiene casi horizontal (cercana a 1) entre k=1 y k=3, y luego cae de forma cada vez más pronunciada (cóncava hacia abajo, tipo caída acelerada) a medida que k se acerca a N=6. Conclusión: exigir que funcionen más dispositivos de los N totales (k más cercano a N) reduce drásticamente la confiabilidad del sistema, con una caída particularmente brusca en el tramo final (k=5 a k=6).

---

## Página 36 — Redundancia (introducción y arquitecturas)

- El objetivo es aumentar la confiabilidad del sistema replicando los dispositivos.
- La redundancia compensa el aumento de costos por aumento de los dispositivos en el sistema, al minimizar los costos producidos por algún tipo de accidente, por no producir (planta parada), etc.
- Vamos a analizar dos arquitecturas de redundancia de dispositivos:

**Descripción del diagrama (dos topologías lado a lado):**
  - **Redundancia de Alto-Nivel (de falla):** dos ramas en paralelo, cada rama es una cadena en serie de bloques "A" y "B" (rama superior: A—B; rama inferior: A—B). Es decir, se duplica el **subsistema completo** (la serie A-B) y se ponen ambas copias en paralelo.
  - **Redundancia de Bajo-Nivel (de falla):** los bloques "A" (dos copias, en paralelo entre sí) están en serie con los bloques "B" (dos copias, en paralelo entre sí). Es decir, se duplica cada **componente individualmente** (A y B por separado) y luego se conectan en serie las etapas ya redundadas.
  Ambos diagramas usan los mismos 4 bloques (2×A, 2×B) pero con topología de interconexión distinta: alto-nivel = paralelo de series; bajo-nivel = serie de paralelos.

- Las Confiabilidades son:

  **R_alto = 1 − (1−R²)² = 2·R² − R⁴**

  **R_bajo = [1 − (1−R)²]² = [1 − 1 + 2·R − R²]² = 4R² − 4·R³ + R⁴**

  (donde R es la confiabilidad individual de cada bloque A o B, asumida igual para todos)

---

## Página 37 — Redundancia (comparación Alto vs Bajo Nivel)

- Restamos al valor de R_alto el valor de R_bajo:

  R_alto − R_bajo = 2·R² − R⁴ − 4·R² + 4·R³ − R⁴

  R_alto − R_bajo = −2·R² + 4·R³ − 2·R⁴

  R_alto − R_bajo = −2·R² · (1 − 2·R + R²)

  **R_alto − R_bajo = −2·R² · (1−R)² < 0**

- Restamos al valor de R_bajo el valor de R_alto:

  R_bajo − R_alto = 4·R² − 4·R³ + R⁴ − 2·R² + R⁴

  R_bajo − R_alto = 2·R² − 4·R³ + 2·R⁴

  R_bajo − R_alto = 2·R² · (1 − 2·R + R²)

  **R_bajo − R_alto = 2·R² · (1−R)² > 0**

- La estructura más conveniente es la segunda (Redundancia de Bajo-Nivel), dado que se obtiene:

  **R_bajo > R_alto**

Conclusión: para el mismo número de componentes, redundar a nivel de cada componente individual (Bajo-Nivel) da una confiabilidad de sistema mayor que redundar el subsistema completo ya ensamblado (Alto-Nivel).

---

## Página 38 — Bibliografía

- *Fundamentos de la Teoría y del Cálculo de Fiabilidad*
  Autor: B. Sotskov
  Editorial: Editorial Mir - Moscú.

- *Confiabilidad Electrónica y Eléctrica*
  Autor: Ing. A. M. Mariani.
  Editorial: E.S.T. – I.E.S.E.

---

**Fin de la transcripción — 38/38 páginas cubiertas.**

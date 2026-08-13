# U2 — Componentes Pasivos: Circuito Equivalente de Componentes Pasivos

Fuente: "01 - U2 - Componentes pasivos.pdf" — Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio", Tecnología Electrónica (098R). Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata. Año 2026.

---

## Página 1 — Portada

Logo institucional: escudo circular "EJÉRCITO ARGENTINO — FACULTAD DE INGENIERÍA".

Texto:
- FACULTAD DE INGENIERÍA DEL EJÉRCITO
- "Gral. Div. Manuel N. Savio"
- TECNOLOGÍA ELECTRÓNICA (098R)
- Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata

Título de la unidad/presentación:
**CIRCUITO EQUIVALENTE DE COMPONENTES PASIVOS**
(resistores, capacitores y bobinas)

Año: 2026

---

## Página 2 — Circuito equivalente general (concepto introductorio)

Texto:
"Estrictamente hablando, no existen ni resistores, ni capacitores, ni bobinas como componentes reales individuales, lo único que existe es el conjunto de estos tres elementos combinados, respondiendo al siguiente circuito (simplificado),"

**Diagrama de circuito (esquema general):** Dos terminales (izquierdo y derecho). Desde el terminal izquierdo, una rama en serie compuesta por **R** (resistor) seguido de **L** (inductor/bobina), hasta un nodo intermedio. En paralelo con esa rama R-L (entre el terminal de entrada y el nodo intermedio) hay un capacitor **C**. Por encima de la rama R-L, en línea de puntos (indicando que es un elemento parásito/opcional), se dibuja **R_pfe** en paralelo con L, con una flecha que indica: "Pérdidas en el hierro si es una bobina con núcleo ferromagnético". Desde el nodo intermedio hacia el terminal derecho, en serie: **ESR** (resistor) seguido de **Ls** (inductor), hasta el terminal de salida.

Texto explicativo:
"R, L o C son los elementos preponderantes, según se desee tener un componente que sea principalmente resistor, capacitor o bobina, adquiriendo los restantes (a excepción de Rpfe) un valor sustancialmente menor o nulo, dentro de un determinado rango de frecuencia. Fuera de ese rango, modificarán el comportamiento del componente."

**Conclusión:** todo componente pasivo real es, en rigor, un circuito RLC con un elemento dominante (R, L o C) y elementos parásitos (los otros dos, más ESR, ESL/Ls, y opcionalmente Rpfe) que se vuelven relevantes fuera del rango de frecuencia de diseño.

---

## Página 3 — CAPACITOR: circuito equivalente y diagrama fasorial

**Diagrama de circuito equivalente del capacitor:** Mismo topología general que en la página 2, mostrando los valores particularizados para un capacitor: en la rama superior, **R** (resistencia paralela de fugas) en serie con **L=0** (la inductancia de esa rama es nula para el capacitor). En paralelo con esa rama está **C** (capacidad nominal). Por encima, en punteado, **R_pfe=0**. A la salida de ese bloque, en serie: **ESR** y **Ls (ESL)**.

**Diagrama fasorial de impedancia (Im vs Re):**
- Eje horizontal Re, eje vertical Im.
- Vector **jωESL** (azul) apuntando hacia arriba sobre el eje Im positivo (reactancia inductiva de la ESL).
- Vector **ESR** (rojo) apuntando horizontalmente sobre el eje Re positivo (parte resistiva).
- Vector **1/(jωC)** (verde) apuntando hacia abajo sobre el eje Im negativo (reactancia capacitiva).
- El vector resultante **Z** apunta hacia la zona inferior derecha (predominantemente capacitivo a la frecuencia graficada), formando un ángulo **φ** con el eje Re.
- Se marca el ángulo **δ** entre el vector Z y el eje -Im (vector 1/jωC), correspondiente al ángulo de pérdidas del dieléctrico.

**Conclusión del diagrama:** la impedancia total del capacitor real es la suma fasorial de la reactancia capacitiva ideal (dominante, negativa), la ESR (parte real, en fase) y la reactancia inductiva de la ESL (positiva); el ángulo δ representa las pérdidas del dieléctrico respecto del comportamiento capacitivo puro.

Texto:
"Hay 4 componentes que intervienen en el circuito equivalente de un capacitor

1 - La capacidad C, que es la capacidad nominal del capacitor

2 - La inductancia Ls (ESL) "Inductancia Serie Equivalente" que representa la inductancia correspondiente a los terminales del componente (alambre de cobre más fijación al cuerpo del componente), más la inductancia generada por todos los componentes internos del capacitor

3 – La resistencia paralela R, que representa las fugas del capacitor, responsable de su descarga aunque no esté conectado. Siempre es de valor muy alto, en general decenas de Megohms, y usualmente no se incluye en el circuito

4 – ESR, "Resistencia Serie Equivalente", que veremos con más detalle a continuación"

---

## Página 4 — |Z| y ESR vs frecuencia (gráfico genérico)

Título: "|Z| y ESR vs frecuencia"

**Descripción del gráfico:** Ejes log-log. Eje vertical "Impedanz in Ω" desde 10⁻² hasta 10² Ω. Eje horizontal "Frequenz in Hz" desde 10¹ hasta 10⁶ Hz.

Curvas:
- **|Z|** (negro): curva en forma de V. Comienza alta (~10¹ Ω) a baja frecuencia, desciende con pendiente aproximadamente recta (comportamiento capacitivo, -1 en log-log) hasta un mínimo de aproximadamente 0,05 Ω alrededor de los 10³–10⁴ Hz, y luego vuelve a subir (comportamiento inductivo) hasta valores cercanos a 1–2 Ω a 10⁶ Hz.
- **ESR** (naranja): comienza en torno a 0,3 Ω a baja frecuencia, desciende y se aplana en una meseta baja (~0,05 Ω) desde aproximadamente 10³ Hz hasta 10⁶ Hz.
- **X_C** (línea azul punteada, reactancia capacitiva): recta descendente que domina la zona de bajas frecuencias, etiquetada cerca de la intersección con |Z| en torno a 10³ Hz.
- **X_L** (línea verde punteada, reactancia inductiva): recta ascendente que domina la zona de altas frecuencias, etiquetada en torno a 10⁴–10⁵ Hz.
- **ESR** también está etiquetada en la zona plana intermedia (10⁵–10⁶ Hz).

**Conclusión:** el mínimo de |Z| ocurre en el punto de resonancia donde X_C = X_L (donde las reactancias capacitiva e inductiva se cancelan); en ese punto la impedancia total queda determinada casi exclusivamente por la ESR. A la izquierda del mínimo domina el comportamiento capacitivo (X_C), a la derecha domina el comportamiento inductivo (X_L).

---

## Página 5 — |Z| y ESR vs frecuencia — Ejemplo real (capacitor Panasonic)

Título: "|Z| y ESR vs frecuencia – Ejemplo real"

Fotografía: capacitor electrolítico de aluminio SMD cilíndrico pequeño, con marcado "2.2 R2A 01D" visible en su cuerpo.

Texto: "Part Number: EEHZA1H220P - PANASONIC"

Anotación superior de ambos gráficos: "Osc. Level: 0.5 Vrms (at no load)"

**Gráfico izquierdo — "Frequency - |z|, ESR, ESL":**
- Eje vertical izquierdo: "|z| (Ω), ESR (Ω)", escala log de 0,001 a 1000.
- Eje vertical derecho: "ESL (nH)", escala log de 0,001 a 1000.
- Eje horizontal: "Frequency (Hz)", escala log de 100 a 10M.
- Curva **|z|** (negro): recta descendente desde ~90 Ω a 100 Hz hasta un mínimo de ~0,03–0,05 Ω cerca de 1 MHz, luego sube levemente hasta ~0,2 Ω a 10 MHz.
- Curva **ESR** (azul): desciende desde ~1 Ω a 100 Hz, se aplana en ~0,03 Ω entre 10 kHz y 1 MHz, y sube levemente a ~0,04 Ω hacia 10 MHz.
- Curva **ESL** (verde): prácticamente nula/no visible hasta ~700 kHz, luego sube abruptamente a una meseta de ~2–3 nH entre 1 MHz y 10 MHz.

**Gráfico derecho — "Frequency - Cap., tanδ":**
- Eje vertical izquierdo: "C (µF)", escala log de 0,1 a 1000.
- Eje vertical derecho: "tanδ", escala log de 0,01 a 100.
- Eje horizontal: "Frequency (Hz)", escala log de 100 a 10M.
- Curva **Cap.** (negro): plana en ~22 µF desde 100 Hz hasta ~10–100 kHz, luego decae progresivamente hasta menos de 0,1 µF a 10 MHz.
- Curva **tanδ** (azul): comienza en ~0,15–0,2 a 100 Hz, aumenta gradualmente, forma un pico agudo de resonancia que alcanza ~100 alrededor de 700 kHz–1 MHz, y cae bruscamente de nuevo a ~0,1–0,2 hacia 10 MHz.

**Conclusión:** ambos gráficos muestran, para un capacitor electrolítico real, cómo |Z|, ESR y ESL varían con la frecuencia, y cómo la capacidad efectiva y el factor de pérdidas (tanδ) tienen un comportamiento resonante alrededor del MHz, coherente con el circuito equivalente RLC.

---

## Página 6 — ESR "Equivalent Series Resistance" (definición y ejemplo simulado)

Texto:
"Esta resistencia, además de incluir la de todos los elementos conductores del capacitor (terminales, puntos de fijación al cuerpo del capacitor, y los elementos conductores internos), representa fundamentalmente, a la corriente por el dieléctrico; es decir que es una resistencia vinculada a una corriente alterna, no continua; es usual que se la mida a 25°C @ 100kHz, o a la frecuencia de resonancia del capacitor. No es constante, sino que varía, entre otros parámetros, con la frecuencia, como se muestra en el gráfico."

Texto lateral:
"Aquí se ve una típica variación de ESR con la frecuencia, en un capacitor de polyester de 1uF. Este tipo de capacitor se caracteriza por una ESR muy baja. Un típico electrolítico de aluminio puede llegar a tener algunas decenas de ohms.

En el mínimo valor (a unos 5MHz) ocurre la resonancia. A la izquierda de este punto, el valor de la ESR se debe, fundamentalmente, a las pérdidas en el dieléctrico; a la derecha, a las pérdidas en los elementos metálicos, donde el efecto skin, a alta frecuencia, lleva la mayor responsabilidad.

La numeración del eje horizontal es el valor de la potencia de 10"

**Gráfico (simulación teórica de ESR):**
Parámetros indicados: C = 1 µF; DF (dieléctrico) = 0,001; R (metal) = 0,00001 Ω.
- Eje vertical: "ESR (Ohms)", escala lineal desde 0 hasta aproximadamente 0,00020 Ω (marcas en 0,00002; 0,00004; ...; 0,00018; 0,00020).
- Eje horizontal: "Log (Frequency, Hz)", de 2 a 14 (representa la potencia de 10, es decir 10² Hz a 10¹⁴ Hz).
- Curva "**Dielectric Loss**" (cuadrados vacíos): decreciente desde valores altos en la izquierda del gráfico.
- Curva "**Metal Loss**" (círculos vacíos): creciente hacia la derecha del gráfico.
- Curva "**Both**" (línea gris sólida) = ESR total, suma de ambas contribuciones: forma de U, con mínimo (resonancia) alrededor de x=6–7 (10⁶–10⁷ Hz), coincidente con los "5MHz" mencionados en el texto. Está etiquetada como "Total ESR".

**Conclusión:** la ESR total de un capacitor es la combinación de las pérdidas dieléctricas (dominantes a baja frecuencia, decrecientes) y las pérdidas metálicas por efecto skin (dominantes a alta frecuencia, crecientes), con un mínimo en la frecuencia de resonancia.

---

## Página 7 — ESR (continuación): dependencia con voltaje, temperatura, envejecimiento y ripple

Texto (página sin diagramas, solo texto):
"El valor de la ESR también depende del voltaje, de la temperatura de trabajo (baja al aumentar la temperatura), y de la antigüedad del capacitor (aumenta con el tiempo), pudiendo, incluso, generar su destrucción por sobrecalentamiento, ya que es la responsable de la temperatura que adquiere.

Por ejemplo, si está siendo usado como filtro de salida de una fuente, la corriente de ripple circula por la ESR, desarrollando una pérdida de energía de (Iripple)² x ESR. Por este motivo es usual ver conectados varios electrolíticos en paralelo, para reducir la ESR del conjunto, lo que, simultáneamente, disminuye el ripple, ya que lo deriva mejor a tierra."

**Fórmula clave:** Pérdida de energía en la ESR = (I_ripple)² × ESR

---

## Página 8 — ESL "Equivalent Series Inductance"

Texto:
"El valor de la ESL está, fundamentalmente, determinado por la forma constructiva del capacitor. Por ejemplo, muchos se fabrican enrollando las láminas alrededor de su eje, lo que lleva a valores significativos de inductancia, otros tienen sus láminas apiladas, y en consecuencia el valor de la ESL es menor."

**Imágenes (dos fotografías/diagramas lado a lado):**
1. **Izquierda:** fotografía de un capacitor electrolítico desarmado/desenrollado, mostrando las láminas de aluminio y papel enrolladas en espiral alrededor de un eje central, con dos terminales de alambre saliendo de la bobina desenrollada. Ilustra la construcción "enrollada" que genera un lazo (loop) inductivo significativo, explicando por qué este tipo de capacitor tiene ESL más alta.
2. **Derecha:** diagrama esquemático en corte de la construcción interna de un capacitor de láminas apiladas/enrolladas, con etiquetas: "BANDA SIN METALIZAR" (zona sin metalizar en el borde), "LAMINAS DE POLIESTER" (láminas dieléctricas), en colores naranja, azul y gris, mostrando capas alternadas de lámina metálica y dieléctrico. Representa la construcción de tipo apilado/enrollado con menor ESL relativa cuando las láminas están apiladas en lugar de enrolladas.

**Conclusión:** la geometría constructiva (enrollado vs. apilado) determina directamente el valor de ESL: enrollado → mayor ESL; apilado → menor ESL.

---

## Página 9 — Capacitor electrolítico de 1µF, 100V (ensayo del Trabajo Práctico)

Texto: "Capacitor electrolítico de 1uF, 100V ensayado en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- Rama superior: **R = 10M** (10 MΩ) en serie con **L = 0.001pH**.
- Rama paralela: **C = 1uF**.
- En serie a la salida del bloque paralelo: **ESR = 2** (2 Ω) y **LS = 10nH**.

Fotografía: capacitor electrolítico cilíndrico de cuerpo negro, marcado "100V 1µF" con dos terminales de alambre.

**Tabla — "Capacitor Electrolítico 1uF, 100V":**

| Frecuencia (Hz) | Cs (µF) | D | Q | ESR (Ω) | Ángulo (°) | DCR (MΩ) |
|---|---|---|---|---|---|---|
| 100 | 1,012 | 0,016 | ----- | 29,1 | -88,8 | OL |
| 1000 | 0,9737 | 0,055 | ----- | 9,71 | -86,5 | OL |
| 10000 | 0,895 | 0,181 | ----- | 3,40 | -79,0 | OL |
| 100000 | 0,7869 | 1,245 | ----- | 2,84 | -38,3 | OL |

(DCR = OL para las cuatro frecuencias, es decir "Over Load"/fuera de rango de medición del instrumento en DC — resistencia de fuga demasiado alta para medir directamente)

Referencia (nombre de archivo de simulación, no es hipervínculo activo en el documento): "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** al aumentar la frecuencia, la capacidad medida (Cs) disminuye, el factor de disipación D aumenta fuertemente, la ESR disminuye, y el ángulo se aleja de -90° (comportamiento capacitivo puro) acercándose a valores menos negativos, evidenciando la pérdida de comportamiento capacitivo ideal a alta frecuencia.

---

## Página 10 — Capacitor electrolítico de 1µF, 100V — gráfico |Z| / Ángulo θ

Título: "Capacitor electrolítico de 1uF, 100V"

**Descripción del gráfico ("FREQUENCY RESPONSE"):**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, curva |Z|, etiquetado internamente "GAIN (dB)"): de -75,0 a -155 (en pasos de 5).
- Eje vertical derecho (azul, curva Ángulo θ, etiquetado internamente "PHASE"): de -160° a 160° (en pasos de 20).

Curva **|Z|** (roja): comienza en aproximadamente -75 dB a 10 Hz, desciende de forma prácticamente recta (log-log) hasta un mínimo/meseta de aproximadamente -155 dB entre ~1 MHz y ~10 MHz, y luego vuelve a subir hasta aproximadamente -105 dB cerca de 10 GHz.

Curva **Ángulo θ** (azul): se mantiene plana en aproximadamente -137° desde 10 Hz hasta ~1 kHz, luego asciende en forma de S cruzando aproximadamente -135° cerca de 10 kHz, continúa subiendo hasta estabilizarse en una meseta de aproximadamente +85°/+90° entre 10 MHz y 100 MHz, manteniéndose así hasta 10 GHz.

**Nota de confianza baja:** el texto extraído directamente del PDF (capa de texto, no visible como elemento gráfico en la diapositiva renderizada) contiene la anotación "1,1 MHz" asociada a esta página, probablemente indicando la frecuencia de resonancia medida de este capacitor electrolítico. Sin embargo, dicha etiqueta no aparece visualmente en el gráfico renderizado (puede estar oculta detrás de la imagen del gráfico o fuera del área visible). Se documenta este valor como dato de la capa de texto del PDF, pero no pudo confirmarse visualmente su ubicación exacta sobre la curva.

---

## Página 11 — Capacitor de polyester de 1µF, 250V (ensayo del Trabajo Práctico)

Texto: "Capacitor de polyester de 1uF, 250V ensayado en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- Rama superior: **R = 10M** en serie con **L = 0.001pH**.
- Rama paralela: **C = 1uF**.
- En serie a la salida: **ESR = 0.03** (0,03 Ω) y **LS = 1nH**.

Fotografía: capacitor de poliéster rectangular color rojo/marrón (radial), con marcado impreso aproximado "1.0K MEP250" y dos terminales metálicos hacia abajo.

**Tabla — "Capacitor Polyester 1 µF 250V":**

| Frecuencia (Hz) | Cs (µF) | D | Q | ESR (Ω) | Ángulo (°) | DCR (MΩ) |
|---|---|---|---|---|---|---|
| 100 | 0,9889 | 0 | ----- | 0,80 | -90 | OL |
| 1000 | 0,985 | 0,004 | ----- | 0,68 | -89,7 | OL |
| 10000 | 0,9763 | 0,009 | ----- | 0,17 | -89,3 | OL |
| 100000 | 0,9758 | 0,022 | ----- | 0,03 | -88,6 | OL |

Referencia: "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** comparado con el electrolítico (página 9), el capacitor de poliéster mantiene la capacidad casi constante (~0,97–0,99 µF) en todo el rango de frecuencia medido, con D mucho menor y ángulo muy cercano a -90° en todo el rango, confirmando su comportamiento capacitivo casi ideal y su ESR mucho más baja.

---

## Página 12 — Capacitor de polyester de 1µF, 250V — gráfico |Z| / Ángulo θ

Título: "Capacitor de polyester de 1uF, 250V"

**Descripción del gráfico:**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, |Z|): de -75,0 a -195 (pasos de 5).
- Eje vertical derecho (azul, Ángulo θ): de -120° a 120° (pasos de 10).

Curva **|Z|** (roja): desciende de forma recta desde ~-75 dB a 10 Hz hasta un mínimo agudo de aproximadamente -190 dB alrededor de 3–5 MHz, luego sube de forma recta hasta aproximadamente -125 dB cerca de 10 GHz. El mínimo es notablemente más profundo y más agudo (en forma de V pronunciada) que el del capacitor electrolítico de la página 10.

Curva **Ángulo θ** (azul): plana en aproximadamente -180° desde 10 Hz hasta ~100 kHz–1 MHz, luego sube abruptamente en forma de S alrededor de la zona de resonancia (~3–5 MHz), estabilizándose en una meseta de aproximadamente +90° desde ~10–100 MHz hasta 10 GHz.

**Conclusión:** el capacitor de poliéster presenta una resonancia mucho más marcada (Q más alto, menor ESR) que el electrolítico, consistente con los valores de ESR mucho menores observados en la tabla de la página 11.

---

## Página 13 — BOBINA: circuito equivalente

**Diagrama de circuito equivalente de la bobina:**
- Rama superior: **R** en serie con **L**.
- Por encima, en punteado (elemento parásito opcional): **R_pfe**, en paralelo con L, con anotación: "Rpfe=0 si la bobina no es con núcleo ferromagnético".
- Rama paralela: **C** (capacidad parásita entre espiras).
- A la salida, en serie: **ESR=0** y **Ls=0** (ambos nulos, ya que están incorporados dentro de R y L respectivamente).

Texto:
"Hay 4 componentes que intervienen en el circuito equivalente de una bobina o inductor

1 - La inductancia L, que es la inductancia nominal de la bobina

2 – La resistencia del hilo de cobre está representada por R. Variará con la frecuencia, debido al efecto skin, que reduce el diámetro útil efectivo del alambre, aumentando su valor resistivo al aumentar la frecuencia.

3 – El capacitor C, debido a la capacidad parásita entre espiras

4 – Si la bobina es con núcleo ferromagnético, se incorpora Rpfe, que representa a las pérdidas por histéresis y por Foucault en el núcleo magnético

5 - La inductancia Ls (ESL) "Inductancia Serie Equivalente" no se considera, pues está incorporada en L, ya que el valor nominal de la bobina incluye a los terminales. Lo mismo sucede con la ESR, o sea la variación resistiva motivada por la corriente alterna circulante debido al efecto skin, que aparecerá modificando el valor de R. al aumentar la frecuencia de trabajo."

---

## Página 14 — Bobina formato resistencia, de 100µHy (ensayo del Trabajo Práctico)

Texto: "Bobina formato resistencia, de 100uHy, ensayada en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- **RPFE = 5k** (5 kΩ, en paralelo con L).
- Rama superior: **R = 3.2** (3,2 Ω) en serie con **L = 100uH**.
- Rama paralela: **C = 5pF**.
- En serie a la salida: **ESR = 0.001** y **LS = 0.001pH**.

Fotografía: bobina con formato de resistor (cuerpo cilíndrico verde con bandas de colores) y dos terminales axiales, tipo "bobina formato resistencia".

**Tabla — "Bobina formato resistencia, de 100 µHy":**

| Frecuencia (Hz) | Ls (µHy) | D | Q | ESR (Ω) | Ángulo (°) | DCR (Ω) |
|---|---|---|---|---|---|---|
| 100 | 98 | ----- | 0,019 | 3,1 | 1,0 | 3,24 |
| 1.000 | 99,3 | ----- | 0,196 | 3,21 | 10,9 | 3,24 |
| 10.000 | 98,78 | ----- | 1,932 | 3,24 | 62,2 | 3,24 |
| 100.000 | 98,64 | ----- | 18,67 | 3,37 | 86,8 | 3,24 |

Referencia: "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** a medida que aumenta la frecuencia, el factor de calidad Q aumenta considerablemente (de 0,019 a 18,67) y el ángulo se acerca a 90° (comportamiento inductivo puro), mientras que la ESR aumenta levemente por efecto skin.

---

## Página 15 — Bobina formato resistencia, de 100µHy — gráfico |Z| / Ángulo θ

Título: "Bobina formato resistencia, de 100 uHy"

**Descripción del gráfico:**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, |Z|): de -85,0 a -150 (pasos de 5).
- Eje vertical derecho (azul, Ángulo θ): de -120 a 120 (pasos de 20).

Curva **Ángulo θ** (azul): plana en aproximadamente -117,5° desde 10 Hz hasta ~1 kHz, luego sube formando una "meseta con joroba" (bump), alcanzando un máximo local de aproximadamente +85° entre 100 kHz y 1 MHz, se mantiene relativamente estable hasta cerca de 5–10 MHz, luego cae abruptamente hasta estabilizarse en una meseta de aproximadamente -90° entre 100 MHz y 10 GHz.

Curva **|Z|** (roja): plana en aproximadamente -150 dB desde 10 Hz hasta ~1 kHz, sube de forma aproximadamente recta hasta un pico agudo de aproximadamente -85 dB cerca de 5–10 MHz (resonancia paralela entre L y la capacidad parásita C), luego desciende de forma recta hasta aproximadamente -150 dB cerca de 10 GHz.

**Conclusión:** el pico de |Z| representa la resonancia paralela entre la inductancia L y la capacidad parásita entre espiras C; por encima de esa frecuencia el comportamiento deja de ser inductivo y pasa a ser capacitivo (ángulo negativo).

---

## Página 16 — Bobina formato carretel, de 100µHy (ensayo del Trabajo Práctico)

Texto: "Bobina formato carretel, de 100uHy, ensayada en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- **RPFE = 3k** (3 kΩ).
- Rama superior: **R = 0.33** (0,33 Ω) en serie con **L = 100uH**.
- Rama paralela: **C = 10pF**.
- En serie a la salida: **ESR = 0.001** y **LS = 0.001pH**.

Fotografía: bobina de formato "carretel"/bobbin, cuerpo negro cilíndrico con dos terminales de alambre saliendo hacia un costado.

**Tabla — "Bobina formato carretel, de 100 µHy":**

| Frecuencia (Hz) | Ls (µHy) | D | Q | ESR (Ω) | Ángulo (°) | DCR (Ω) |
|---|---|---|---|---|---|---|
| 100 | 102 | ----- | 0,216 | 0,2 | 12,1 | 0,30 |
| 1.000 | 102,8 | ----- | 2,160 | 0,29 | 65,1 | 0,30 |
| 10.000 | 102,14 | ----- | 19,43 | 0,33 | 87,0 | 0,30 |
| 100.000 | 101,6 | ----- | 83,7 | 0,76 | 89,2 | 0,30 |

Referencia: "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** esta bobina tiene una DCR (0,30 Ω) mucho menor que la de formato resistencia (3,24 Ω), y alcanza valores de Q mucho más altos (hasta 83,7) a 100 kHz, indicando menores pérdidas resistivas relativas.

---

## Página 17 — Bobina formato carretel, de 100µHy — gráfico |Z| / Ángulo θ

Título: "Bobina formato carretel, de 100uHy"

**Descripción del gráfico:**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, |Z|): de -90,0 a -170 (pasos de 5).
- Eje vertical derecho (azul, Ángulo θ): de -160 a 160 (pasos de 20).

Curva **Ángulo θ** (azul): plana en aproximadamente -130° desde 10 Hz hasta ~1 kHz, sube formando una meseta con joroba hasta un máximo local de aproximadamente +85° entre ~30 kHz y ~1 MHz, luego cae abruptamente hasta estabilizarse en una meseta de aproximadamente -95° entre ~100 MHz y 10 GHz.

Curva **|Z|** (roja): plana en aproximadamente -170 dB hasta ~1 kHz, sube en forma recta hasta un pico agudo de aproximadamente -90 dB cerca de 5–10 MHz (resonancia paralela L-C parásita), luego desciende de forma recta hasta aproximadamente -100 dB cerca de 10 GHz.

**Conclusión:** comportamiento análogo al de la bobina formato resistencia (página 15), con resonancia paralela en la misma zona de frecuencia (5–10 MHz), reflejando la capacidad parásita entre espiras de este tipo constructivo.

---

## Página 18 — RESISTOR: circuito equivalente

**Diagrama de circuito equivalente del resistor:**
- Por encima, en punteado: **R_pfe=0** (no aplica a un resistor).
- Rama superior: **R** en serie con **L**.
- Rama paralela: **C**.
- A la salida, en serie: **ESR=0** y **Ls** (aquí Ls sí es relevante, a diferencia de la bobina).

Texto:
"Hay 4 componentes que intervienen en el circuito equivalente de una resistencia,

1 - La resistencia R, representa el valor resistivo nominal del componente. Variará con la frecuencia, debido al efecto skin, que reduce el diámetro útil efectivo del elemento conductor, aumentando su valor al aumentar la frecuencia.

2 – La inductancia L, que representa la inductancia interna debido a la técnica de construcción de la resistencia.

3 – El capacitor C, debido a la capacidad parásita entre elementos internos de la resistencia

4 - La inductancia Ls (ESL) "Inductancia Serie Equivalente" representa la inductancia de los terminales y de sus elementos de fijación al cuerpo de la resistencia. Normalmente no se tiene en cuenta a la ESR, ya que su aporte a la variación debido al efecto skin es despreciable frente al correspondiente al mismo efecto, sobre el cuerpo principal de la resistencia."

---

## Página 19 — Forma constructiva del resistor: origen de capacidades e inductancias parásitas

Texto: "La forma constructiva determina la presencia de capacidades e inductancias no deseadas"

**Diagrama izquierdo:** vista longitudinal de un resistor de película, mostrando (de izquierda a derecha) un "Extremo metálico" (casquillo terminal), la "Película resistiva" enrollada helicoidalmente sobre el cuerpo cerámico central, y sobre ella, indicada con líneas punteadas, la "Capacitancia parásita" (entre espiras adyacentes de la película resistiva) y por debajo, la "Inductancia parásita" (debida a la trayectoria helicoidal de la película, que actúa como una bobina).

**Diagrama derecho:** vista en corte transversal de un resistor de composición de carbón, mostrando dos "Extremos metálicos" (terminales, en azul) conectados a una masa central compuesta por "Granos de carbón" (partículas conductoras) embebidos en "Resina aglutinante" (matriz aislante). Se indica el "Acoplamiento capacitivo" entre granos de carbón adyacentes separados por resina, representando la capacidad parásita distribuida dentro del cuerpo del resistor.

**Conclusión:** en los resistores de película, la geometría helicoidal genera inductancia parásita serie y capacidad parásita entre espiras; en los resistores de composición de carbón, la capacidad parásita surge del acoplamiento capacitivo distribuido entre los granos conductores de carbón separados por la resina aislante.

---

## Página 20 — Resistor tipo metalfilm, de 557 ohm, 2W (ensayo del Trabajo Práctico)

Texto: "Resistor tipo metalfilm, de 557 ohm, 2W, ensayada en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- Rama superior: **R = 557** (557 Ω) en serie con **L = 10nH**.
- Rama paralela: **C = 5pF**.
- En serie a la salida: **ESR = 0.001** y **LS = 1nH**.

Fotografía: resistor axial con cuerpo beige/crema y bandas de colores, con una etiqueta adhesiva blanca pegada que dice "METAL FILM 2w".

**Tabla — "FRECUENCIA (Hz) / Rs [OHM] / ANGULO [°]":**

| FRECUENCIA (Hz) | Rs [OHM] | ANGULO [°] |
|---|---|---|
| 100 | 557 | 0 |
| 1000 | 557 | 0 |
| 10.000 | 557,1 | 0 |
| 100.000 | 557,1 | 0 |

Referencia: "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** hasta 100 kHz este resistor metalfilm de 557 Ω se comporta como una resistencia prácticamente pura, sin variación apreciable de Rs ni del ángulo (permanece en 0°).

---

## Página 21 — Resistor tipo metalfilm, de 557 ohm, 2W — gráfico |Z| / Ángulo θ

Título: "Resistor tipo metalfilm, de 557 ohm, 2W"

**Descripción del gráfico:**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, |Z|): de -104 a -152 (pasos de 2).
- Eje vertical derecho (azul, Ángulo θ): de -120 a 120 (pasos de 10).

Curva **|Z|** (roja): plana en aproximadamente -105 dB desde 10 Hz hasta ~10 MHz, luego desciende de forma pronunciada hasta un mínimo agudo (resonancia serie, valor mínimo fuera del rango mostrado, por debajo de -152 dB) alrededor de 2–3 GHz, y vuelve a subir bruscamente hasta aproximadamente -124 dB cerca de 10 GHz.

Curva **Ángulo θ** (azul): plana en aproximadamente -128° (equivalente a comportamiento resistivo puro, cercano a 0° en la escala física real) desde 10 Hz hasta ~1 MHz, desciende suavemente hasta un mínimo de aproximadamente -145° alrededor de 1 GHz, luego sube abruptamente hasta un salto pronunciado llegando a aproximadamente +90° justo antes de 10 GHz.

**Conclusión:** este resistor se comporta como una resistencia prácticamente pura (Z e ángulo constantes) hasta frecuencias muy altas (decenas de MHz), y solo muestra efectos reactivos (resonancia serie L-C parásita) por encima del GHz — coherente con los valores de L y C parásitos muy pequeños (10nH, 5pF) indicados en su circuito equivalente.

---

## Página 22 — Resistor de alambre, de 568 ohm (ensayo del Trabajo Práctico)

Texto: "Resistor de alambre, de 568 ohm, ensayada en el Trabajo Práctico"

**Diagrama de circuito equivalente (valores reales medidos, recuadro azul):**
- Rama superior: **R = 568** (568 Ω) en serie con **L = 60uH**.
- Rama paralela: **C = 88pF**.
- En serie a la salida: **ESR = 0.001** y **LS = 1nH**.

Fotografía: resistor de alambre bobinado tipo cerámico, cuerpo cilíndrico blanco/cerámico con dos abrazaderas metálicas ajustables (tipo "trombón"/deslizantes) para toma de derivación, terminales tipo tornillo en los extremos.

**Tabla — "FRECUENCIA (Hz) / Rs [OHM] / ANGULO [°]":**

| FRECUENCIA (Hz) | Rs [OHM] | ANGULO [°] |
|---|---|---|
| 100 | 567,9 | 0 |
| 1000 | 568 | 0 |
| 10.000 | 568,4 | 0,2 |
| 100.000 | 569,8 | 2,0 |

Referencia: "Circuito equivalente RLC.pdsprj"

**Conclusión de la tabla:** a diferencia del metalfilm (página 20), el resistor de alambre bobinado ya muestra un ángulo distinto de 0° a partir de 10 kHz, evidenciando su inductancia serie mucho mayor (60 µH, propia de la construcción bobinada), que empieza a manifestarse en frecuencias mucho más bajas.

---

## Página 23 — Resistor de alambre, de 568 ohm — gráfico |Z| / Ángulo θ

Título: "Resistor de alambre, de 568 ohm"

**Descripción del gráfico:**
- Eje horizontal: frecuencia, escala log, de 10,0 Hz a 10,0 GHz.
- Eje vertical izquierdo (rojo, |Z|): de -95,0 a -165 (pasos de 5).
- Eje vertical derecho (azul, Ángulo θ): de -140 a 140 (pasos de 20).

Curva **|Z|** (roja): plana en aproximadamente -105 dB desde 10 Hz hasta ~100 kHz, sube hasta un pico local de aproximadamente -96 dB cerca de 3–5 MHz (primera resonancia, serie R-L), desciende luego de forma pronunciada hasta un mínimo agudo de aproximadamente -160 dB alrededor de 300–500 MHz (resonancia paralela con la capacidad parásita de 88pF), y vuelve a subir bruscamente hasta aproximadamente -113 dB cerca de 10 GHz.

Curva **Ángulo θ** (azul): plana en aproximadamente -130° desde 10 Hz hasta ~100 kHz, sube hasta un máximo local de aproximadamente +5° cerca de 3–5 MHz, cae abruptamente hasta una meseta de aproximadamente -90° entre ~10 MHz y ~300 MHz, luego sube en un salto pronunciado hasta estabilizarse en aproximadamente +90° desde ~1 GHz hasta 10 GHz.

**Conclusión:** el resistor de alambre presenta un comportamiento marcadamente más complejo que el metalfilm, con dos fenómenos resonantes claramente diferenciados: uno en el rango de MHz (dominado por la inductancia bobinada de 60 µH) y otro en el rango de cientos de MHz (dominado por la capacidad parásita entre espiras de 88 pF), consistente con su construcción de alambre bobinado.

---

## Página 24 — Ejemplo 1: Resistor de 500 ohm, de película fina (thin film)

Título: "Ejemplo 1"
Subtítulo: "Resistor de 500 ohm, de película fina (thin film)"

**Descripción del gráfico:**
- Eje vertical: "|Z|, Ω", escala log, de 10⁻³ a 10³.
- Eje horizontal: "Frecuencia [Hz]", escala log, de 10⁶ a 10¹².
- Curva única en forma de V muy pronunciada: comienza plana en ~5×10² Ω (zona etiquetada "**resistivo**") desde 10⁶ Hz hasta aproximadamente 10⁸ Hz, luego desciende con pendiente pronunciada (zona etiquetada "**capacitivo**", con flecha señalando el tramo descendente) hasta un mínimo muy agudo cercano a 10⁻³ Ω alrededor de 10¹⁰–10¹¹ Hz, y luego vuelve a ascender (zona etiquetada "**inductivo**", con flecha señalando el tramo ascendente) hasta aproximadamente 10¹ Ω cerca de 10¹² Hz.

**Conclusión:** este gráfico clásico ilustra las tres regiones de comportamiento de un resistor real en función de la frecuencia: resistivo puro a baja/media frecuencia, capacitivo (dominado por la capacidad parásita C) en la zona descendente previa a la resonancia, y inductivo (dominado por la inductancia parásita L, incluida ESL) en la zona ascendente posterior a la resonancia — el mínimo de |Z| marca la frecuencia de resonancia serie del resistor.

---

## Página 25 — Ejemplo 2: Resistores de película metálica (metal film), distintos valores, mismo tamaño de cuerpo

Título: "Ejemplo 2"
Subtítulo: "Resistores de película metálica (metal film) de diferentes valores, todos del mismo tamaño de cuerpo"

**Descripción del gráfico:**
- Eje vertical: "|Z|/Rdc(%)", escala lineal, de 0 a 120.
- Eje horizontal: "Frecuencia [MHz]", escala log, de 1,0 a 1000.
- Seis curvas, cada una correspondiente a un valor nominal de resistencia distinto (mismo tamaño físico de cuerpo en todos los casos), etiquetadas directamente sobre cada curva: **5 Ω**, **100 Ω**, **1 kΩ**, **10 kΩ**, **100 kΩ**, **1 MΩ**.
- Todas las curvas parten de 100% (|Z|=Rdc) a bajas frecuencias.
- La curva de **5 Ω** muestra una pequeña sobreelevación (pico por encima de 100%, hasta ~105-110%) alrededor de 100-300 MHz antes de estabilizarse, evidenciando un efecto inductivo neto a esa frecuencia.
- La curva de **100 Ω** se mantiene prácticamente en 100% en todo el rango mostrado.
- La curva de **1 kΩ** comienza a caer levemente por debajo de 100% recién cerca de 300-1000 MHz.
- La curva de **10 kΩ** cae de forma moderada, llegando a aproximadamente 60% cerca de 1000 MHz.
- La curva de **100 kΩ** cae de forma pronunciada, empezando a decrecer desde ~10 MHz, llegando a aproximadamente 20% cerca de 300-400 MHz.
- La curva de **1 MΩ** es la que cae más temprano y más pronunciadamente, empezando a decrecer desde ~1-2 MHz, llegando prácticamente a 0% alrededor de 100-200 MHz.

**Conclusión:** cuanto mayor es el valor nominal de resistencia (para el mismo tamaño físico de cuerpo), menor es la frecuencia a la cual el componente deja de comportarse como una resistencia pura (la capacidad parásita, fija por la geometría, pesa relativamente más cuanto mayor es R, adelantando la caída de |Z|/Rdc). Los valores muy bajos (5 Ω) pueden mostrar un leve efecto inductivo neto en vez de capacitivo.

---

## Página 26 — Ejemplo 3: Resistores de película delgada (thin film), cuerpo 0402, distintos valores

Título: "Ejemplo 3"
Subtítulo: "Resistores de película delgada (thin film) de diferentes valores, todos del mismo tamaño de cuerpo 0402"

**Descripción del gráfico:**
- Eje vertical: "|Zin|/R", escala lineal, de 0,0 a 1,8.
- Eje horizontal: "Frequency (GHz)", escala log, de 0,1 a ~50.
- Seis curvas correspondientes a distintos valores nominales de R, etiquetadas al final de cada curva: **50 Ω**, **75 Ω**, **100 Ω**, **250 Ω**, **500 Ω**, **1000 Ω**.
- Todas parten de |Zin|/R = 1,0 a baja frecuencia (0,1 GHz).
- Las curvas de **250 Ω, 500 Ω y 1000 Ω** decrecen de forma pronunciada, cayendo hasta valores entre 0,0 y 0,2 hacia el extremo derecho del eje (decenas de GHz) — comportamiento capacitivo dominante.
- La curva de **100 Ω** decrece levemente, quedando en torno a 0,6-0,7 en el extremo derecho.
- La curva de **75 Ω** se mantiene cerca de 1,0 con leve descenso.
- La curva de **50 Ω** sube por encima de 1,0, alcanzando aproximadamente 1,6-1,8 en el extremo derecho del gráfico — comportamiento inductivo dominante.

Parámetros indicados debajo del gráfico: **C = 0,0262 pF**, **L = 0,00189 nH**.

**Conclusión:** en resistores SMD de película delgada de tamaño 0402, el comportamiento en alta frecuencia (GHz) también depende fuertemente del valor nominal: los valores altos (250-1000 Ω) se comportan de forma predominantemente capacitiva a medida que aumenta la frecuencia, mientras que los valores bajos (50 Ω) se comportan de forma predominantemente inductiva, con una capacidad parásita de apenas 0,0262 pF y una inductancia parásita de apenas 0,00189 nH típicas de este formato de cuerpo miniatura.

---

## Página 27 — Comparación entre diferentes tipos de resistores

Título: "Comparación entre diferentes tipos de resistores"

**Descripción del gráfico principal:**
- Eje vertical: "Z/R_DC (%)", escala lineal, de 0 a ~130.
- Eje horizontal: "Frecuencia [Hz]", escala log, de 100k a 10G.
- Doce curvas numeradas (círculos con números 1 a 12), cada una en un color/estilo de línea distinto (azul sólido, azul punteado, azul discontinuo, rojo sólido, rojo discontinuo, magenta, y una zona sombreada con rayado diagonal), representando distintos tipos constructivos de resistores, todas partiendo de 100% a baja frecuencia:
  - Curva **1** (azul sólido): cae más temprano y más pronunciadamente de todas, empezando a decrecer desde ~200-300 kHz, llegando casi a 0% cerca de 100-200 MHz.
  - Curva **2** (azul punteado): cae un poco más tarde que la 1, con pendiente similar, llegando a valores bajos (~10-20%) cerca de 1 GHz.
  - Curva **3** (roja sólida): cae de forma pronunciada empezando cerca de 10-30 MHz, llegando a valores bajos por debajo de 100 MHz.
  - Curva **5** (azul discontinuo): cae empezando un poco después que la 3, con forma similar en forma de "S" descendente, estabilizándose cerca de 0% alrededor de 300-500 MHz.
  - Curva **4** (azul discontinuo, etiquetada más abajo dentro del gráfico cerca de 100-300 MHz): desciende de forma pronunciada y luego se aplana cerca de 0% antes de 1 GHz.
  - Curva **6** (roja sólida): es la que llega a los valores de frecuencia más altos antes de caer a 0%, extendiéndose hasta cerca de 1 GHz.
  - Curva **7** (roja discontinuo): permanece en 100% hasta frecuencias más altas que las anteriores (varios cientos de MHz) antes de empezar a decrecer suavemente.
  - Curva **8** (roja discontinuo): se mantiene en 100% hasta aproximadamente 1 GHz, cae levemente hacia el final del rango mostrado (10 GHz).
  - Curvas **9** (roja, dentro de zona sombreada con rayado diagonal) y **10** (roja sólida): ascienden por encima de 100%, alcanzando hasta ~130% cerca de 1-3 GHz, luego descienden.
  - Curva **11** (magenta): se mantiene cerca de 100%-110% en el rango de frecuencias más altas (1-10 GHz), con leve ascenso.
  - Curva **12** (roja discontinuo): permanece muy cercana a 100% en casi todo el rango mostrado, con leve variación hacia el extremo derecho (10 GHz).
  - La zona sombreada con rayado diagonal alrededor de las curvas 9-10 indica una banda/dispersión de valores posibles para ese diseño de alta frecuencia.

**Leyenda (lista de tipos de resistor, con número de curva, valor nominal y datos constructivos):**

*Composición de carbón (de orificio):*
- 1 – 1MΩ, 1/4W
- 2 - 100kΩ, 1/4W

*Película metálica (SMD):*
- 4 – 100kΩ, cuerpo 0207, C=0,4pF

*Película metálica (cuerpo MELF):*
- 5 – 10kΩ, cuerpo 0204
- 8 – 10Ω, cpo. 0102, C=0,035pF, L=0,8nH — Diseño para alta frecuencia
- 9 – 10Ω, cuerpo 0204

*Hoja metálica (metal foil) (SMD):*
- 6 – 10kΩ, cpo. 1210

*Película gruesa (SMD):*
- 3 – 100kΩ, cuerpo 0603
- 7 – 1kΩ, cpo. 0603, C=0,05pF, L=0,4nH
- 10 – 10Ω, cuerpo 0603
- 12 – 100Ω, cuerpo 0603

*Película fina (SMD):*
- 11 – 100Ω, cpo.0603, C=0,035pF, L=1,2nH

**Conclusión general de la página:** a igualdad de tecnología, el valor nominal de resistencia y el tamaño/formato del cuerpo determinan la frecuencia límite de comportamiento resistivo puro. Los resistores de composición de carbón (curvas 1-2) y de película gruesa de alto valor (curva 3) pierden su comportamiento resistivo a frecuencias relativamente bajas (cientos de kHz a decenas de MHz). Los diseños específicamente pensados para alta frecuencia (curva 8, "Diseño para alta frecuencia", con capacidad e inductancia parásitas mínimas: C=0,035pF, L=0,8nH) y los resistores SMD de bajo valor en cuerpos pequeños (curvas 10, 11, 12) mantienen Z/Rdc cercano al 100% hasta varios GHz, e incluso pueden mostrar leve sobreelevación (comportamiento inductivo) antes de caer.

---

## Notas de confianza de la transcripción

Todas las 27 páginas del documento fueron revisadas visualmente (renderizado a 150dpi en hojas de contacto 2×2, con re-renderizado individual a 300dpi para las páginas con gráficos densos: 5, 10, 12, 15, 17, 21, 23 y 27) y contrastadas contra el texto extraído crudo del PDF.

Único punto de confianza reducida: **Página 10** — el valor "1,1 MHz" presente en la capa de texto extraída del PDF no pudo verificarse visualmente sobre el gráfico renderizado (no aparece como elemento visible en la imagen de la diapositiva), por lo que se documenta como dato textual del PDF sin confirmación gráfica de su posición o significado exacto.

Para el resto de las páginas (incluyendo todos los gráficos de impedancia/ángulo, tablas de valores, diagramas de circuito y fotografías), los valores numéricos de los ejes, los valores de tablas y las etiquetas de componentes se verificaron con claridad suficiente en las imágenes de alta resolución.

# TP de Transformador — Medición de los parámetros de un transformador

Fuente: `02 - U5 - TP de transformador.pdf` (11 páginas). Facultad de Ingeniería del Ejército. Curso 2026.

Trabajo Práctico (TP) — guía de ensayo de laboratorio para determinar experimentalmente los parámetros del circuito equivalente de un transformador real (toroidal), mediante tres ensayos: medición directa de resistencias de bobinado + relación de transformación, ensayo de cortocircuito, y ensayo en vacío.

---

## Página 1 — Portada, datos técnicos del transformador, modelo (inicio)

**Título:** TRABAJO PRÁCTICO DE TRANSFORMADORES
**Subtítulo:** Medición de los parámetros de un transformador
Facultad de Ingeniería del Ejército. Curso 2026.

### Datos técnicos del transformador a ensayar

La unidad a ensayar es el transformador toroidal mostrado en la Figura 1, que tiene las siguientes características técnicas:

- Tensión nominal de primario: **12,8 Vrms**
- Tensión nominal de secundario: **220 Vrms**
- Corriente nominal de secundario: **1,81 Arms**
- Potencia nominal: **400 VA**

**Figura 1 – Transformador analizado.** Fotografía en primer plano de un transformador toroidal (forma de rosca/dona), bobinado visible con cinta/cobre a la vista, tapa metálica circular superior con un perno/tuerca dorado central que sujeta la tapa al núcleo. Sobre el costado del toroide hay una etiqueta adhesiva blanca con el siguiente texto (leído en zoom de alta resolución):

```
SERVELEC S.R.L.  SISTEMAS DE ENERGIA        TORO I-0,40K
TOROIDAL DE 400VA
PRIMARIO: NEGRO:110V - MARRON:0V - CELESTE:110Vca
          ROJO:6,4V - NEGRO:0V - ROJO:6,4Vca
FECHA DE FABR: 09/2013
```

Interpretación de la etiqueta: el transformador tiene dos devanados de 110Vca (identificados por color de cable: negro/marrón/celeste) que se conectan en serie para formar el secundario de 220Vrms nominal, y dos devanados de 6,4Vca (rojo/negro/rojo) que se conectan en serie para formar el primario de 12,8Vrms nominal. En la parte superior de la fotografía, apenas visible, se ve un circuito impreso auxiliar con un relé azul marca "era" y bornes de conexión (no forma parte del transformador en sí, es circuitería auxiliar de la mesa de ensayo).

### Modelo empleado

En la Figura 2 se muestra el esquema eléctrico del modelo empleado en este trabajo (continúa en página 2). Sus componentes son:

- **R1**, resistencia del cobre del bobinado primario.
- **R2**, resistencia del cobre del bobinado secundario.
- **L1**, inductancia debida a la variación de flujo disperso del bobinado primario.
- **L2**, inductancia debida a la variación de flujo disperso del bobinado secundario.
- **Rp**, resistencia que representa las pérdidas en el hierro por histéresis y por corrientes de Foucault (eddy currents en inglés).
- **Lm**, inductancia de magnetización, responsable de establecer el campo en el núcleo magnético.

(pie de página: 1)

---

## Página 2 — Modelo empleado (continuación), Figura 2, Figura 3

Continuación de la lista de componentes del modelo:

- Una **fuente de tensión alterna "e"**, cuyo valor depende de la tensión u₃ y de la relación de transformación n, según se indica en la figura 2.
- Una **fuente de corriente "i"** cuyo valor depende de la corriente secundaria I₂ y de la relación de transformación n, según se indica en la figura 2.

### Figura 2 — Esquema eléctrico del modelo de transformador

Circuito equivalente completo del transformador, descripción topológica (de izquierda a derecha):

- Terminal de entrada **1** (izquierda) con corriente entrante **I1** (flecha hacia la derecha).
- Fuente de tensión **V1** en el extremo izquierdo (rama vertical, representa la tensión aplicada al primario).
- En serie desde el terminal 1: resistor **R1** (resistencia de cobre del primario), seguido de inductor **L1** (dispersión de primario), llegando al nodo interno superior.
- Ese nodo superior se extiende hasta un punto etiquetado **"p"** y luego **"m"**; entre ese riel superior y el riel inferior (retorno de V1) se conecta, en paralelo: el resistor **Rp** (pérdidas en el hierro) y el inductor **Lm** (magnetización). La tensión entre el nodo "m"/"p" y el riel inferior está etiquetada **u3**.
- A la derecha de Rp‖Lm, sobre el mismo par de nodos (u3), se conecta una **fuente de corriente dependiente "i"**, con valor **i = I2/n**, dibujada como círculo con flecha.
- A la derecha de esa fuente de corriente, también sobre el nodo u3, se conecta una **fuente de tensión dependiente "e"** (símbolo de círculo con onda senoidal), con valor **e = u3/n**. Esta fuente "e" alimenta el lado secundario.
- Desde "e" hacia la derecha, en serie: inductor **L2** (dispersión de secundario) y resistor **R2** (resistencia de cobre del secundario), llegando al terminal de salida **2**, con corriente saliente **I2** (flecha) y tensión de salida **V2** medida en el terminal 2.
- Rótulo en la parte superior de la figura: **n = primario / secundario** (relación de transformación, N_primario / N_secundario).

**Texto explicativo (página 2):** La corriente de entrada I1 se divide en tres partes: una que se deriva por Rp, denominada corriente de pérdidas Ip, que es la que genera, junto a R1 y R2, el calentamiento del transformador; otra que se deriva por Lm, denominada corriente de magnetización Im, responsable de generar el campo magnético; y la tercera, producida por el generador de corriente, que simboliza la corriente que toma el secundario para alimentar a la carga.

Para determinar los valores numéricos se harán **tres ensayos**:
1. La **medición directa**, con miliohmímetro, de las resistencias R1 y R2 de los bobinados y el cálculo de la relación de transformación n.
2. El ensayo **"de cortocircuito"**, que permite encontrar el valor de la inductancia total debida al flujo de dispersión.
3. El ensayo **"de vacío"**, con el que se encuentra el valor de Rp y de Lm.

### Figura 3 — Mesa de ensayo

Fotografía de la mesa/banco de laboratorio con el equipo de ensayo montado. Se observan, de izquierda a derecha aproximadamente: un autotransformador variable (Variac) de gran tamaño (caja negra cilíndrica con perilla/dial de ajuste en la parte superior), un multímetro/miliohmímetro digital de color rojo con pinzas conectadas, un transformador toroidal auxiliar (bobinado visible, similar al de la Figura 1) con cables de colores (rojo, negro) conectados a bornes, y a la derecha otro transformador toroidal (la unidad bajo ensayo) también con cables conectados, sobre el cual se apoyan puntas de prueba/pinzas de medición. Todo el conjunto está cableado sobre una mesa de trabajo blanca, representando el armado físico real utilizado para los tres ensayos descritos.

(pie de página: 2)

---

## Página 3 — Resistencia de bobinados y relación de transformación; Ensayo en cortocircuito (introducción)

### Resistencia de bobinados y relación de transformación

Medimos, con un miliohmímetro, la resistencia del bobinado primario y secundario. El resultado obtenido es (a completar por el alumno):

```
R1 = _________ ohm
R2 = _________ ohm
```

La relación de transformación la calculamos conectando un variac 0-250V al secundario del transformador, llevando la tensión a 220Vrms y midiendo, en esa situación, la tensión rms del primario. Con estos datos hacemos:

```
n = Ventrada / Vsalida = Vrms / 220,0Vrms =  ______ (a completar)
```

### Ensayo en cortocircuito

Este ensayo se realiza cortocircuitando la salida del transformador y haciendo circular por ella su corriente nominal. Sabiendo que la misma es de **I2nom = 1,81 Arms** y que la relación de transformación n es la recién calculada, podemos calcular la corriente nominal de entrada como:

```
I1nom = I2nom / n = 1,81Arms / n = _______ Arms
```

Verificamos que, en este transformador, la corriente de primario es de algunas decenas de amperes. Como esa corriente tendrá que ser entregada por un auto-transformador variable (Variac) y el que disponemos, si bien es de 1500W, admite sólo 6Arms, utilizaremos un **transformador auxiliar**, de características de tensiones y corrientes similares al que estamos ensayando, conectando su devanado de 220Vrms a la salida del auto-transformador, y tomando como salida la tensión entregada por el primario (ver figura 4). De esta manera disponemos de un equivalente de auto-transformador con alta corriente de salida, una sensibilidad mucho mejor para ajustar la tensión (ya que para variar de 0 a 12,6Vrms la salida, debo rotar al auto-transformador desde 0 a 220Vrms, es decir prácticamente todo su rango de giro), y además, debido a la presencia del nuevo transformador, obtengo aislamiento galvánico de la línea.

Este ensayo se realiza, como veremos, calculando la potencia reactiva. Para ello necesitaríamos de un wattímetro con capacidad para manejar más de 30 Arms, del cual tampoco disponemos, por lo que lo hemos reemplazado por un voltímetro, un amperímetro y un osciloscopio con punta de corriente, que nos permitirá medir el ángulo de fase entre la tensión y la corriente, y así calcular el factor de potencia y, consecuentemente, la potencia. El cortocircuito del secundario se realiza conectando el amperímetro A2 entre ambos bornes de salida. El esquema final de medición se muestra en la figura 4 (página 4).

(pie de página: 3)

---

## Página 4 — Figura 4 (conexión cortocircuito), Figura 5 (circuito equivalente cortocircuito)

### Figura 4 — Conexión para ensayo en cortocircuito

Diagrama del armado de ensayo, de izquierda a derecha:

- Fuente **220Vrms** (línea de alimentación) entra a un bloque rotulado **"Variac"** que engloba, dentro de un recuadro, un **"Transformador auxiliar de potencia y tensiones iguales a T"**, dibujado como dos bobinados acoplados (símbolo de transformador): **N2 (alta)** conectado del lado de 220Vrms (recibe la salida regulada del variac) y **N1 (baja)** como salida del transformador auxiliar.
- Desde N1(baja) del auxiliar salen dos conexiones: una al **voltímetro V1** y otra hacia un **osciloscopio** (dibujado como recuadro con pantalla).
- La salida de N1(baja)/V1/osciloscopio continúa hacia la derecha, pasando por el **amperímetro A1**, y entra al bobinado **N1 (baja)** del transformador bajo ensayo, rotulado **T**.
- T está dibujado también como dos bobinados acoplados: **N1 (baja)** (primario, recibe la excitación) y **N2 (alta)** (secundario).
- El secundario **N2 (alta)** de T se cierra en cortocircuito a través del **amperímetro A2** (A2 conectado entre ambos bornes de salida del secundario, cerrando el lazo).

En resumen: 220Vrms → Variac → Transformador auxiliar (N2 alta / N1 baja) → V1 + osciloscopio (medición de fase) → A1 (amperímetro primario) → T (N1 baja / N2 alta) → A2 (amperímetro que cortocircuita el secundario).

**Texto (continuación):** La medición se lleva a cabo partiendo desde cero con el Variac y elevando, lentamente, la tensión V1, hasta llegar a la corriente nominal del secundario en el amperímetro A2. Llegado a este punto, registramos los valores indicados por el amperímetro A1 y el voltímetro V1, y medimos en el osciloscopio el desfasaje entre tensión y corriente. Sabiendo que el período de la señal, en este caso 20ms (señal de 50 c/s), corresponde a un ángulo de 360º, el tiempo de corrimiento entre V1 e I1 nos permite calcular el ángulo entre ellas, pudiendo entonces conocer el factor de potencia cos(φ).

El circuito equivalente del transformador con la salida en cortocircuito es el mostrado en la figura 5, donde **n = N1/N2** es la relación de transformación, y donde llamaremos **Z2** a la impedancia formada por R2 en serie con L2.

### Figura 5 — Circuito equivalente para ensayo en cortocircuito

Mismo esquema general que la Figura 2 (terminal 1, V1, R1, L1, nodo p/m, Rp‖Lm, u3, fuente de corriente i = I2/n, fuente de tensión e = u3/n, L2, R2, terminal 2), pero en este caso el terminal de salida 2 está **cortocircuitado** (V2 = 0), condición que se analiza en el texto siguiente. Rótulo superior: n = primario/secundario. Etiquetas internas idénticas a Figura 2: R1, L1, p, m, Rp, Lm, u3, i = I2/n, e = u3/n, L2, R2.

**Texto:** Primero consideremos sólo el secundario. Observando el circuito equivalente, vemos que la corriente I2 vale (desarrollo continúa en página 5).

(pie de página: 4)

---

## Página 5 — Figura 6, Figura 7, análisis del circuito de cortocircuito

Desarrollo matemático (continuación de página 4):

```
I2 = e / Z2 = (u3/n) / Z2 = u3 / (n · Z2)
```

Resulta ser entonces **I2 = u3 / (n · Z2)**. Esta ecuación corresponde al circuito de la figura 6.

### Figura 6 — Circuito secundario en cortocircuito

Circuito simple: fuente de tensión **u3** (círculo, símbolo de fuente senoidal) en paralelo/serie con una impedancia rotulada **nZ2**, con la corriente de salida indicada como **I2 = u3/(nZ2)** (flecha hacia abajo sobre la rama de nZ2). Es el circuito reducido equivalente visto desde el secundario cortocircuitado.

**Texto:** Si ahora analizamos el primario y calculamos el valor de i en la condición de secundario en cortocircuito, verificamos que es:

```
i = (I2/n) = [u3/(n·Z2)] / n = u3 / (n² · Z2)
```

Es decir que en esta condición es **i = u3 / (n² · Z2)**. Si observamos el circuito de la figura 5 vemos que el generador de corriente i está conectado entre la tensión u3 y el retorno. Por otro lado la expresión de i = u3/(n²·Z2) corresponde a la de una impedancia de valor **n² · Z2** conectada a una diferencia de potencial de valor u3, por lo que, para esta condición de cortocircuito, podemos retirar del circuito el generador i y colocar en su lugar, es decir entre extremos de u3, la impedancia de valor n²·Z2, ya que obtendríamos el mismo valor de corriente i. La figura 7 muestra el primario del circuito equivalente con esta modificación. Recordemos que Z2 es la impedancia formada por R2 en serie con L2.

### Figura 7 — Circuito equivalente del primario para ensayo en cortocircuito

Circuito simplificado, sólo lado primario: desde el nodo u3 (con corriente **i = u3/(n²·Z2)** indicada por flecha hacia abajo), hacia la izquierda en serie: **R1** y **L1**, llegando a los nodos internos **p** y **m**. Entre esos nodos y el riel inferior, en paralelo: **Rp** y **Lm**. A la derecha del nodo u3 (reemplazando la fuente de corriente i y toda la red secundaria), aparece la impedancia reflejada **n²·Z2**, mostrada descompuesta en sus dos componentes en serie: **n²·R2** (resistencia de secundario reflejada al primario) y **n²·L2** (inductancia de dispersión de secundario reflejada al primario), ambas dibujadas en la rama vertical derecha etiquetada "u3 = n²Z2".

**Texto:** Al medir verificaremos que el valor de V1 resulta sumamente bajo en relación a los 12,6Vrms nominales (continúa en página 6).

(pie de página: 5)

---

## Página 6 — Figura 8 (circuito simplificado cortocircuito), valores medidos, Figura 10 (osciloscopio)

**Texto (continuación de página 5):** En esta condición, al ser tan baja la tensión de entrada, las corrientes de pérdidas Ip y de magnetización Im se tornan despreciables, por lo que podemos eliminar del circuito equivalente la resistencia de pérdidas Rp y la inductancia de magnetización Lm, quedando el circuito de ensayo, para la condición de cortocircuito, como lo muestra la figura 8.

### Figura 8 — Circuito equivalente del primario para ensayo en cortocircuito (simplificado)

Diagrama del armado físico de ensayo (similar a Figura 4) combinado con el circuito equivalente resultante:

- Izquierda: **220Vrms** → bloque **"Variac"** que contiene el **"Transformador auxiliar de potencia y tensiones iguales a T"** (bobinados N2(alta)/N1(baja)) → voltímetro **V1** → **osciloscopio**.
- A la derecha del bloque Variac: amperímetro **A1**, seguido del circuito equivalente simplificado en serie: **R1**, **L1**, y luego la rama vertical con **n²·R2** y **n²·L2** (dibujadas en serie una debajo de la otra, representando la impedancia reflejada del secundario), cerrando el lazo de vuelta a A1/Variac. Rp y Lm ya no aparecen (fueron eliminados por ser despreciables en esta condición).

Los valores medidos de tensión y corrientes son (a completar por el alumno):

```
V1 = _______ Vrms
A1 = _______ Arms
A2 = 1,81 Arms   (dato fijo, corriente nominal de secundario)
```

Verificaremos, en esta unidad ensayada, que el valor del desfasaje V1:A1 es de **Δt = 200 µs**.

### Figura 10 — Valor del desfasaje V1:A1

Captura de pantalla de un osciloscopio digital **Keysight DSO-X 2002A** (modelo "InfiniiVision", número de serie MY52166924, fecha/hora en pantalla "Thu May 26 20:02:12 2016"). Detalles legibles de la pantalla:

- Configuración de canales: **Canal 1: 200mV/div**, **Canal 2: 10.0V/div**, base de tiempo **5.000µs/div**, offset horizontal "8.400" (µs), modo de disparo **Auto**.
- Se observan dos señales senoidales superpuestas casi en fase: una en **amarillo** (canal 1) y otra en **verde** (canal 2), ambas con ligera diferencia de fase apenas visible (ampliada con un recuadro naranja de zoom sobre el cruce por cero).
- Panel derecho "DVM" (voltímetro digital integrado): lectura **"345 mV AC"**.
- Panel "Canales": DC BW 10.0:1 (canal 1, amarillo) y DC BW 10.0:1 (canal 2, verde).
- Panel **"Cursores"** (resaltado con recuadro naranja), con las lecturas:
  - **ΔX: +200.000000 µs**
  - **1/ΔX: +5.0000 kHz**
  - **ΔY(1): +39.6250 V**
- En la parte inferior de la pantalla, menú de opciones "Menú Cursores" con botones "Modo", "Fuente", "Cursores", "Unidades".

Esta figura ilustra concretamente cómo se mide, con los cursores del osciloscopio, el tiempo de corrimiento Δt = 200µs entre las señales de tensión V1 y corriente I1, valor que se usa en el cálculo del ángulo de fase φ en la página siguiente.

(pie de página: 6)

---

## Página 7 — Cálculo del ángulo de fase, potencia reactiva, L1 + n²·L2

Un **Δt = 200 µs** significa un ángulo de:

```
φ = (Δt · 360º) / Período = (0,2ms · 360º) / 20ms = 3,6º
```

o sea que es:

```
cos(φ) = 0,9980   y   sen(φ) = 0,0628
```

O sea que tensión y corriente están prácticamente en fase, lo que indica que el circuito es prácticamente resistivo. La única manera de que esto suceda es que el conjunto de las inductancias de dispersión tengan valores muy bajos. Para hallar su valor partimos de la potencia reactiva tomada por el circuito en estas condiciones. Como la única causa de esta potencia reactiva, tal como muestra la figura 8, es la presencia de L1 y n²·L2, conociendo la corriente I1 y dicha potencia reactiva podremos obtener el valor de la suma de L1 + n²·L2. En efecto, sabiendo que es:

```
Potencia reactiva = Q1 = I1² · X_L = I1² · 2π · f · (L1 + n²·L2)
```

deberá ser:

```
L1 + n²·L2 = Q1 / (I1² · 2π · f)
```

y como es:

```
Q1 = I1 · V1 · sen(φ)
```

Podremos calcular:

```
L1 + n²·L2 = [I1 · V1 · sen(φ)] / (I1² · 2π · f) = ______ µHy
```

El valor obtenido es muy bajo (algunos µHy). Este resultado es totalmente esperable ya que el transformador en ensayo es del tipo toroidal, y sabemos que en este tipo de transformador el flujo disperso es sumamente bajo.

Como a R1 y a R2 las hemos medido en forma directa con un miliohmímetro, el valor obtenido es muy preciso. Esto nos es útil para verificar la medición recién realizada pues, como nuevamente nos muestra la figura 8, la única causa posible de presencia de potencia activa en ese circuito es debido a la suma de R1 + n²·R2, valor que podemos obtener por cálculo y que es de:

```
R1 + n²·R2 = __________ mΩ
```

Por otra parte sabemos que la potencia activa es:

```
P1 = I1 · V1 · cos(φ) = ____________ W
```

y que:

```
P1 = I1² · (R1 + n²·R2)
```

Por lo tanto resulta (fórmula despejada al inicio de la página 8):

(pie de página: 7)

---

## Página 8 — R1+n²R2 por cálculo, Ensayo en vacío, Figura 11, Figura 12

Continuación de la fórmula despejada en la página anterior:

```
(R1 + n²·R2) = P1 / I1² = ___________ mΩ
```

Si comparamos los mΩ medidos con miliohmímetro con los mΩ calculados mediante la potencia activa, verificamos que ambos valores son razonablemente cercanos.

### Ensayo en vacío

Como la corriente del primario, cuando el transformador está en vacío, es de bajo valor, podremos usar directamente un wattímetro. El circuito empleado es el mostrado en la figura 11.

### Figura 11 — Conexión para ensayo en vacío

Diagrama de armado de ensayo, análogo a la Figura 4 pero para vacío:

- Izquierda: **220Vrms** → bloque **"Variac"** con **"Transformador auxiliar de potencia y tensiones iguales a T"** dentro (bobinados N2(alta) / N1(baja)).
- Salida del auxiliar → **wattímetro** (recuadro rotulado "wattímetro") → bobinado **N1 (baja)** del transformador bajo ensayo **T** (dibujado como bobinados acoplados N1(baja)/N2(alta)).
- El secundario **N2 (alta)** de T queda **abierto (en vacío)**, terminado en el **voltímetro V2** que mide la tensión de salida (sin carga conectada, corriente de salida nula).

**Texto:** En este ensayo se mantiene la salida sin carga (en vacío) y se ajusta el variac hasta obtener los 220Vrms de salida nominal, medidos en el voltímetro V2. Por estar en vacío, la corriente I2 de secundario es nula. En la figura 12 podemos observar el circuito equivalente para esta condición de trabajo.

### Figura 12 — Circuito equivalente para ensayo en vacío

Mismo esquema general que la Figura 2 completo (terminal 1, V1, R1, L1, nodo p/m, Rp‖Lm, u3, fuente de corriente i=I2/n, fuente de tensión e=u3/n, L2, R2, terminal 2, V2), representando la condición de vacío donde I2 = 0 (el secundario está abierto, sin carga).

**Texto:** Vemos que al ser I2 = 0 también resulta i = I2/n = 0, por lo que es lícito retirar del circuito equivalente tanto el circuito secundario como el generador de corriente. Además se espera que el valor de la resistencia Rp y el de la inductancia Lm (continúa en página 9) sean de al menos varias decenas de ohm y de mHy respectivamente.

(pie de página: 8)

---

## Página 9 — Figura 13 (circuito equivalente vacío simplificado), Figura 14 (wattímetro)

**Texto (continuación):** ... (cosa que se verificará al terminar este apartado), lo que nos permite despreciar a la resistencia R1, de tan sólo algunos mΩ, y a la inductancia L1, ya que es de pocos µHy. Estas consideraciones conducen a que, para la condición de secundario en vacío, el circuito equivalente se limite sólo a la resistencia de pérdidas Rp y a la inductancia de magnetización Lm, por lo que el circuito ensayado termina siendo el mostrado en la figura 13.

### Figura 13 — Circuito equivalente del transformador para ensayo en vacío (simplificado)

Diagrama de armado combinado con circuito equivalente:

- Izquierda: **220Vrms** → bloque **"Variac"** que contiene **"Transformador auxiliar de potencia y tensiones iguales a T"** (bobinados N2(alta)/N1(baja)).
- Salida → **wattímetro** → nodos internos **p** y **m** del circuito equivalente simplificado, donde se conectan en paralelo únicamente **Rp** e **Lm** (con las corrientes **Ip** e **Im** indicadas por flechas hacia abajo sobre cada rama respectivamente). R1, L1 y toda la rama secundaria ya no aparecen (fueron eliminadas por despreciables/nulas en esta condición).

**Texto:** Con la tensión de salida ajustada en V2 = 220Vrms, los valores medidos son (a completar por el alumno):

```
V1 = _____ Vrms      P1 = _____ W       S1 = ______ VA
I1 = _____ Arms      Q1 = _____ VAr     φ(V1:I1) = ______º
```

### Figura 14 — Valores medidos en el ensayo en vacío

Fotografía de la mesa de ensayo mostrando: un osciloscopio Keysight (mismo modelo de la Figura 10) con una pantalla en la que se ven señales de forma no senoidal (verde, con "escalones"/distorsión característica de corriente de magnetización con núcleo saturado, típico de ensayo en vacío) y una señal amarilla senoidal más limpia; un multímetro digital rojo marca "UNI-T" modelo "UT216D" (pinza amperométrica) apoyado sobre la mesa; y, señalado con una flecha amarilla y un recuadro con el rótulo **"wattímetro"**, un instrumento con pantalla LCD de fondo celeste que muestra las siguientes lecturas numéricas (zoom de alta resolución, texto claramente legible):

| Magnitud | Valor | | Magnitud | Valor |
|---|---|---|---|---|
| U1 | 12.6V | | P1 | 0.0043 KW |
| U2 | 0.00V | | Q1 | 0.0024 Kvar |
| I1 | 389mA | | S1 | 0.0049 KVA |
| I2 | 0.0mA | | PF1 | 0.875 |
| U1U2 | 360.0° | | P2 | 0.0000 KW |
| I1I2 | 360.0° | | Q2 | 0.0000 Kvar |
| U1I1 | 028.9° | | S2 | 0.0000 KVA |
| U2I2 | 360.0° | | PF2 | 1.000 |

Frecuencia indicada en la parte inferior de la pantalla del instrumento: **F: 49.98Hz**.

Nota de estudio: estos son valores de ejemplo/demostración capturados durante un ensayo real de laboratorio (no necesariamente los valores "oficiales" que debe obtener el alumno, ya que los espacios en blanco del enunciado quedan para completar por cada grupo), pero sirven como referencia de orden de magnitud: U1≈12,6V (tensión de primario en vacío), I1≈389mA (corriente de vacío, coherente con "bajo valor" mencionado en el texto), PF1≈0,875 (factor de potencia en vacío), U1I1≈28,9° (ángulo de fase φ en vacío), U2=I2=0 (secundario efectivamente en vacío, sin carga).

(pie de página: 9)

---

## Página 10 — cos/sen(φ), cálculo de Rp y Lm, resumen de parámetros

Según los valores medidos es:

```
cos(φ) = cos(_____º) = _______
sen(φ) = sen(_____º) = _______
```

Como el único elemento resistivo en el circuito, en las condiciones de vacío y aceptando despreciar R1, es la resistencia de pérdidas Rp, la potencia activa es:

```
P1 = V1² / Rp
```

por lo que será:

```
Rp = V1² / P1 = ________ Ω
```

Análogamente, como el único elemento reactivo en el circuito, en las condiciones de vacío y aceptando despreciar L1, es la inductancia de magnetización Lm, la potencia reactiva es:

```
Q1 = V1² / X_Lm = V1² / (2π · f · Lm)
```

por lo que será:

```
Lm = V1² / (2π · f · Q1) = _________ Hy
```

### Resumen de parámetros del transformador

Finalmente podemos resumir todos los parámetros del transformador como sigue (recuadro con marco negro en el original):

| Parámetro | Valor |
|---|---|
| R1 | ______ Ω |
| R2 | _____ Ω |
| Rp | _____ Ω |
| n | ______ |
| L1 + n²·L2 | _____ µHy |
| Lm | _____ Hy |

(los seis valores quedan en blanco para ser completados por el alumno con los resultados de los tres ensayos)

Además constatamos, como habíamos anticipado, que Rp es muy superior a R1 y que Lm es muy superior a L1, por lo que era lícito despreciar tanto R1 como L1 en el ensayo de vacío. Como verificación adicional podemos calcular I1 medida con el amperímetro A1, como la suma de Ip e Im.

```
Ip = V1 / Rp = _______ Arms
```

(la fórmula de Im continúa en la página 11)

(pie de página: 10)

---

## Página 11 — Im, verificación de I1, Bibliografía

```
Im = V1 / (2π · f · Lm) = _________ Arms
```

Como ambas están a 90º, deberá ser:

```
I1 = √(Ip² + Im²) = _______ Arms
```

Si comparamos este valor con el valor de I1 medida anteriormente vemos que prácticamente coinciden.

### Bibliografía

1. "Máquinas Eléctricas", de Stephen J. Chapman. Editorial Mc Graw Hill.
2. "Circuitos magnéticos y Transformadores", de E. E. Staff. Editorial Reverté S.A.
3. "Máquinas Eléctricas y Transformadores", de Bhag. Guru. Editorial Reverté S.A.
4. "Magnetoelectric Devices, Transducers, Transformers and Machines", de Gordon R. Slemon. Editorial John Wiley & Sons, Inc.

(pie de página: 11)

---

## Notas de transcripción

- Todas las fórmulas están transcritas en notación de texto plano preservando el significado exacto del original (potencias con `²`, símbolos griegos φ, π, Ω, µ tal como aparecen en el PDF).
- Los espacios en blanco marcados como `_______`, `_____`, etc. corresponden a valores que el enunciado deja para ser completados por el alumno durante el ensayo real (no son datos faltantes de la transcripción).
- Las figuras de tipo circuito (2, 5, 6, 7, 8, 12, 13) fueron descriptas topológicamente en detalle (componentes, nodos, conexiones) ya que son centrales para entender el desarrollo matemático de cada ensayo.
- Las figuras de tipo fotografía de banco de laboratorio (1, 3, 10, 14) fueron descriptas incluyendo todo texto legible en pantallas de instrumentos, etiquetas y marcas de equipos.

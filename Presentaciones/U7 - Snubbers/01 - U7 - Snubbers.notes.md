# Circuitos Snubber, Teoría y Diseño — Notas completas

Fuente: "01 - U7 - Snubbers.pdf" (36 páginas). Facultad de Ingeniería del Ejército, Ing. Alejandro Blasco, Tecnología Electrónica, Curso 2020.

---

## Página 1 — Portada e Introducción

**Título:** Circuitos Snubber, Teoría y Diseño
Ing. Alejandro Blasco, TECNOLOGÍA ELECTRÓNICA — Curso 2020

**Introducción**

Las reactancias que forman parte de todo circuito electrónico, ya sea en los propios componentes empleados en el circuito, o distribuidas en cables o pistas del circuito impreso, son resistencias, capacitores o bobinas que, ante cualquier excitación de rápida variación, responden con un transitorio oscilante que perjudica la operación del circuito, reduce su confiabilidad y su eficiencia, y genera emisiones electromagnéticas que perturban al resto del circuito y a otros equipos. Cuanto más rápida es la variación de la excitación, más notorio es el transitorio generado, siendo en los circuitos de switching donde más claramente se manifiesta y donde es más necesario reducir sus efectos. Uno de los procedimientos empleados para tal fin es el uso de pequeñas redes denominadas snubbers.

**1 - Circuitos oscilantes**

El origen del problema es la presencia inevitable de circuitos oscilantes (resonantes). Hay muchos posibles circuitos oscilantes, pero todos pueden reducirse a la combinación de una inductancia, un capacitor y una resistencia, en la configuración habitualmente denominada "tanque" paralelo (Figura 1) o serie.

**Figura 1 — circuito tanque LCR.** Diagrama: tres elementos en paralelo entre dos nodos (arriba y abajo, ambos conectados a un lazo cerrado): inductor L (izquierda), capacitor C (centro), resistencia R (derecha). Es la configuración "tanque" LCR paralelo.

Si excitamos este circuito tanque, en cualquier lugar del mismo, tendremos siempre la misma e idéntica respuesta transitoria: una oscilación armónica amortiguada (Figura 2, ver página 2).

---

## Página 2 — Respuesta del tanque LC y derivación de Zent

**Figura 2 — "RESPUESTA TRANSITORIA"** (gráfico osciloscopio). Eje Y: tensión (0 a 100V aprox., div 10V). Eje X: tiempo, escala en torno a 3.0000000s–3.0002500s (µs de simulación). Forma de onda: salto abrupto ascendente hasta un pico ≈ 95-100V, seguido de oscilación amortiguada decreciente (picos sucesivos menores) hasta estabilizarse en un valor medio ≈ 50 (unidad de división vertical). Es la respuesta al escalón de un tanque LC: oscilación armónica amortiguada clásica.

Para una explicación más clara, se redibuja el circuito colocando la excitación a la izquierda del inductor (Figura 3). Como estímulo se usa un escalón de tensión, tomando como salida los extremos del capacitor.

**Figura 3 — circuito estimulado por una señal escalón.** Topología serie: fuente de tensión escalón Vent (símbolo de escalón dentro del círculo) → inductor L (serie) → nodo de salida, donde en paralelo están el capacitor C y la resistencia R; la tensión de salida Vsal se mide en los extremos del paralelo C//R.

La impedancia de entrada Z_ent está formada por la reactancia X_L en serie con el paralelo X_C // R:

```
X_C // R = [R · (1/sC)] / [R + (1/sC)]
```

resultando:

```
Z_ent = sL + [R · (1/sC)] / [R + (1/sC)]
```

---

## Página 3 — Función transferencia y forma general de segundo orden

La corriente en el circuito:

```
I = Vent / Z_ent      →      Vent = I · Z_ent
```

La tensión de salida:

```
Vsal = I · (X_C // R) = I · [R·(1/sC)] / [R + 1/sC]
```

Combinando estas ecuaciones se obtiene la función transferencia:

```
Vsal/Vent = H(s) = [R·(1/sC)/(R+1/sC)] / [sL + R·(1/sC)/(R+1/sC)]
          = (1/LC) / [ s² + s·(1/RC) + 1/LC ]
```

Esta corresponde a una respuesta de segundo orden, cuya forma general es:

```
H(s) = ω_n² / [ s² + s·(2ξω_n) + ω_n² ]
```

donde se ha hecho:

```
ω_n² = 1/LC          2ξω_n = 1/RC
```

ω_n es la frecuencia natural expresada en radianes, y ξ (xi) es el factor de amortiguamiento. En la Figura 4 se muestra la respuesta al escalón unitario según diferentes valores del amortiguamiento ξ. Cuanto menor su valor, mayor amplitud tiene la oscilación. En el límite, para valor cero, la oscilación es permanente (situación no realista, pues todo circuito real tiene componente resistivo que disipa la energía, cesando la oscilación).

- Para ξ > 1: respuesta **sobre-amortiguada**.
- Para ξ < 1: respuesta **sub-amortiguada**.
- Para ξ = 1: **amortiguamiento crítico** (la respuesta no contiene sobrepico).

La elección de ξ es, precisamente, parte de la tarea de diseño del snubber. Dos picos positivos sucesivos indican la frecuencia natural del sistema, dada por f_n = ω_n / 2π. Es independiente del valor del amortiguamiento ξ.

*(Nota de confianza: en la imagen original el numerador de la fracción de la forma general aparece en tamaño pequeño; se transcribió como ω_n² por consistencia dimensional con H(s) — ver sección de confianza al final.)*

---

## Página 4 — Ecuaciones de diseño: f_n, ξ, R

**Figura 4 — "Respuesta a un escalón unitario con ξ = 0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.5, 2".** Gráfico: eje Y "Respuesta del sistema" (0 a 2), eje X "ω_n·t" (0 a 10). Múltiples curvas coloreadas, una por cada valor de ξ indicado en la leyenda. Las curvas con ξ pequeño (0, 0.2) muestran oscilación de gran amplitud sostenida/poco amortiguada (llega a picos >1.8 y valles <0.2, oscilando repetidamente); a medida que ξ crece la oscilación se atenúa más rápido, hasta ξ=1 (crítico, sin sobrepico, sube monótonamente a 1) y ξ=1.5, 2 (sobre-amortiguadas, suben más lentamente sin sobrepico). Se marca con líneas verticales rojas punteadas el intervalo entre dos picos sucesivos, etiquetado "frecuencia natural f_n".

Dos ecuaciones de interés para el diseño del snubber:

**Frecuencia natural** (de ω_n² = 1/LC y ω_n = 2π·f_n):

```
┌─────────────────────┐
│  f_n = 1 / (2π√(LC)) │
└─────────────────────┘
```

**Factor de amortiguamiento** (de 2ξω_n = 1/RC):

```
ξ = 1/(2ω_n RC) = 1/(2·(1/√(LC))·RC) = √(LC)/(2RC) = √(LC)/(2R√(C²)) = (1/2R)·√(L/C)
```

y despejando R:

```
┌───────────────────┐
│  R = (1/2ξ)·√(L/C) │
└───────────────────┘
```

**Procedimiento de diseño**

En la Figura 5 (página 5) hay un sencillo circuito de switching: un mosfet IRF3710 conecta y desconecta una resistencia a una batería de 24Vcc. El gate se acciona con un tren de pulsos de 12V y frecuencia 500Hz. No hay inductancias en el circuito, ni en el cableado ni de dispersión.

---

## Página 5 — Circuito base sin inductancia (Figuras 5, 6, 7)

En estas condiciones la tensión entre drenaje y sumidero del transistor es la mostrada en la Figura 5.

**Figura 5.** Circuito: R1=10Ω conectado entre B1 (batería 24V) y el drenaje de Q1 (IRF3710); el gate de Q1 recibe una señal cuadrada 12V/500Hz (símbolo de escalón/pulso); sumidero (source) a masa. Junto al circuito, gráfico "TENSIÓN SOBRE EL MOSFET": tren de pulsos cuadrados limpios entre 0 y ~25V, período correspondiente a 500Hz, eje X de 2.0m a 12.0m (ms).

La ausencia de inductancia garantiza una curva de trepada, al apagarse el mosfet, libre de oscilaciones (Figura 6).

**Figura 6 — "ZOOM".** Gráfico con dos trazas: la señal sobre el gate (cae limpiamente desde 12V a 0V) y la tensión drenaje-sumidero (sube limpiamente desde 0 a ~24-25V), ambas sin ningún rizado ni sobrepico — transición limpia tipo escalón. Eje X en torno a 3.000000m a 3.00050m.

Sin embargo, el transistor tiene una capacidad propia entre drenaje y sumidero, que se manifestará al considerar la inductancia distribuida en cables y circuito impreso. En la Figura 7 se muestra el mismo circuito con la inductancia distribuida LD incorporada.

**Figura 7.** Igual al circuito de Figura 5, pero se agrega un inductor LD en serie entre R1 y el drenaje de Q1 (R1 — LD — drenaje Q1).

---

## Página 6 — Efecto de LD: oscilación amortiguada (Figuras 8, 9)

Si se tiene en cuenta la presencia inevitable de dicha inductancia, el resultado es bien diferente: aparece una oscilación amortiguada que se va extinguiendo, hasta quedar la tensión de drenaje en el valor constante de 24V de batería. El sobrepico de dicha oscilación alcanza los **70V**.

**Figura 8.** Dos gráficos lado a lado: izquierda "TENSIÓN SOBRE EL MOSFET" — tren de pulsos con picos de sobretensión visibles en cada flanco (varios pulsos, eje X 2.0m–12.0m); derecha "ZOOM" — detalle de un flanco mostrando el sobrepico agudo llegando a ~70V seguido de oscilación amortiguada decreciente que se estabiliza en 24V (eje X en torno a 3.00000m–3.00050m).

Resumiendo: en el circuito hay una capacidad CD (entre drenaje y sumidero del transistor) y una inductancia de dispersión LD. El diseño del snubber consiste en encontrar el valor de resistencia RS que, conectada entre drenaje y sumidero (Figura 9), determine un factor de amortiguamiento ξ del tanque LD-CD tal que anule o reduzca suficientemente la oscilación. Bastaría aplicar R = (1/2ξ)·√(L/C) deducida en la página 4, con un coeficiente ξ adecuado, por ejemplo ξ=1.

**Figura 9.** Circuito: R1=10Ω — LD (inductor) — drenaje de Q1 (IRF3710, gate 12V/500Hz, sumidero a masa), B1=24V; se agrega RS en paralelo entre el nodo drenaje (después de LD) y masa/sumidero.

El problema es que, en general, no se conocen ni LD ni CD (determinados por diferentes componentes, cableados, pistas del impreso). Sin embargo, se pueden determinar a partir de la propia oscilación que generan: ampliando la curva de oscilación y midiendo el tiempo entre dos picos del mismo sentido (Figura 10, página 7) se determina el período y con ello la frecuencia f_n.

---

## Página 7 — Determinación experimental de f_n0, adición de Cad

**Figura 10 — "la inversa del tiempo entre dos picos nos dará f_n".** Gráfico de oscilación amortiguada: escalón inicial, pico agudo alto (~75), luego oscilación decreciente con picos sucesivos (~35, luego menor), estabilizando en un valor medio. Dos líneas verticales marcan el intervalo entre dos picos sucesivos del mismo sentido, etiquetado "frecuencia natural fn". Eje X en escala de µs/ns cerca de 3.0000m–3.003m.

A esta frecuencia, generada por LD y CD, se la llama f_n0. Si se adiciona capacidad al circuito soldando un capacitor de pequeño valor (p.ej. 1000pF, llamado Cad) bien próximo a las patas D y S del mosfet, la frecuencia de oscilación se modifica, correspondiendo ahora a la generada por LD con CD+Cad. Se llama a esta nueva frecuencia f_n1.

```
f_n0 = 1 / (2π√(LD·CD))
f_n1 = 1 / (2π√(LD·(CD+Cad)))
```

Si se llama x = f_n0/f_n1, y se dividen las dos ecuaciones de arriba, se obtiene:

```
┌─────────────────┐
│ CD = Cad/(x²-1)  │
└─────────────────┘
```

---

## Página 8 — Despeje de LD, R para ξ=1, inicio Ejemplo 1

Despejando LD de la ecuación de f_n0:

```
┌────────────────────────────┐
│ LD = 1 / [(2π·f_n0)² · CD]  │
└────────────────────────────┘
```

Con esto se conocen los valores de inductancia y capacitancia que generaron la oscilación f_n0 original, y se puede calcular la resistencia:

```
R = (1/2ξ)·√(LD/CD)
```

Si se hace ξ=1 (amortiguación característica del tanque):

```
┌───────────────────┐
│ R = (1/2)·√(LD/CD) │
└───────────────────┘
```

**Ejemplo 1:**

Primero se mide la frecuencia f_n0 directamente del gráfico (Figura 11).

**Figura 11.** Gráfico de oscilación amortiguada similar a Figura 10 (pico inicial alto ~75, luego decae), con dos círculos verdes marcando dos picos sucesivos del mismo sentido usados para medir el período.

---

## Página 9 — Ejemplo 1: cálculo de f_n0 y f_n1

La diferencia entre los dos puntos indicados por los círculos es de 86ns (86·10⁻⁹s). La frecuencia es:

```
f_n0 = 1/(86·10⁻⁹ s) = 11.628.000 Hz
```

Si se suelda un capacitor Cad de 1000pF (Figura 12):

**Figura 12.** Circuito igual al de Figura 7 (R1=10Ω, LD, B1=24V, Q1 IRF3710 12V/500Hz) con un capacitor **Cad** agregado en paralelo entre drenaje y sumidero (patas D-S).

La diferencia entre picos resulta de 150ns (Figura 13).

**Figura 13.** Gráfico de oscilación amortiguada de menor amplitud (pico ~40) con dos círculos verdes marcando dos picos usados para medir 150ns de separación.

Y la nueva frecuencia es:

```
f_n1 = 1/(150·10⁻⁹ s) = 6.667.000 Hz
```

Con estos resultados:

```
x = f_n0/f_n1 = 11.628.000 Hz / 6.667.000 Hz = 1,74
```

---

## Página 10 — Ejemplo 1: CD, LD, RS y circuito de ensayo

```
CD = Cad/(x²-1) = (1·10⁻⁹ F)/(1,74²-1) = 0,49·10⁻⁹ F = 490 pF

LD = 1/[(2π·f_n0)²·CD] = 1/[(2π·11,628·10⁶ Hz)²·0,49·10⁻⁹ F] = 0,38·10⁻⁶ Hy = 380 nHy

RS = (1/2)·√(LD/CD) = 0,5·√(0,38·10⁻⁶ Hy / 0,49·10⁻⁹ F) = 14 Ω
```

Se ensaya el circuito de la Figura 14, con RS=14Ω.

**Figura 14. RS=14 ohm.** Circuito: R1=10Ω — LD (inductor) — drenaje Q1 (IRF3710, gate 12V/500Hz), B1=24V; RS en paralelo entre drenaje y masa/sumidero (reemplaza el lugar vacío de la Figura 9).

El resultado se muestra en las Figuras 15 y 16, comparando salida sin RS (izquierda) vs. con RS=14Ω (derecha).

---

## Página 11 — Figuras 15 y 16: efecto de RS, problema del divisor resistivo

**Figura 15 — "salida sin resistencia RS (izquierda) y con resistencia RS (derecha)".** Dos gráficos zoom de la conmutación: izquierda muestra un sobrepico agudo alto (~75-80V) con oscilación amortiguada; derecha muestra un sobrepico mucho menor (~40-45V) que se asienta rápidamente sin oscilación prolongada.

**Figura 16 — "Sin snubber" / "con snubber".** Dos trenes de pulsos: izquierda ("Sin snubber") pulsos cuadrados limpios llegando a **24Vcc** (anotado con flecha); derecha ("con snubber") pulsos cuadrados pero de menor altura, llegando solo a **14Vcc** (anotado con flecha) — evidenciando que la amplitud del pulso cayó.

Lo primero que se observa es una notable mejora del pico de sobretensión. Sin embargo, la altura de pulso pasó de los esperables 24V a solo 14V (reducción de casi 50%). Esto no es aceptable: sobre R1 caen 10V quando dicha caída debería ser cero o despreciable. Ocurre porque, al abrir el transistor, la resistencia R1 de carga queda en serie con la RS del snubber (aunque hay circuitos donde se puede emplear solo RS como snubber, este método reduce la eficiencia pues aumenta la energía perdida en RS).

La solución se obtiene intercalando un capacitor en serie con RS (Figura 17, página 12).

---

## Página 12 — Snubber RC con capacitor serie CS (Figura 17)

**Figura 17. RS=14 ohm, CS=1500pF.** Circuito: R1=10Ω — LD — drenaje Q1 (IRF3710, 12V/500Hz), B1=24V; rama RS en serie con CS conectada entre drenaje y masa (RS arriba, CS abajo, ambos en serie formando la rama que va del drenaje a masa).

Este capacitor debe ser suficientemente grande para funcionar como cortocircuito durante toda la oscilación (no alterando el efecto de RS), pero suficientemente pequeño para no disipar mucho por dicha resistencia, y para descargarse totalmente durante el tiempo en que el transistor permanece cerrado (periodo en el cual RS se conecta a tierra vía el transistor, descargando a CS). Este tiempo debe ser menor al mínimo ancho de pulso de la señal (p.ej. en una aplicación PWM, se debe considerar el menor ciclo de servicio previsto).

No hay un método específico de cálculo. Un valor inicial tentativo: entre 2 y 3 veces el valor de la capacidad distribuida CD (o mayor si el ancho de pulso mínimo lo permite). Se incorpora CS = 3·CD.

---

## Página 13 — Ensayo con CS, potencia disipada en RS

```
CS = 3·CD = 3·490 pF ≈ 1500 pF
```

El ensayo del circuito de la Figura 17, con CS=1500pF, dio el resultado de la Figura 18.

**Figura 18. Salida sin capacitor y con capacitor (derecha).** Dos gráficos zoom: izquierda "RS=14 ohm, sin CS" muestra un sobrepico moderado (~40V) con recuperación gradual; derecha "RS=14 ohm, CS=1500 pF" muestra un sobrepico similar en magnitud (~30V) pero la salida se estabiliza correctamente en el valor de 24V.

El sobrepico se mantuvo prácticamente igual (unos 7V en ambos casos), pero la salida ahora es del valor correcto de 24V.

Resta estimar la potencia disipada en RS. Por ella circula tanto la corriente de carga como la de descarga del capacitor CS, en cada ciclo. La energía almacenada en el capacitor:

```
E = (1/2)·C·V²
```

Donde E es la energía almacenada, C la capacidad, V la tensión de carga (en este caso, la tensión de batería, 24V). Esta energía es, aproximadamente, la que debe disiparse en RS, en cada carga y descarga (2 veces por ciclo de switching).

---

## Página 14 — Potencia en RS, inicio Snubbers tipo RCD

Para obtener la potencia se necesita la energía involucrada durante 1 segundo (número de ciclos de switching en 1s = f_switch). Como el intercambio ocurre 2 veces por ciclo:

```
P = (1/2)·C·V²·2·f_switch = C·V²·f_switch
```

Esta potencia disipada **no depende del valor resistivo de RS**, y parte de ella se disipa en el transistor (está en el circuito de descarga). Para el caso del ejemplo:

```
┌──────────────────────┐
│ P = CS·Vbat²·f_switch  │
└──────────────────────┘
```

Con CS=1500pF, Vbat=24V, f_switch=500Hz:

```
P = 1,5·10⁻⁹ F · (24V)² · 500 Hz = 0,4 mW
```

**2 - Snubbers tipo RCD**

**2.a – Snubber RCD por control de pendiente**

El snubber recién desarrollado se denomina tipo RC (resistencia + capacitor), y logra reducir el sobrepico controlando el amortiguamiento del circuito resonante. Ventaja: sencillez. Desventaja: para circuitos de más de pocos cientos de watt, RS debe manejar demasiada energía (poco eficiente). Ejemplo: con f_switch=150KHz y 300V (valores comunes en fuentes switching), la potencia que debería disipar RS sería de **20W**.

Para energías mayores se usan los snubbers tipo **RCD**, que incorporan un **diodo de recuperación rápida** que transfiere la energía del tanque resonante directamente al capacitor, sin pasar por la resistencia, dejando que ésta se encargue solo de la energía de descarga del capacitor (Figura 19).

**Figura 19 — snubber RCD por control de pendiente.** Circuito: R1=10Ω — LD — drenaje Q1 (IRF3710, 12V/500Hz), B1=24V; en el nodo de drenaje, la resistencia RS y un diodo DS (modelo **MR754**) están conectados en paralelo entre sí (drenaje → nodo intermedio), y desde ese nodo intermedio baja el capacitor CS hasta masa/sumidero. El diodo permite carga rápida de CS ante el pico de tensión; RS provee la descarga de CS durante el semiciclo de conducción.

---

## Página 15 — Diseño del snubber RCD por control de pendiente (dV/dt)

Este tipo de snubber **no funciona controlando el amortiguamiento** (cortocircuitar la resistencia durante la carga equivale a RS≈0, valor inconveniente para amortiguación). De hecho, a veces se obtienen menores reducciones de sobrepico que con los tipo RC, pero la eficiencia energética es mucho mayor.

Este snubber funciona controlando la tasa de crecimiento de la tensión (∂V/∂t) sobre el drenaje del transistor de switching. Al apagarse el mismo, prácticamente toda la corriente generada por la interrupción se deriva al capacitor vía el diodo. Al encender nuevamente el transistor, el capacitor se descarga a través de dicho transistor y de la resistencia (igual que en el snubber RC).

El diseño comienza definiendo el valor deseado de ∂V/∂t y conociendo la corriente pico I_pico al apagar el transistor. ∂V es la excursión máxima del drenaje (en este caso, ∂V = Vbat). Con I = C·(∂V/∂t):

```
┌─────────────────────────┐
│ CS = (I_pico · ∂t) / Vbat │
└─────────────────────────┘
```

Conocido CS, se define RS tal que la constante de descarga σ=RC sea sustancialmente menor al mínimo período previsto para el estado de encendido del mosfet (T_on_mínimo). Eligiendo σ = T_on_mínimo/10:

```
┌───────────────────────────┐
│ RS = T_on_mínimo / (10·CS)  │
└───────────────────────────┘
```

---

## Página 16 — Potencia RCD, inicio Ejemplo 2

La potencia disipada en RS se calcula análogamente al snubber RC, con la salvedad de que ahora la resistencia solo maneja en cada ciclo la corriente de descarga (mitad de la energía del snubber RC). Por lo tanto:

```
┌─────────────────────────────┐
│ P = (1/2)·CS·Vbat²·f_switch   │
└─────────────────────────────┘
```

**Ejemplo 2:**

Continuando con el ejemplo del control del calefactor: ∂V = Vbat = 24Vcc. Si se elige como ∂t el que se tendría si no hubiese inductancia distribuida (tensión sube hasta 24Vcc sin excederse), se puede medir ∂t simulando el circuito sin LD. (continúa en página 17)

---

## Página 17 — Ejemplo 2: medición de ∂t, cálculo de CS y RS

Haciendo esto se mide un tiempo de 40ns (Figura 20).

**Figura 20.** Gráfico: curva de subida (0 a ~25V) en forma de escalón con leve redondeo; dos líneas rojas verticales marcan un intervalo de tiempo, etiquetado "40ns" con flechas. Eje X en torno a 7.00260m–7.00280m.

Como hay 24Vcc sobre una resistencia calefactora de 10Ω, la corriente pico será 2,4A (24Vcc/10Ω). La capacidad CS:

```
CS = (I_pico·∂t)/Vbat = 2,4A × 40ns / 24Vcc = 4nF
```

Para calcular RS: RS = T_on_mínimo/(10·CS), siendo T_on_mínimo el mínimo período previsto para el estado de encendido a la frecuencia de switching. Se usó un PWM de 500Hz en el ejemplo previo para resaltar que los sobrepicos ocurren incluso a bajas frecuencias, pero no es una frecuencia habitual en equipos reales; aquí se emplea un PWM de **100kHz** (común en fuentes switching). A esta frecuencia, un T_on_mínimo de 0,5µs es compatible con el período de 10µs del PWM de 100kHz (Ciclo de Servicio del 5%):

```
RS = T_on_mínimo/(10·CS) = 0,5µs / (10 × 4nF) = 12,5 ohm
```

---

## Página 18 — Circuito de simulación (Figura 21) y resultado (Figura 22)

Si se corre la simulación del circuito de la Figura 21:

**Figura 21** (marcada "2", archivo "snubber - 022"). Circuito: **CALEFACTOR** R1=10Ω — **LD=360nH** — nodo drenaje ("TENSIÓN Vd_s"); B1=24V, **ENTRADA** 12V/100kHz al gate de Q1 (IRF3710); en el nodo drenaje, rama RS=**12,5** en paralelo con diodo D (**MR754**), que baja a un nodo etiquetado "Vcs" donde está CS=**4nF** a masa.

Se obtiene que los más de 80V de sobrepico originales se redujeron a un valor menor a 30V (Figura 22).

**Figura 22 — "En verde, sobrepico sin snubber. En rojo, con snubber RCD con RS=12,5 ohm, CS=4nF".** Gráfico con leyenda: ENTRADA (azul, señal de gate), TENSIÓN Vd_s (rojo, con snubber), Vds_s in_snubber (verde, sin snubber). La traza verde muestra un pico agudo >80V con oscilación amortiguada; la traza roja muestra un pico moderado (~30V) que se asienta suavemente en ~24-25V. Eje X 15.0µs–15.8µs.

---

## Página 19 — Tensión sobre CS durante el ciclo (Figuras 23, 24)

**Figura 23 — "Tensión sobre CS con un PWM de Ciclo de Servicio del 5%".** Gráfico "Tensión sobre el capacitor CS", trazas Vds (rojo) y TENSIÓN Vd_s (azul/Vcs), eje X 35µs–52µs aprox. Anotaciones: "El diodo envía la energía del sobrepico dentro del capacitor CS" (apunta al pico inicial abrupto), "En rojo, tensión sobre el drenaje del mosfet (PWM con Ciclo de Servicio del 5%)", "En azul, descarga de CS durante el período de conducción del mosfet" (apunta a la rampa descendente entre pulsos).

**Figura 24 — "Detalle de la Figura 23. En rojo tiempo de conducción del mosfet (T_on_mínimo = 500ns = Ciclo de Servicio 5%). En azul, descarga del capacitor CS".** Zoom en 39µs–42.8µs: pulso rojo con ancho marcado "500ns (tiempo de conducción del mosfet)"; traza azul con rampa descendente marcada "Descarga del capacitor CS".

A partir de estos dos valores, y en un proceso de prueba y error, se puede probablemente mejorar este resultado.

---

## Página 20 — 2.b Snubber RCD de enclavamiento (clamping)

**2.b – Snubber RCD de enclavamiento**

Hay otro tipo de snubber RCD (Figura 25) que no trabaja ni como control del amortiguamiento ni como control de ∂V/∂t, sino que es solo un circuito de enclavamiento de la tensión, para que no supere un valor máximo.

**Figura 25.** Circuito: **CALEFACTOR** R1=10Ω — **LD=1µH** — nodo drenaje ("TENSIÓN Vds"); B1=24V, **ENTRADA** 12V/100kHz al gate de Q1 (IRF3710); desde el drenaje, diodo **D (MR754)** baja a un nodo "V_CS" donde en paralelo están **CS=1µF** y **RS=3,3k** hacia masa/sumidero.

Los snubbers de enclavamiento funcionan **recortando** los picos de sobretensión, a diferencia de los dos anteriores que operan **suavizando** la oscilación (Figura 26: izquierda oscilación suavizada, derecha snubber por "enclavamiento" con recorte plano).

**Figura 26.** Dos gráficos: izquierda muestra una curva verde/roja con oscilación amortiguada suave típica de snubber RC/RCD por pendiente; derecha muestra una traza que sube abruptamente y queda "recortada"/aplanada en un nivel superior con pequeñas oscilaciones residuales rápidas — comportamiento típico de clamping.

El diodo mantiene cargado al capacitor durante todo el período en que el transistor está apagado. Cuando el transistor se enciende (ánodo del diodo a tierra), el capacitor se descarga a través de RS (esta corriente no pasa por el transistor). La constante σ=RC debe ser suficientemente lenta para que el capacitor no reduzca apreciablemente su tensión, de modo que al iniciar el siguiente ciclo el diodo encuentre al capacitor ya cargado cerca de su valor inicial (~24V de batería menos la caída del diodo).

---

## Página 21 — Balance de energía en el snubber de enclavamiento

Al ponerse el transistor en conducción, las inductancias generan campos magnéticos que almacenan energía:

```
E_L = (1/2)·L·I²
```

Si V_f es la tensión final a la que cae CS en su descarga, justo antes del siguiente pico de sobretensión (Figura 27), la energía almacenada en ese instante en CS:

```
E_f = (1/2)·CS·(V_f)²
```

Al abrir el transistor, la tensión sobre CS se incrementa en ΔV, y la energía total dentro del capacitor:

```
E_total = (1/2)·CS·(V_f + ΔV)²
```

**Figura 27.** Gráfico complejo con etiquetas: "Tensión sobre el transistor, sin snubber" (traza verde, picos agudos ~45-50V con oscilaciones rápidas), "Tensión sobre CS durante la descarga (transistor en conducción)" (traza azul, rampa descendente), "Caída en el diodo" (señala un pequeño escalón cerca de la línea de 24V), línea de referencia "24V", punto "V_f" marcado con círculo rojo en el valle de la rampa azul, e indicador "ΔV" mostrando el salto vertical de tensión al pasar de V_f al valor tras la apertura del transistor.

---

## Página 22 — Ecuación de CS para enclavamiento y ejemplo numérico

Si el capacitor CS tiene espacio de almacenamiento insuficiente, la tensión se eleva por encima de 24V (situación mostrada en la Figura 27), donde CS es insuficiente o RS es demasiado alta y no descarga lo necesario (ΔV demasiado pequeña).

Debería cumplirse:

```
E_L + E_f = E_total
(1/2)·L·I² + (1/2)·CS·V_f² = (1/2)·CS·(V_f + ΔV)²
```

Despejando CS:

```
┌───────────────────────────────┐
│ CS = (L·I²) / [ΔV·(ΔV + 2·V_f)]  │
└───────────────────────────────┘
```

Como siempre con los snubbers, el valor de CS y RS termina siendo resultado de un proceso de prueba y error, guiado por el buen criterio y la experiencia; los cálculos previos solo dan valores tentativos de inicio.

La ecuación permite obtener un valor de inicio si se conocen aproximadamente L, I y V. Ejemplo: si se busca reducir la sobretensión en el primario de un flyback de un conversor DC-DC, el valor dominante es la inductancia del flyback (conocida). Generalmente también se conoce I y V, por lo que con una estimación razonable de ΔV (pequeña, ya que el objetivo es "enclavar" cerca de 24V) se puede calcular un CS tentativo.

**Ejemplo numérico:** LD=1µHy, R1=10Ω, Vbat=24V → I = 24/10 = 2,4A. Si se quiere que la tensión sobre CS no caiga muy por debajo de 24V, se asigna ΔV=0,1V, y suponiendo una caída en el diodo de 0,7V:

```
V_f = Vbat − ΔV − V_diodo = 24V − 0,1V − 0,7V = 23,2V
```

El valor tentativo de inicio de CS:

```
CS = (L·I²) / [ΔV·(ΔV+2·V_f)] = (10⁻⁶·2,4²) / [0,1·(0,1+2·23,2)] = 1,2 µF
```

Otro condicionante: el diodo y RS forman un divisor resistivo de continua con la resistencia de carga R1 (igual que en el snubber RC sin CS, página 11). Esto obliga a que RS sea mucho mayor que R1, para que al cortar el transistor la corriente por la carga sea despreciable.

---

## Página 23 — Método de diseño e inicio del Ejemplo 3

Se puede comenzar el diseño asignando a RS un valor suficientemente alto en relación a R1 (para que su efecto como divisor resistivo sea despreciable). Con un valor aproximado de CS, se determina RS considerando que también determina el tiempo de descarga del capacitor: se elige un valor tal que la constante CS×RS sea al menos ~10 veces mayor que el período de la frecuencia de switching. El valor de CS puede ser mayor sin comprometer mucho los resultados.

**Ejemplo 3:**

Frecuencia de switching típica: 100KHz. R1 (carga) = 10Ω. Se propone que el divisor resistivo R1-RS sea tal que la tensión sobre R1 (que debería ser cero al cortar el transistor) no supere los 25mV → **RS > 1000 ohm**. Con período de switching de 10µs, y constante de tiempo deseada al menos 10× mayor:

```
σ = RS·CS = 10 × 10µs = 100µs
```

Considerando CS≈1,2µF, RS debe ser mayor a:

```
RS ≥ σ/CS = (100·10⁻⁶ s)/(1,2·10⁻⁶ F) = 83 Ω
```

Como el condicionante del divisor resistivo (RS>1000Ω) es más exigente que el de σ (RS≥83Ω), no hay inconvenientes.

Potencia disipada en RS: P_RS = (1/2)·L·I²·frecuencia.

Se realizan varias simulaciones comenzando con valores muy diferentes a los calculados, para apreciar la lógica de funcionamiento.

**Paso 1** — Valores iniciales: CS=27nF, RS=68k. Ciclo de Servicio 50%. Azul = tensión sobre CS (Vcs); Rojo = tensión Vds sobre el transistor. CS no alcanza a almacenar la energía del pico y la descarga es muy lenta (CS×RS muy lento), por lo que el nivel de recorte (trazo azul) es muy alto.

**Figura 28.** Gráfico Vcs (azul, plano elevado ~28) y Vds (rojo, con oscilación aguda circulada en rojo en cada flanco) — eje X 4.8540m–4.8660m.

---

## Página 24 — Pasos 2, 3 y 4 del Ejemplo 3

Vcs consigue ser superior a 24V pues toma el voltaje desde los picos de tensión (que llegan a valores >80V); al finalizar el pico y volver el ánodo del diodo a 24V, es el propio diodo el que no deja bajar a CS a esos 24V — se descarga por RS.

**Paso 2** — Se baja RS de 68k a 33k, por lo que bajó CS×RS y el nivel de recorte descendió, pero continúa sin almacenar suficiente energía de la oscilación.

**Figura 29.** Gráfico similar a Fig.28 con Vcs algo menor (~25-27) y oscilación circulada de Vds algo reducida. Eje X igual rango.

**Paso 3** — Se eleva CS de 27nF a 50nF, manteniendo RS=33k. Hay sobretensión menor por encima del nivel de recorte (de 30V en paso 2 pasó a 28V), pero al subir CS×RS la descarga volvió a ser lenta y el nivel de recorte subió.

**Figura 30.** Gráfico similar, Vcs ligeramente distinto, oscilación de Vds circulada.

**Paso 4** — No se modifica RS; se busca el CS que pueda "acumular" toda la energía de la oscilación. Se sube CS a 220nF. Al elevarse CS×RS volvió a subir el nivel de recorte; el sobrepico por encima de ese nivel casi desapareció, pero la oscilación continúa. (Resultado en Figura 31, página 25).

---

## Página 25 — Pasos 5 y 6 del Ejemplo 3

**Figura 31.** Gráfico resultado del Paso 4 (CS=220nF): oscilación circulada de menor amplitud relativa, Vcs y Vds mostrados con las mismas convenciones.

**Paso 5** — Se eleva más CS, a CS=1µF (valor normalizado más cercano a 1,2µF calculado). Se verifica que aún no es suficiente.

**Figura 32.** Gráfico similar, oscilación aún presente (circulada).

**Paso 6** — Se reduce la resistencia para aumentar la caída de tensión en la descarga, extrayendo energía del capacitor y liberando espacio para que ingrese más energía de la sobretensión (sin tocar CS). Se pasa de RS=33k a RS=15k. Se redujo la oscilación, como era de esperar; bajó el nivel de recorte. Aún no es suficiente.

**Figura 33.** Gráfico con oscilación circulada visiblemente menor que en pasos anteriores.

---

## Página 26 — Pasos 7 y 8, resultado final del Ejemplo 3

**Paso 7** — Se baja aún más RS, de RS=15k a RS=8k2, sin tocar CS. Hay menos oscilación y bajó el nivel de recorte casi al valor correcto, pero aún falta un poco.

**Figura 34.** Gráfico con oscilación mínima circulada cerca del nivel plano de Vds/Vcs.

**Paso 8** — Se baja nuevamente RS sin tocar CS. Queda finalmente **CS=1µF, RS=3k3**.

**Figura 35.** Gráfico mostrando Vds y Vcs prácticamente coincidentes, oscilación residual mínima.

**Detalle de la Figura 35 — Figura 36.** Zoom de la Figura 35: se aprecian las trazas Vds (arriba, con leve rizado descendente) y Vcs (abajo) muy próximas entre sí, confirmando el buen enclavamiento.

---

## Página 27 — Resultado final y problema de Ciclo de Servicio variable

El resultado final, con CS=1µF y RS=3,3k, se muestra en la Figura 37.

**Figura 37.** Gráfico con leyenda: Vds_s in_snubber (verde, "Vds sin snubber" — pico agudo alto ~100+), V_C1/Vcs (azul, plano ~24-25), TENSIÓN Vd_s (rojo, "Vds con snubber" — pico moderado bien recortado). Eje X 9.3030m–9.3100m.

Se diseñó el snubber con f_switch=100kHz y Ciclo de Servicio del 50%. Para Ciclos de Servicio fijos no hay mayores problemas, pero si este varía en un rango amplio, para valores largos (próximos al 100%) el tiempo en que permanece cortado el transistor (tiempo de carga del capacitor) es muy corto, y el tiempo en conducción (tiempo de descarga) es muy largo: se carga poco y se descarga mucho. Puede ser difícil encontrar un par CS/RS que funcione bien para cualquier Ciclo de Servicio.

Ejemplo: con CS=1µF y RS=3k3, si el Ciclo de Servicio pasa del 50% al 95%, el capacitor no recupera la carga cuando corta el transistor y pierde demasiada carga por RS cuando el transistor corta, resultando en una tensión de enclavamiento muy inferior a la deseada. La Figura 38 (ver más abajo y página 26 continuación) muestra que para esos valores la tensión de enclavamiento se estabiliza en prácticamente **6V a los 14 ms**.

**Figura 38 (vista general, parte inferior de la página).** Gráfico de decaimiento exponencial (relleno rojo) desde un valor inicial hasta estabilizarse cerca de un nivel bajo, sobre un eje de tiempo 0 a 14ms — muestra la caída progresiva de la tensión de enclavamiento ciclo a ciclo hasta estabilizarse.

---

## Página 28 — Figura 38 detalle, inicio Snubbers con diodo zener

**Figura 38 (detalle, con recuadro "Detalle").** Vista de varios pulsos individuales (picos verticales rojos) sobre una línea de base que se estabiliza; anotación con círculo/flecha azul: **"Enclavamiento en 6V"**, señalando la línea de base estabilizada. Eje X en torno a 13.988m–14.010m.

**3 - Snubbers de enclavamiento con diodos zener**

**3.1 - Snubbers de enclavamiento con diodos zener, sin capacitor**

Como enclavamiento también puede utilizarse un diodo zener que soporte la energía del pico de sobretensión, o colocando más de uno en paralelo si la energía es demasiado alta (en cuyo caso se debe incorporar una resistencia en serie con cada uno, o mejor aún, un diodo).

**Figura 39** (marcada "4", archivo "snubber - 044"). Circuito: **CALEFACTOR** R1=10Ω — **L=1µH** — nodo drenaje ("TENSIÓN Vd_s"); B1=24V, **ENTRADA** 12V/100kHz al gate de Q1 (IRF3710); desde el drenaje, diodo zener **D (MZP4749A - 24Vz)** hacia masa/sumidero.

Si se corre la simulación del circuito de la Figura 39, con Ciclo de Servicio del 50%, un diodo zener de 24V y L=1µHy, el resultado (Figura 40) muestra que el pico se reduce a un valor de **34,2V**.

---

## Página 29 — Zener sin capacitor: resultados a diferentes Ciclos de Servicio

**Figura 40.** Gráfico con leyenda: Vds_s in_snubber (verde), TENSIÓN Vd_s (rojo). Pico inicial alto (~100V, sin snubber) vs. traza roja con snubber zener limitada a ~34V con pequeña oscilación decreciente tras el clamp.

**Figura 41 — "Detalle".** Zoom del pico recortado, mostrando el nivel de clamp de forma más clara.

Si se pasa el Ciclo de Servicio al 97%, se verifica que la tensión no cayó y el pico continúa siendo de 34,2V, igual que al 50%.

**Figura 42.** Gráfico con pulsos más angostos (Ciclo de Servicio 97% → pulso "on" es la porción larga, "off" corta), pico aún en 34,2V.

---

## Página 30 — Detalle Figura 42 y verificación a 3% de Ciclo de Servicio

**Figura 43 — "Detalle de la Figura 42, con Ciclo de Servicio de 97% y pico de 34,2V".** Zoom de un pulso individual (23.42985m–23.43010m) mostrando la subida a ~34V, breve meseta, y bajada.

Lo mismo ocurre para un Ciclo de Servicio del 3%: el pico continúa siendo de 34,2V y la salida en 24V (Figura 44).

**Figura 44.** Gráfico con pulsos muy angostos (Ciclo de Servicio 3%, "on" breve), picos de 34,2V en cada flanco, eje X 23.450m–23.460m.

**3.2 - Snubbers de enclavamiento con diodos zener y capacitor**

La aplicación directa del diodo zener resuelve la sobretensión pero puede dejar un pequeño pico. Si debe eliminarse, se puede colocar un capacitor en paralelo y un diodo de recuperación rápida en serie (Figura 45, página 31).

---

## Página 31 — Snubber zener + capacitor (Figuras 45, 46, 47)

**Figura 45** (marcada "5", archivo "snubber - 055"). Circuito: **CALEFACTOR** R1=10Ω — **L=1µH** — nodo drenaje ("TENSIÓN Vd_s"); B1=24V, **ENTRADA** 12V/100kHz al gate de Q1 (IRF3710); desde el drenaje, diodo **D1 (MR754)** en serie hacia un nodo "V_C1" donde en paralelo están el capacitor **C=220nF** y el diodo zener **D2 (MZP4749A - 24Vz)**, hacia masa/sumidero.

Mediante prueba y error, con Ciclo de Servicio 50%, se probó primero con un capacitor de 10nF. El pico se hizo menos agudo, bajando de 34,2V a 28,3V (Figura 46).

**Figura 46.** Dos gráficos: "Sin capacitor" (pico agudo ~34V con oscilación) vs. "Con capacitor de 10nF" (pico algo más suave, ~28V).

Luego se ensayaron otros valores, hasta llegar al resultado de la Figura 47, con **C=220nF**, siempre con Ciclo de Servicio 50%.

**Figura 47 — "Con capacitor de 220nF".** Gráfico mostrando una transición mucho más suave, sin pico agudo apreciable, estabilizándose cerca de 24-25V.

---

## Página 32 — Figura 48 (verificación 3/50/97%) y Conclusión (parte 1)

Se verifica que el enclavamiento sea correcto en los valores extremos de Ciclo de Servicio, comparando 3%, 50% y 97%, siempre con los 220nF en paralelo al zener.

**Figura 48.** Tres gráficos apilados, cada uno mostrando una transición limpia clampeada a ~24-27V sin sobrepico apreciable:
- "Ciclo de Servicio de 3%" (pulso "on" angosto)
- "Ciclo de Servicio de 50%" (pulso "on" medio)
- "Ciclo de Servicio de 97%" (pulso "on" ancho)

**Conclusión**

La realidad es bastante más compleja de lo que aparenta ser en la simulación. En la Figura 49 se ve el caso de un circuito real.

**Figura 49.** Dos capturas de osciloscopio lado a lado: izquierda, captura real de un osciloscopio Agilent (traza amarilla) mostrando una oscilación amortiguada real tras un flanco de conmutación; derecha, la oscilación teórica/simulada equivalente (traza azul) para comparación.

Si se compara la oscilación real (izquierda) con la teórica de las simulaciones (derecha), son bien diferentes: la real presenta un **"batido"**, indicativo de una o más frecuencias de resonancia simultáneas. La selección de los componentes óptimos de cualquier snubber será siempre un proceso de prueba y error, donde la experiencia y el buen criterio son fundamentales. Los cálculos de este trabajo solo otorgan valores iniciales tentativos.

*(Continúa en página 33 con Figura 50 y cierre, más el esquemático real completo — ver más abajo.)*

---

### Página 32 (continuación, columna derecha) — Esquemático real completo de fuente switching

*(Este esquemático aparece renderizado en la mitad derecha de la página impresa 32; se transcribe íntegro por su alto contenido técnico.)*

**Esquemático completo (firma "DANYK danyk.cz")** — Fuente de alimentación conmutada de banco (salida variable 3-60V), con anotaciones rojas señalando técnicas de snubber reales:

- **Entrada AC:** 230V~ → filtro 16A → puente rectificador (Můstek 16A) → bus +325V. R1=1M/1W y C2=1µ/250V~ clase X2, C3=470n/250V~ clase X2 (filtro EMI). Relé Re1 (bobina 12V, contacto 250V~/16A) con D1=1N4148, C1=100µ, resistencia 15R/10W (precarga/inrush), ventilador 12V cc.
- **Bus +U1 (325V):** filtrado por **C4, C4', C4'' = 3× 680µF 400V en paralelo** (nota roja: "en vez de 1× 2200µF, para reducir el ESR y así bajar el ripple"). R3=100k/2W (sangrado).
- **Controlador primario:** IO1 = **UC3845** (PWM control de corriente). Componentes asociados: R4=2k2, R5=2k2, ZD1=5V6/1,3W, T1=BC547, C5=470µ + C6=100n (nota roja: "Electrolítico para las bajas frecuencias y cerámico para las altas frecuencias"), C7=1µ, R6=100k, R7=100k, C8=100n, C9=100n, C10=2n2, R8=4k7, R9=8k2, C11=100p, R10=1k, ZD2=3V9/1,3W, C12=10n, R11=4k7, P2="Regulace proudu" (ajuste de corriente) 2k5, C13=220p, ZD3=3V9/1,3W, R12=3k9, R13=1k, R14=12R, R15=3R3/1W, R16=1k, R17=10k, D9=UF4007, P1="Regulace napětí" (ajuste de tensión) 100k. LED1 ("provoz"=funcionamiento) y LED2 ("proudový mód/chyba" = modo corriente/error).
- **MOSFET primario:** T2 = **IRF630**, R_CS = 2,2Ω//3,0Ω (sensado de corriente, no explícito en esta vista pero coherente con el patrón FAN302HL de la página 33).
- **Snubber primario del transformador Tr2:** **ZD4=24V/1,3W + D2=1N4148** (rama circulada, "Enclavamiento con zener 24V, 1,3W y diodo 1N4148"), en paralelo con el bobinado 16z de Tr2.
- **Transformador Tr2:** 16z (primario), tomas 2× 1N4148 (D3,D4 y D3',D4' — puente para cada mitad), secundarios asociados a R18/R18'=1k, R19/R19'=470R, T3/T4=BC327, ZD5/ZD5'=18V/1,3W, R20/R20'=4R7, R21/R21'=1k, D7/D7'=BY329X — drivers de gate para los IGBT de salida.
- **IGBTs de puente:** T5, T6 = **STGW30NC60W**, cada uno con snubber RCD circulado: diodo **D8/D8' = UF5408** (3A, 1000V, 75ns) + **R22/R22' = 100R, 2W** + **C14/C16 = 4n7, 1kV** (nota roja: "Snubber RCD, diodo rápido UF5408, 3A, 1000V, 75ns, R=100 ohm, 2W C=4,7nF, 1kV" — aparece dos veces, una para cada IGBT).
- **Capacitores de acoplo C15, C15', C15'' = 3× 1µ/400V** ("umístit blízko IGBT!" = ubicar cerca del IGBT).
- **Transformador de salida Tr1:** relación 3:2 a 4:3 (ej. 20z:14z), con snubber secundario circulado: **R23=6R8/2W + C16=4n7/1kV** (nota roja: "Snubber RC 6,8 ohm, 2W 4,7nF, 1kV").
- **Rectificación de salida:** 2× **HFA25PB60 (DSEI30-06A)** y D5,D5'/D6,D6' 2× **HFA50PA60C (DSEI60-06A / STTH6010W)**; transformador auxiliar Tr3 (68z); inductor de salida **L1=27µH**; salida filtrada por **C17, C17', C17'' = 3× 1200µF 63V en paralelo** (nota roja: "en vez de 1× 3300µF, en paralelo, para reducir el ESR y así bajar el ripple"); R24=2k2/3W (sangrado); salida "3-60V".
- **Nota general roja (arriba centro):** "1N4148, diodo rápido (4ns), de 100Vpico y 500mA_pico para t<1s" (referido a D2/D en la rama de enclavamiento zener).
- **Nota:** "kondenzátory na 25V, odpory na 0,6W, není-li uvedeno jinak" (checo: condensadores a 25V, resistencias a 0,6W salvo indicación contraria).
- **Fuente auxiliar (bloque inferior izquierdo):** desde +U1, R25=100R → nodo con **R26=100k/1W + C19=4n7/500V + D10=UF4007** (rama circulada, nota roja: "Enclavamiento con RCD. Diodo UF4007 de 1A, 1000V, 75ns, con R=100k, 1W y C=4,7nF, 500V") — snubber de enclavamiento del flyback auxiliar. Transformador Tr4 (140z/0,25mm primario, 23z/0,5mm secundario). Controlador **IO2 = TNY267** con C18=470n/400V, C20=100n, R27=4M7, R28=100R, ZD6=16V/0,4W, R29=470R; salida rectificada por D11=UF4007 y C21=470µ → **+U2 = 17V**. Realimentación vía optoacoplador (ejemplos: PC817, KP1010, K1010, LVT817, CNY17, 4N35, 4N36, 4N25...27).

*(Nota: esta es la sección de la página 32 con más densidad de componentes; se recomienda consultar la imagen original si se necesita precisión absoluta en algún valor puntual.)*

---

## Página 33 — Referencia flyback FAN302HL: esquemático completo

*(Esquemático de aplicación típica de un controlador flyback FAN302HL, usado como ejemplo de referencia de snubbers primario y secundario en una fuente real.)*

- **Entrada AC:** "AC Line" → **Fusible Res. 10Ω** → puente rectificador **1N4007×4** → bus **V_DL**, filtrado por **C_DL1=6,8µF** y **C_DL2=6,8µF** separados por choque **L_F1=1mH**.
- **Transformador flyback:** primario **N_P** (93T), auxiliar **N_A**, secundario **N_S** (tomas "7T/11T"; rótulo conjunto "93T/7T/11T").
- **Snubber RCD primario (circulado):** **R_SN1=390KΩ** en paralelo con **C_SN1=470pF**, en serie con diodo **D_SN=UF1007**, conectado entre el nodo de drenaje del MOSFET y el bus V_DL — clampea el spike de conmutación del primario.
- **Red de gate (circulada):** **R_GATE=47Ω** en paralelo con la serie [**10Ω / R_G2**] y diodo **D_G=1N4148** — acelera el apagado del MOSFET respecto al encendido.
- **MOSFET principal:** **4N65**.
- **Controlador: FAN302HL** (DIP-8): pin1=CS, pin2=GATE, pin3=VDD, pin4=VS, pin5=GND, pin6=FB, pin7=NC, pin8=HV.
- **Polarización/arranque:** desde N_A, diodo **D_DD=FR103** → **C_DD=33µF** (V_DD); divisor de sensado de tensión de línea: **R_S1=91KΩ**, **R_S2=40,2KΩ**, **C_VS=20pF**.
- **Resistencia de bias/sensado en drenaje:** **R_BF=100Ω**; **R_CS=2,2Ω//3,0Ω** (sensado de corriente al pin CS).
- **Secundario:** diodo de salida **D_R (3A/40V)**; snubber RC secundario (circulado): **C_SN2** y **R_SN2** en serie, con valores impresos **"10Ω"** y **"1nF"** adyacentes (ver nota de confianza abajo) — seguido de choque de salida **L_F2=1µH**, capacitores de salida **C_O1=300µF** y **C_O2=300µF**, salida **V_O** con sensado de corriente **I_O**.
- **Realimentación:** **R_Bias=1KΩ**, fototransistor del optoacoplador, **TL431** (circulado) como referencia shunt, **C_FR=10nF**, divisor **R_F1=64,9KΩ** / **R_F2=63,4KΩ**, **C_Y1=470pF** (capacitor Y de aislación), **C_VFB=100pF** en el pin FB.

*(Nota de confianza: en el snubber RC secundario circulado arriba a la derecha, los valores "10Ω" y "1nF" aparecen impresos bajo los símbolos de C_SN2 (izquierda) y R_SN2 (derecha) respectivamente en el layout de la imagen, lo cual sería físicamente inconsistente — R_SN2 en nF y C_SN2 en Ω no tiene sentido. Lo más probable, por convención de diseño de snubbers RC (resistencia en Ω, capacitor en nF), es que sea R_SN2=10Ω y C_SN2=1nF, pero la transcripción literal de la posición en la imagen no permite confirmarlo con 100% de certeza.)*

---

## Página 34 — Eliminación de sobretensión en el Puente H

**ELIMINACIÓN DE SOBRETENSIÓN EN EL PUENTE H**

La figura muestra la conexión llamada Puente H. Supongamos que el inductor es el bobinado rotor de un motor de continua. Las dos conexiones indicadas permiten controlar su sentido de giro, ya que invierten la polaridad de la batería que alimenta al inductor.

**Diagrama a) "Rotación a derecha".** Puente H con +Vbat arriba y −Vbat abajo, cuatro posiciones de contacto (dos activas, mostradas cerradas, en rojo). Flechas rojas muestran el camino de corriente: entra por el contacto superior izquierdo, atraviesa el inductor (bobinado central, marcado "+" a la izquierda y "−" a la derecha), sale por el contacto inferior derecho hacia −Vbat. Los contactos derechos están marcados "fijo".

**Diagrama c) "Rotación a izquierda".** Puente H espejado: flechas azules muestran el camino de corriente invertido a través del inductor (marcado ahora "−" a la izquierda y "+" a la derecha), contactos izquierdos marcados "fijo".

---

## Página 35 — Reemplazo por MOSFETs y control PWM

Los contactos mecánicos del dibujo, empleados para invertir la polaridad del rotor, pueden ser reemplazados por dos transistores mosfet para cada contacto. La velocidad del motor se controla alimentando al rotor con una señal PWM, modificando su ciclo de servicio.

**"CONTROL PWM" — tres capturas de osciloscopio:**
- Ciclo de servicio **55%**, ancho de pulso medido **2340µs** (círculo verde).
- Ciclo de servicio **80%**, ancho de pulso medido **4000µs** (círculo verde).
- Ciclo de servicio **95%**, ancho de pulso medido **4940µs** (círculo verde).

Cada captura muestra dos trazas: una señal de referencia/disparo (azul, plana) y el pulso PWM medido (rojo/naranja).

**Diagrama del puente H completo con 4 MOSFETs** (dos por lado), alrededor de un inductor central (motor); flechas rojas y azules muestran, respectivamente, las señales/trayectorias de corriente para cada sentido de giro (mismo esquema conceptual que Figura de página 34, ahora con MOSFETs en vez de contactos mecánicos).

Para garantizar que los dos MOSFETs de un mismo lado nunca conduzcan simultáneamente (lo que generaría cortocircuito directo sobre la batería), se controlan mediante 2 resistencias y un diodo por cada gate:

**Red de gate (mostrada dos veces, una por cada mitad del puente):** R1=**4,7Ω**, R2=**22Ω**, diodo D_G (sin modelo explícito) en configuración tal que el tiempo de carga (encendido) es **(R1+R2)×C**, mayor al tiempo de descarga (apagado) **R1×C** (el diodo anula a R2 durante la descarga). Segunda instancia idéntica: R3=**4,7Ω**, R4=**22Ω**.

Como los mosfet entran en conducción cargando el capacitor "C" del gate, y el tiempo de carga es mayor al de descarga, el apagado será más rápido que el encendido: cuando uno se encienda, el otro ya estará apagado.

---

## Página 36 — Dead-time y freewheeling en el Puente H

Durante el lapso en que el **transistor superior (azul)** permanece apagado, se enciende el **transistor inferior (rojo)**, dando un camino de circulación a la energía que retorna del campo magnético generado por la bobina al apagarse el transistor superior — por lo que no se genera ningún pico de sobretensión en sus extremos.

Se deja un **entretiempo de 0,5µs** entre las transiciones de los mosfet, para garantizar que nunca estén ambos en conducción simultáneamente.

**Captura de osciloscopio:** Canal A = 600mV/div (traza roja), Canal B (traza azul), cursores marcando **"0.500 µs"** (resaltado en verde) como el intervalo de dead-time entre la caída del transistor superior (azul) y la subida del transistor inferior (rojo) — círculos rojo y azul resaltan las transiciones específicas medidas. Ejes: A=1V, B=1V, base de tiempo 500ns/div, Trig: A↑.

**Dos diagramas de puente H pequeños (estados durante el dead-time):**
- **a)** Muestra el estado con el transistor superior activo: flecha roja de corriente entrando por arriba, atravesando el inductor ("+" izquierda, "−" derecha), saliendo hacia −Vbat, contacto "fijo" a la derecha.
- **b)** Muestra el estado de **freewheeling**: un lazo de corriente circular (flecha roja curva, sin pasar por la fuente) dentro del puente, ilustrando la recirculación de la energía magnética a través del transistor inferior durante el dead-time, con el inductor marcado "−" izquierda / "+" derecha.

---

## Notas de confianza en la transcripción

- **Página 3 — forma general de segundo orden:** el numerador de la fracción general (ω_n vs. ω_n²) aparece muy pequeño en la imagen; se transcribió como ω_n² por consistencia dimensional con H(s) derivada en la misma página (ya que 1/LC = ω_n²). Confianza: media.
- **Página 33 — snubber RC secundario (C_SN2/R_SN2):** la asociación exacta entre los símbolos (capacitor/resistencia) y los valores impresos "10Ω"/"1nF" no pudo confirmarse con certeza visual absoluta debido al espaciado del layout; se indicó la interpretación más físicamente consistente (R_SN2=10Ω, C_SN2=1nF) pero se flaggea como incierta.
- **Página 32 (columna derecha, esquemático completo real):** por la altísima densidad de componentes en esa imagen (decenas de resistencias, capacitores, diodos con valores muy pequeños), aunque se renderizó a 300dpi y se leyeron los bloques principales y todas las anotaciones rojas de snubbers, no se garantiza haber capturado el 100% de las referencias de componentes menores no relacionadas directamente con snubbers (p.ej. algunos valores de resistencias de polarización del UC3845 podrían tener pequeñas imprecisiones de lectura). Los valores de los snubbers mismos (los que son el objeto de este apunte) se leyeron con alta confianza.
- **Página 30 — Figura 49 (comparación real vs. simulación):** las capturas de osciloscopio son fotografías de baja resolución dentro del PDF; se describió su contenido cualitativo (forma de onda real con "batido" vs. simulación teórica limpia) con alta confianza, pero no se pudieron leer valores numéricos específicos de esos dos gráficos (no parecen tener anotaciones numéricas relevantes en el original).
- **Página 25 — gráfico inferior de Figura 38 (vista general 0-14ms):** el relleno rojo denso dificulta distinguir el detalle fino de la curva; se describió su forma general (decaimiento hasta estabilizar en un valor bajo) con confianza media-alta, respaldada por el texto que indica "se estabiliza en prácticamente 6V a los 14 ms".

Todas las demás páginas (fórmulas, circuitos y gráficos) fueron leídas con alta confianza a partir de las imágenes renderizadas a 150dpi (y 300dpi para las páginas 32 y 33), en conjunto con el texto extraído de referencia.

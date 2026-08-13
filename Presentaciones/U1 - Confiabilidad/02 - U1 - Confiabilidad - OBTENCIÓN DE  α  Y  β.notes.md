# Obtención de los parámetros α y β de la función de Weibull

Fuente: TECNOLOGÍA ELECTRÓNICA – Curso 2026, FACULTAD DE INGENIERÍA DEL EJÉRCITO "Grl. Div. Manuel N. Savio". PDF: "02 - U1 - Confiabilidad - OBTENCIÓN DE α Y β.pdf" (12 páginas).

---

## Página 1 — Introducción: f(t), F(t), R(t) a partir del ensayo

Título de la diapositiva: **Obtención de los parámetros α Y β de la función de Weibull**.

Texto:
- Luego del ensayo de 1000 relays se han determinado, y volcado a una planilla Excel, los valores de una cantidad de puntos de la función **Densidad de Probabilidad de falla f(t)** según su definición, o sea,

  f(t) = (cantidad de elementos fallados en cada Δt) / (cantidad total de elementos ensayados)

- Luego se ha calculado la **Probabilidad de falla F(t)** que, por definición, es

  F(t) = ∫₀ᵗ f(t) · dt

  integrando sobre la propia planilla Excel.

- Finalmente se ha calculado la **Confiabilidad R(t)**, que se define como

  R(t) = 1 − F(t)

- "Así hemos obtenido una tabla como la siguiente," (la tabla se muestra en la página 2).

---

## Página 2 — Tabla de datos del ensayo y planteo del problema (función de Weibull)

**Tabla** (datos visibles del ensayo de 1000 relays; la diapositiva presenta completas las filas de hora 0 a 4):

| hora | Cantidad de elementos fallados dentro de cada hora | Saldo restante sin fallar al comienzo de cada hora | Densidad de Probabilidad f(t) — Cuántos fallaron dentro de esa hora en relación a los 1000 iniciales | Función de distribución acumulada. Probabilidad de falla antes de "t" (T<=t) — F(t)=integr_0-t[f(t)*dt] | Confiabilidad. Probabilidad de que la falla suceda luego del tiempo "t" (T>=t) — R(t)=1-F(t) |
|---|---|---|---|---|---|
| 0 | (vacío) | 1000 | 0,000 | 0,000 | 1,000 |
| 1 | 5 | 995 | 0,005 | 0,005 | 0,995 |
| 2 | 10 | 985 | 0,010 | 0,015 | 0,985 |
| 3 | 34 | 951 | 0,034 | 0,049 | 0,951 |
| 4 | 76 | 875 | 0,076 | 0,125 | 0,875 |

(Nota: fila "4" — Saldo restante 875 es el valor que figura impreso y es consistente con `951−76=875`).

Texto:
- "Nos proponemos encontrar la expresión algebraica del conjunto numérico f(t) de la tabla, hallando los valores de α y β de la función de Wiebull [sic, error tipográfico del original] que mejor lo aproximen, sabiendo que es,"

**Función de Weibull** (recuadrada):

f(t) = β · α^(−β) · t^(β−1) · e^(−(t/α)^β)

- "Para ello partimos de R(t), realizando la siguiente substitución,"

R(t) = 1 − F(t) = 1 − ∫₀ᵗ f(t)·dt = 1 − ∫₀ᵗ β·α^(−β)·t^(β−1)·e^(−(t/α)^β) · dt

- "Calculando la integral, esta expresión resulta,"

R(t) = e^(−(t/α)^β)

- "que podemos expresar como"

1 / R(t) = e^((t/α)^β)

---

## Página 3 — Linealización: doble logaritmo natural, ecuación de la recta

Texto y desarrollo matemático:

- "Haciendo el logaritmo natural de ambos miembros de la igualdad es,"

ln[1 / R(t)] = (t/α)^β

- "Y si repetimos la operación resulta,"

ln{ ln[1/R(t)] } = ln[ (t/α)^β ] = β · (ln t − ln α)

- "Multiplicando miembro a miembro el segundo término, resulta,"

ln{ ln[1/R(t)] } = β · ln t − β · ln α  ……… **ecuación (1)**

- "Si ahora llamamos"  x = ln t  ……… **ecuación (2)**
- "y llamamos"  y = ln{ ln[1/R(t)] }  ……… **ecuación (3)**

- "y considerando que una vez fijados α y β, el término β·ln α de la ecuación (1) es un número fijo que no depende de t, vemos que la ecuación (1) es de la forma de la ecuación de la recta"

y = m·x + q

con  m = β

y  q = −β · ln α  ……… **ecuación (4)**

- "o sea que si graficamos la ecuación (1) en escala doble logarítmica obtendremos una recta, de la cual podremos obtener su pendiente m = β. Por otra parte podemos calcular el valor de q = −β·ln α, sabiendo que q es el valor de la [recta cuando x=0]" (continúa en página 4).

**Conclusión clave de esta página:** graficando y = ln{ln[1/R(t)]} en función de x = ln(t) se obtiene una recta cuya pendiente es directamente β, y cuya ordenada al origen (q) permite luego despejar α.

---

## Página 4 — Cálculo de q y de α (ecuaciones 5 y 6)

Texto y desarrollo:

- "...recta cuando x = 0, punto en el que es y|ₓ₌₀ = q. En nuestro caso, para que sea"

x = ln t = 0

"Deberá ser t = 1, por lo tanto resulta, según la ecuación (3), con R(t) = R(1)"

q = ln{ ln[1/R(1)] }  ……… **ecuación (5)**

- "Si ahora que tenemos q volvemos a la ecuación (4)"

q = −β · ln α

"resulta ser"

ln α = − q/β

"y en consecuencia"

**α = e^(−q/β)  ……… ecuación (6)** (recuadrada)

- "De esta maneras [sic] hemos obtenido los valores de β y de α."
- "Veamos un ejemplo, supongamos que como resultado de un ensayo tenemos graficado el siguiente conjunto de valores, que representan a la función Densidad de Probabilidad de falla f(t)," (continúa con el Gráfico 1 en la página 5).

**Resumen del método (páginas 1-4):**
1. Se mide/tabula f(t) del ensayo (tabla pág. 2).
2. Se calculan F(t) y R(t).
3. Se transforma: x = ln(t), y = ln{ln[1/R(t)]}.
4. Al graficar (x,y) en escala log-log se obtiene una recta y = m·x + q.
5. La pendiente de la recta es β directamente (m = β).
6. La ordenada al origen es q = −β·ln(α); despejando, α = e^(−q/β), donde q también puede obtenerse evaluando en t=1: q = ln{ln[1/R(1)]}.

---

## Página 5 — Gráfico 1: Densidad de Probabilidad f(t) vs. tiempo, e instrucciones de graficado en Excel

Texto:
- "Con f(t) puedo calcular el conjunto de valores R(t). Luego grafico ln[1/R(t)] en función de t, en escala doble logarítmica, con lo que obtengo el siguiente gráfico,"
- "(en Excel emplear gráfico "X Y (Dispersión)", con "Opción de línea de tendencia" Potencial, y con "Opciones de eje" de cada uno en "Escala logarítmica, Base=2,7)" — Nota: Base=2,7 es una aproximación de e (número de Euler ≈ 2,71828), es decir se usa escala logarítmica en base natural (logaritmo neperiano) para ambos ejes.

**Gráfico 1** (etiquetado "f(t)"):
- Eje horizontal: "tiempo", escala lineal, de 0 a 12 (meses, con marcas en cada entero 0,1,2,...,12).
- Eje vertical: f(t), escala lineal, de 0,000 a 0,020 con marcas cada 0,002 (0,000; 0,002; 0,004; ... 0,020).
- Es un diagrama de dispersión (puntos azules) que forma una curva con forma de campana asimétrica (forma típica de densidad de Weibull con β>1): comienza en f(t)≈0 para t=0, sube de forma pronunciada, alcanza un pico de aproximadamente f(t)≈0,018–0,0185 alrededor de t≈6–7, y luego decae de forma algo más gradual hasta acercarse a 0 en t≈12.
- Grilla completa (gridlines) en ambos ejes.

Este es el conjunto de datos experimentales (densidad de probabilidad de falla) que se buscará aproximar con la función de Weibull, estimando α y β.

---

## Página 6 — Gráfico 2: linealización en escala doble logarítmica, lectura gráfica de q, d y β

**Gráfico 2**: diagrama de dispersión X-Y en escala doble logarítmica (base ≈ e).

- Eje vertical: rotulado "ln[1/R(t)]". Marcas de valor visibles (de abajo hacia arriba): **4,857E-05** (parte inferior), **0,0485694** (nivel intermedio, coincide con el cruce con el eje horizontal), **48,569357** (parte superior). Estas marcas están en progresión geométrica (cada una ≈1000 veces la anterior), típico de una escala logarítmica.
- Eje horizontal: rotulado "t". Marcas de valor visibles: **0,4 — 1,0 — 2,7 — 7,3 — 19,7**. Estos valores corresponden aproximadamente a potencias de e (e⁻¹≈0,37→0,4; e⁰=1; e¹≈2,7; e²≈7,4→7,3; e³≈20,1→19,7), confirmando la escala logarítmica de base natural.
- Los puntos de datos (pequeños puntos azules) se alinean casi perfectamente a lo largo de una **recta roja** de tendencia (línea de tendencia "Potencial" de Excel, que en escala log-log se visualiza como una recta), confirmando la linealización de la ecuación (1).
- Un **círculo rojo** marca el punto de cruce de ambos ejes, rotulado **"ln[1/R(t)] = 1, t = 1"**. Este punto corresponde, en coordenadas originales (no transformadas), a t=1 y ln[1/R(t)]=1 simultáneamente — es el "nuevo origen" visual del gráfico transformado (dado que x=ln(t)=0 en t=1, y y=ln{ln[1/R(t)]}=0 cuando ln[1/R(t)]=1).
- A partir de ese punto se dibuja, sobre la propia recta, un **triángulo de pendiente** con dos flechas azules bidireccionales:
  - Flecha horizontal rotulada **"d = ln(t)"**: se extiende desde t=1 hasta aproximadamente t=7,3 (marca vertical fina que cruza la recta).
  - Flecha vertical rotulada **"q = ln{ln[1/R(t)]}"**: mide la elevación correspondiente de la recta en ese tramo, en la posición x≈7,3.
- Junto a la recta se indica la relación: **β = m = q/d** — es decir, la pendiente de la recta (β) se lee gráficamente como el cociente entre el cateto vertical (q) y el cateto horizontal (d) del triángulo trazado sobre la recta.

Texto bajo el gráfico:
- "Sabemos que la intersección de los dos ejes ocurre para el punto (0;0). Como grafiqué en escala logarítmica, las distancias dibujadas sobre el eje horizontal de tiempo valen ln(t), por lo que su valor "cero" ocurrirá para t=1, ya que es ln(1)=0, o sea que el eje y cruza al eje horizontal en t=1. De igual forma, el eje y será "cero" cuando"

ln[1/R(t)] = 1

"Pues en ese punto es" (continúa en página 7).

---

## Página 7 — Confirmación del punto (1;1), obtención gráfica de q, d y β; interpolación

Continuación de la página 6:

ln{ ln[1/R(t)] } = ln(1) = 0

Texto:
- "Esto se muestra en el gráfico 2, la intersección de los ejes ocurre en (1;1). Lo primero que obtendremos será el valor de q, que es la distancia sobre el eje vertical, que va desde el origen de coordenadas (1;1) al punto en que lo intersecta la recta, que no es más que el valor de dicha recta para ln(t)=0, o sea para t=1, es decir que es"

q = ln{ ln[1/R(1)] }

- "Para obtener la pendiente m=β de la recta, tomaremos los puntos en que la misma cruza ambos ejes, y haremos (ver gráfico 2),"

m = β = q / d

- "Para obtener d, que es la distancia entre el origen y el punto de intersección de la recta con el eje horizontal, vemos, en la tabla a partir de la cual confeccionamos el gráfico, para qué valor de t se hace "1" el valor de ln[1/R(t)] siendo, para ese punto"

d = ln(t)

- "Probablemente ocurra que en nuestra tabla no haya ningún valor para el cual sea exactamente ln[1/R(t)] = 1, caso en el cual deberemos tomar el valor de ln(t) interpolado o el valor más cercano de la tabla."
- "En este punto ya disponemos de q y de β, por lo que hallamos, según la ecuación (6)," (continúa en página 8).

**Procedimiento práctico resumido (páginas 6-7) para obtener α y β de un gráfico log-log real:**
1. Ubicar en la tabla/gráfico el punto donde t=1 (cruce con eje vertical) → leer ahí el valor de q = ln{ln[1/R(1)]}.
2. Ubicar en la tabla/gráfico el (los) valor(es) de t para el/los cual(es) ln[1/R(t)] = 1 (interpolando si no hay un dato exacto) → d = ln(t) de ese punto.
3. Calcular β = q / d.
4. Calcular α = e^(−q/β) (ecuación 6).

---

## Página 8 — α final (ecuación 6 repetida), ajuste del modelo, Gráfico 3 (ajuste superpuesto)

Fórmula (recuadrada, repetida de ecuación 6):

α = e^(−q/β)

Texto:
- "Con α y β podría aproximar la f(t) según la expresión de Weibull, aunque aún puede ocurrir que sea necesario modificar un poco ambos parámetros, para mejorar el ajuste. El resultado obtenido se puede ver en el gráfico 3"

**Gráfico 3** (etiquetado "f(t)"):
- Mismos ejes que el Gráfico 1: eje horizontal "tiempo" de 0 a 12, eje vertical f(t) de 0,000 a 0,020 (marcas cada 0,002).
- Muestra los mismos puntos de datos experimentales (puntos azules dispersos, idénticos al Gráfico 1) junto con una **curva roja continua** superpuesta, que es la función de Weibull evaluada con los α y β obtenidos por el método gráfico. La curva roja sigue muy de cerca la nube de puntos experimentales (buen ajuste visual), confirmando la validez del método de estimación de α y β.

Texto adicional al pie:
- "Es necesario hacer una aclaración, cuando hacemos el ensayo registramos la cantidad fallada en un determinado período de tiempo, por ejemplo a cada minuto, o a cada hora, o a cada día, o cada tantos días, etc. A este período de tiempo lo hemos llamado Δt y, como vimos, calculamos la Densidad de Probabilidad como" (continúa en página 9).

---

## Página 9 — Independencia de f(t) respecto de la cantidad total de muestras (N)

Fórmula (repetida):

f(t) = (cantidad de elementos fallados en cada Δt) / (cantidad total de elementos ensayados)

Texto:
- "Evidentemente, el valor de f(t) no se alterará si hacemos diferentes ensayos del mismo producto, pero con una cantidad total de elemento diferente, ya que si bien variará el valor del denominador del cociente, también se modificará el valor del numerador proporcionalmente, siempre y cuando, lógicamente, el producto sea el mismo o tenga idénticas características de evolución de vida. En efecto, a continuación se muestra el valor de f(t) para un mismo producto, pero para totales de diferentes de muestras. Se ensayó con 8.000, 13.000 y 20.000 muestras, y la f(t) no ha variado."

**Gráfico** (parte inferior de la página):
- Eje horizontal: "Meses (un registro de fallados cada 3 días)", escala de 0 a 12.
- Eje vertical: f(t), escala de 0,000 a 0,025, marcas cada 0,005.
- Tres series de puntos superpuestas, prácticamente coincidentes, con leyenda:
  - **f1(t) para 8.000 piezas ensayadas** (puntos rojos)
  - **f2(t) para 13.000 piezas ensayadas** (puntos verdes)
  - **f3(t) para 20.000 piezas ensayadas** (puntos de otro color/superpuestos)
- Las tres series dibujan la misma curva con forma de campana asimétrica, con pico de aproximadamente f(t)≈0,020–0,021 alrededor de t≈5–6 meses, decayendo hacia 0 cerca de t=11–12. La coincidencia casi perfecta de las tres series (a pesar de tener N muy distintos: 8.000, 13.000, 20.000) es la evidencia visual de que f(t) es independiente de la cantidad total de muestras ensayadas.

Texto que continúa al pie: "Otra cosa muy diferente sucede si alteramos el Δt. Supongamos que ensayamos 8.000 piezas con Δt de 1 hora o con Δt de 1 día. Si terminan fallando los 8.000" (continúa en página 10).

---

## Página 10 — Efecto de cambiar Δt (intervalo de registro) sobre f(t)

Texto (continuación):
- "...en, por ejemplo, 10 días, por cada hora fallarán muchos menos que por cada día, quiere decir que, con Δt de 1 hora, sin bien tendré muchos más registros durante los 10 días que dura el ensayo, la cantidad fallada por registro de 1 hora será menor que si cada registro fuera la cantidad fallada en 1 día, por lo que el numerador del cociente, en el cálculo de f(t), será menor, pero el denominador será siempre igual al total de las 8.000 piezas ensayadas, consecuentemente el cociente, o sea f(t), será menor."
- "Esto lo podemos verificar repitiendo el ensayo anterior, siempre con 8.000, 13.000 y 20.000 piezas, pero ahora, en vez de registros de Δt de 3 días, tal como se realizó ese ensayo, lo repetimos con registros de Δt de 1 mes (ver el siguiente gráfico). En ambos casos fallan todas las piezas en el mismo tiempo de 12 meses, pero si comparamos los valores picos para Δt de 3 días, vemos que rondan el valor de f(t) de aproximadamente **0,022**, muy diferente del valor de f(t) de aproximadamente **0,22** para Δt de 1 mes."

**Gráfico** (parte inferior de la página):
- Eje horizontal: "Meses (un registro de fallados cada 30 días)", escala de 0 a 12.
- Eje vertical: f(t), escala de 0,000 a 0,250, marcas cada 0,050.
- Misma leyenda de tres series (f1(t) 8.000 piezas — rojo; f2(t) 13.000 piezas — verde; f3(t) 20.000 piezas — otro color), ahora con muy pocos puntos por serie (uno por mes, dado que Δt=30 días), formando una silueta discreta tipo "escalón/triángulo" en lugar de una curva suave y continua como en la página 9.
- Los puntos suben desde valores bajos (cercanos a 0 en t=1) hasta un pico visual de aproximadamente 0,20–0,22 alrededor de t≈5–6, para luego descender nuevamente hacia 0 cerca de t≈10–11. (Los valores puntuales exactos de cada mes no están rotulados numéricamente en el gráfico; el texto confirma explícitamente que el pico ronda **f(t)≈0,22**).
- Conclusión clave: al comparar este gráfico con el de la página 9 (mismos productos y cantidades, pero Δt distinto), la **forma** de la curva subyacente es la misma, pero el **valor pico** cambia drásticamente (≈0,022 con Δt=3 días vs. ≈0,22 con Δt=30 días, es decir, aproximadamente 10 veces mayor, en línea con la razón 30/3=10 entre los Δt).

---

## Página 11 — Independencia de la forma respecto a Δt; necesidad de la constante K; valores numéricos del ejemplo (α=6, β=3,2)

Texto:
- "Vemos en el gráfico que **la forma de la curva no se modifica, sólo cambia el valor máximo**. El hecho de que no cambie el formato, me indica que ambas se podrán aproximar con la ecuación de Weibul, utilizando los mismos valores de α y β. Si observamos la ecuación de Weibull"

f(t) = β · α^(−β) · t^(β−1) · e^(−(t/α)^β)

- "Vemos que la misma da siempre el mismo valor, para un α y β determinados, independientemente del Δt empleado en el ensayo. Esto nos obliga, para poder comparar mejor Weibull con mi f(t), y tener siempre el mismo valor pico, multiplicarla por una constante K adecuada, o sea hacer,"

f(t) = K · β · α^(−β) · t^(β−1) · e^(−(t/α)^β)

- "En efecto, vemos en el siguiente par de gráficos, que para el ejemplo tomado, de 8.000, 13.000 y 20.000 piezas, en el que se encontró que resulta"

**α = 6**
**β = 3,2**

- "para ambos Δt empleados, fue necesario adoptar un valor de **K=0,1**, para facilitar la comparación con Δt de 3 días."

(Implícito: para Δt=30 días se usa K=1, y para Δt=3 días se usa K=0,1 — esto se confirma explícitamente en los gráficos de la página 12).

---

## Página 12 — Gráficos finales: ajuste de K·Weibull(α=6, β=3,2) superpuesto a los datos, para Δt=30 días (K=1) y Δt=3 días (K=0,1)

**Gráfico superior** — "Meses (un registro de fallados cada 30 días)":
- Eje horizontal: 0 a 12 (meses). Eje vertical: f(t), 0,000 a 0,250 (marcas cada 0,050).
- Leyenda: **"f1(t) para 8.000 piezas ensayadas"**, **"f2(t) para 13.000 piezas ensayadas"**, **"f3(t) para 20.000 piezas ensayadas"** (puntos discretos, uno por mes, igual que en la página 10) más una curva azul continua rotulada **"K*Weibull alfa=6 beta=3,2 K=1"**.
- La curva azul (Weibull con K=1) sigue la envolvente de los puntos discretos, con pico ≈0,20–0,21 alrededor de t≈5–6.
- Debajo del gráfico: **"Δt = 30 días   α = 6   β = 3,2   K = 1"**.

**Gráfico inferior** — "Meses (un registro de fallados cada 3 días)":
- Eje horizontal: 0 a 12 (meses). Eje vertical: f(t), 0,000 a 0,025 (marcas cada 0,005).
- Leyenda: curva azul continua rotulada **"K*Weibull alfa=6 beta=3,2 K=0,1"**, más los puntos discretos de las tres series **"f1(t) para 8.000 piezas ensayadas"**, **"f2(t) para 13.000 piezas ensayadas"**, **"f3(t) para 20.000 piezas ensayadas"** (nube densa de puntos, igual que en la página 9), formando la misma curva suave con pico ≈0,020–0,021 en t≈5–6.
- La curva K·Weibull (con K=0,1) ajusta muy bien la nube de puntos experimentales.
- Debajo del gráfico: **"Δt = 3 días   α = 6   β = 3,2   K = 0,1"**.

**Conclusión final de la unidad:** un mismo par de parámetros de forma y escala (α=6, β=3,2) describe la distribución de fallas del producto independientemente del intervalo de muestreo Δt utilizado en el ensayo; sólo cambia la constante multiplicativa K necesaria para que el valor pico de K·f_Weibull(t) coincida con el valor pico observado en los datos, dado que f(t) empírica (definida como fracción de fallados por Δt) escala inversamente con el tamaño de Δt.

---

## Resumen del método completo (todas las páginas)

1. **Datos crudos**: de un ensayo de N elementos, se registra la cantidad de fallas por intervalo Δt y se calcula f(t) = (fallados en Δt)/(N total), luego F(t) = ∫₀ᵗ f(t)dt, y R(t) = 1 − F(t) (pág. 1-2).
2. **Modelo teórico**: f(t) = β·α^(−β)·t^(β−1)·e^(−(t/α)^β) (densidad de Weibull); integrando, R(t) = e^(−(t/α)^β) (pág. 2).
3. **Linealización**: aplicando ln dos veces, ln{ln[1/R(t)]} = β·ln(t) − β·ln(α), que es una recta y = m·x + q con x=ln(t), y=ln{ln[1/R(t)]}, m=β, q=−β·ln(α) (pág. 3).
4. **Lectura gráfica**: graficando (x,y) en escala doble logarítmica (Excel: XY Dispersión + línea de tendencia Potencial + ejes en escala logarítmica base≈2,7≈e) se obtiene una recta. Su pendiente es β directamente. El valor q se lee como la ordenada de la recta en t=1 (x=0), o mediante el método gráfico del triángulo q/d entre los puntos de cruce con ambos ejes desplazados (pág. 4-7).
5. **Cálculo de α**: α = e^(−q/β) (ecuación 6) (pág. 4, 8).
6. **Validación**: superponer la curva de Weibull con los α,β hallados sobre los datos originales y ajustar manualmente si hace falta (pág. 8, Gráfico 3).
7. **Invariancias importantes**: f(t) no depende de N (cantidad total de muestras) (pág. 9); f(t) SÍ depende de Δt en magnitud (valor pico), pero no en forma — por lo que α y β no cambian con Δt, sólo se necesita un factor multiplicativo K para reescalar la curva de Weibull y que coincida en amplitud con los datos empíricos: f(t) = K·β·α^(−β)·t^(β−1)·e^(−(t/α)^β) (pág. 10-12). Ejemplo numérico usado en todo el desarrollo final: α=6, β=3,2, con K=1 para Δt=30 días y K=0,1 para Δt=3 días.

# U6 — Protección por transitorios: apuntes accesibles por página

Fuente: `01 - U6 - Protecciones por transitorios.pdf` (48 páginas, 2026). Los apuntes combinan extracción de texto con revisión visual de las 48 páginas, incluidos gráficos, circuitos, tablas de hojas de datos y fotografías.

## Página 1 — Portada

Presentación de Tecnología Electrónica (098R), Facultad de Ingeniería del Ejército, titulada **Protección por transitorios**. Docentes: Prof. Ing. Juan M. Dominici y J.T.P. Ing. Fernanda J. Zapata. Año 2026.

## Página 2 — Introducción y necesidad de normalización

Los transitorios de tensión/corriente pueden entrar por alimentación debido a motores, eventos meteorológicos o fallas de red. Los protectores cambian de estado cuando el pico amenaza al circuito. Como las formas reales varían, se ensaya con ondas normalizadas según el evento esperado; una entrada telefónica se prueba con perfil de rayo, no con arranque de motor. Pueden combinarse protecciones si hay amenazas distintas.

## Página 3 — Definición de la onda normalizada

La curva sube hasta el pico P y decae. Una recta aproxima el frente: `Ta` es su cruce con 0,1P; `Tb`, con 0,9P; `T0` es el origen extrapolado; `T1`, el cruce de la recta con P; `T2`, cuando la cola cae a 0,5P. Se identifica como **(Tb−Ta)/(T2−T0)**, por ejemplo 8/20 µs.

## Página 4 — Pulso de corriente 8/20 µs

Onda REA PE-60: corriente relativa Ip. El frente pasa de 0,1Ip a 0,9Ip en **8 µs**, alcanza el pico cerca de 9–10 µs y la cola cae a 0,5Ip a **20 µs**; continúa decreciendo más allá de 30 µs.

## Página 5 — Pulso de corriente 10/1000 µs

Otra onda REA PE-60, mucho más larga: frente de **10 µs**, pico Ip casi inmediato y descenso a 0,5Ip en **1 ms**; a 2 ms queda del orden de 0,15–0,2Ip. La mayor duración implica mucha más energía para el mismo pico.

## Página 6 — Otras ondas normalizadas

Se comparan corriente **10/350 µs** (pico al 100 % en 10 µs, mitad a 350 µs) y tensión **1,2/50 µs** (pico en 1,2 µs, mitad a 50 µs). En líneas de 220 Vac es común usar 1,2/50 µs para tensión y 8/20 µs para corriente.

## Página 7 — Varistor: principio

El varistor es una protección común contra sobretensión. Predominan los MOV de ZnO; también existen de SiC. Se comporta como R muy alta en régimen y reduce drásticamente R sobre un umbral, en menos de 25 ns. La foto muestra un MOV de disco y su símbolo de resistencia dependiente de tensión.

## Página 8 — Varistores en red monofásica

Se emplean en la entrada de 220 Vac contra picos de motores, no contra la energía de un rayo. El circuito conecta tres MOV: (1) línea-neutro, (2) línea-tierra y (3) neutro-tierra, cubriendo modo diferencial y ambos modos comunes.

## Página 9 — Curva V-I del varistor

Curvas simétricas en ambos cuadrantes: casi sin corriente hasta el umbral, luego fuerte conducción. El MOV/ZnO (azul) tiene transición abrupta alrededor de ±300–400 V; SiC (rojo) conduce gradualmente y necesita tensiones mayores, llegando a ±800 V para ≈±2 A. El MOV enclava más firmemente.

## Página 10 — Mecanismo de recorte

El varistor `ZVAR` va en paralelo con el circuito; la fuente de sobretensión incluye impedancia `Zsource`. En régimen de 220 Vrms, Vop queda bajo el umbral y la fuga es ≈0. Durante el pico, la recta de carga intersecta la V-I del varistor: aparece una gran `isurge`, la tensión baja de `Vsurge` a `Vclamp` y la energía se deriva fuera de la carga.

## Página 11 — Lectura de una tabla MOV

Para 7V140: 140 Vrms/180 Vdc continuos, 13,5 J durante 2 ms, 1200 A para dos pulsos 8/20 µs o 1750 A para uno, tensión nominal a 1 mA de 200–240 V y clamp máximo 360 V a 10 A; capacitancia 160 pF. En la misma familia 10/14/20 mm aumentan energía a 27,5/55/110 J y un pulso a 3500/6000/10000 A; el clamp sigue en 360 V, con corriente de prueba 25/50/100 A y capacitancia 400/900/1750 pF.

## Página 12 — Derating de corriente de pico

Gráfico log-log para MOV de 7 mm: corriente pico admisible versus duración 20–10000 µs, con curvas para 1, 2, 10, 10², 10³, 10⁴, 10⁵, 10⁶ e infinitos pulsos. Más duración o más repeticiones reducen fuertemente la corriente: de >1000 A para un pulso corto a sólo pocos amperes para pulsos largos/repetitivos.

## Página 13 — Tamaño físico y energía

Diámetros estándar: 5, 7, 10, 14 y 20 mm. Las fotos ordenan discos crecientes; a mayor diámetro, mayor volumen térmico y energía de pico soportada.

## Página 14 — Degradación del MOV

Cada pulso degrada el MOV: disminuyen su vida, número de picos soportables y tensión de disparo. Sobredimensionar o poner varios en paralelo reduce la probabilidad de falla; siguen siendo populares por costo y absorción. Se considera totalmente degradado cuando el umbral cambia 10 %.

## Página 15 — Coordinación MOV–descargador

El MOV no absorbe la energía de rayo; se combina con descargadores gaseosos. El esquema de entrada incluye fusibles/inductores en serie, capacitores entre conductores/tierra, varistores entre línea-neutro y cada conductor-tierra, y GDT hacia tierra. MOV recorta rápido; GDT deriva energía mucho mayor.

## Página 16 — Descargador gaseoso: construcción

Dos electrodos separados en gas ionizable descargan cuando campo, distancia y presión alcanzan el umbral, conduciendo el pulso a tierra. Se usa en telefonía/rayos y también con interruptores de gran energía o fallas de red. El corte identifica electrodos, región de descarga, aislante y compuesto de activación.

## Página 17 — Dinámica del GDT

La tensión puede subir durante un rayo hasta cebar el gas y luego caer al arco de menor tensión; en alterna puede repetirse en semiciclos. La captura muestra una rampa de ≈360 V/µs que alcanza ≈520 V y, al disparar, cae a ≈130–160 V; escala temporal 500 ns/div.

## Página 18 — Formatos y símbolos del GDT

Fotos de descargadores EPCOS axiales, radiales, SMD y de gran potencia. El símbolo base es bidireccional con dos electrodos enfrentados; la variante con flecha indica descargador controlado/activado.

## Página 19 — Prestaciones del GDT

Alta corriente de pico, aislación muy alta y capacitancia muy baja. Ensayos: corriente 8/20 µs, tensión 1,2/50 µs y corriente 10/350 µs para rayo. Limitaciones: vida finita y respuesta lenta (>1 µs); suele coordinarse con MOV.

## Página 20 — Tabla de descargadores GTCS23

Tensión de cebado DC a 100 V/s (±20 %): 75, 90, 140, 150 o 200 V según variante; cebado impulsivo a 1000 V/µs: 600 V para las cuatro primeras y 700 V para 200 V. Datos comunes: aislación ≥1000 MΩ, C<0,5 pF, 1 kA 8/20 µs por 10 impactos, 100 A por 300 impactos y 4 kV 10/700 µs por 10 impactos. Vida declarada: 2 operaciones a 8/20 µs–1 kA; 50 a 10/1000 µs–1 kV/100 A; 20 a 2/10 µs–5 kV/500 A; 10 a 10/700 µs–6 kV/150 A; 150 en prueba combinada 8/20 µs 250 A + 1,2/50 µs 500 V; 5 a 600 Vrms/1 A/0,2 s.

## Página 21 — TVS: principio de clamping

Un TVS es un diodo en inversa que entra en avalancha sobre cierto voltaje, deriva corriente a tierra y absorbe energía. La curva muestra fuga en bloqueo, rodilla de avalancha/Zener en inversa y conducción directa en la otra polaridad.

## Página 22 — Rapidez y polaridad del TVS

Puede ser unidireccional o bidireccional (dos uniones enfrentadas cátodo-cátodo). Es la protección más rápida: avalancha intrínseca casi en ps, aunque inductancias de patas y pistas limitan la respuesta. Si trabaja dentro de especificación, su vida es larga frente a MOV/GDT.

## Página 23 — Encapsulados TVS

Se muestran TVS axiales y SMD en versiones uni y bidireccionales. El unidireccional tiene cátodo/ánodo definidos; el bidireccional protege ambas polaridades y se ofrece en encapsulados de potencia de dos terminales.

## Página 24 — Comparación GDT, MOV y TVS

| Dispositivo | Respuesta | Tensión | Disipación | Repetibilidad | Vida | Consideraciones |
|---|---:|---:|---|---|---|---|
| GDT | >1 µs | 60–100 V | nula en tabla | no | limitada | 50–2500 surges; puede cortocircuitar línea |
| MOV | 10–20 ns | >300 V | nula en tabla | no | se degrada | requiere fusible; umbral alto |
| TVS avalancha | 50 ps | 3–400 V | baja | sí | larga | menor energía; bidireccional requiere doble unión |

## Página 25 — Serie TVS 1.5KE: máximos

Hoja de datos a 25 °C: `PPPM=1500 W` para onda 10/1000 µs; `PD=6,5 W` en disipador infinito a TL=75 °C; `IFSM=200 A` en media seno de 8,3 ms, sólo unidireccional; `VF=3,5/5,0 V` a 100 A; `TJ/TSTG=−55…175 °C`; `RθJL=15 °C/W`, `RθJA=75 °C/W`. El pulso no es repetitivo y se deratea sobre TJ inicial 25 °C; versiones stacked-die llegan a 2 kW.

## Página 26 — Parámetros eléctricos del TVS

Definiciones: `VR` máxima inversa sin avalancha; `IR` fuga a VR; `VBR` ruptura a corriente de prueba `IT`; `VC` clamp a `IPP`; `VF` caída directa. Ejemplos:

| Parte uni/bi | VR | VBR min–max | IT | VC máx | IPP máx | IR máx |
|---|---:|---:|---:|---:|---:|---:|
| 1.5KE6.8A / 1.5KE6.8CA | 5,80 V | 6,45–7,14 V | 10 mA | 10,5 V | 144,8 A | 1000 µA |
| 1.5KE7.5A / 1.5KE7.5CA | 6,40 V | 7,13–7,88 V | 10 mA | 11,3 V | 134,5 A | 500 µA |
| 1.5KE8.2A / 1.5KE8.2CA | 7,02 V | 7,79–8,61 V | 10 mA | 12,1 V | 125,6 A | 200 µA |

## Página 27 — Curva V-I del TVS bidireccional

La curva es simétrica: en cada polaridad, fuga `IR` a `VR`, inicio de ruptura `VBR` medido con `IT`, y clamp `VC` al circular `IPP`. No hay rama directa asimétrica como en el unidireccional.

## Página 28 — Onda TVS 10/1000 µs

Corriente normalizada en % de `IPPM`: frente `tr=10 µs`, pico 100 %, y ancho `td=1 ms` definido cuando cae a 50 % (`IPPM/2`). La cola continúa hasta ≈4 ms. Condición indicada: TJ=25 °C.

## Página 29 — Potencia pico versus ancho

Ejes logarítmicos: `PPPM` (0,1–100 kW) versus ancho `td` (0,001–10 ms), manteniendo proporción de onda 10/1000. Las curvas decrecen al aumentar duración. A `td=1 ms`: ≈1,5 kW para un dado y ≈2 kW para stacked-die; a pulsos muy cortos admiten decenas de kW.

## Página 30 — Derating del TVS por temperatura

Potencia/corriente pico admisible permanece en 100 % hasta TJ inicial≈25 °C; luego cae linealmente a 50 % a 175 °C y a 0 en ese límite. El salto vertical final indica que no debe operar por encima de la temperatura máxima.

## Página 31 — PPTC: principio físico

Fusible rearmable de polímero no conductor con partículas de carbón. En estado cristalino frío, las partículas se tocan y R es de mΩ; al calentarse, el polímero se dilata/pasa a amorfo, separa las partículas y R sube bruscamente. Una corriente de fuga mantiene el estado caliente hasta retirar energía; al enfriar, retorna a baja R.

## Página 32 — Formatos de PPTC

Fotos de discos radiales, chips SMD, láminas, encapsulados planos y dispositivos para batería. La diversidad ilustra que el principio térmico existe en montajes through-hole, SMD y conjuntos de alta corriente.

## Página 33 — Nombres comerciales

Según fabricante: Polyswitch, PolyTron, Polyfuse, PPTC (polymeric positive temperature coefficient), PTC Resettable Fuse, Everfuse y Multifuse.

## Página 34 — Conexión del PPTC

Como un fusible, va **en serie** con la carga. El esquema es fuente V → `Rs` (PPTC) → `RL`; la misma corriente I atraviesa ambos y, al disparar, la caída se traslada a Rs limitando la corriente.

## Página 35 — Curva R-temperatura y corrientes

Eje Y log R; eje X temperatura. Entre puntos 1–2 R es baja; al llegar al punto 3, R aumenta varios órdenes hasta punto 4. `IHOLD` garantiza no disparo; `ITRIP` lleva al punto 3 y garantiza estado resistivo. Calor ambiente o de componentes vecinos también puede disparar, por lo que importa la ubicación física.

## Página 36 — Derating de IHOLD e ITRIP

Ambas corrientes disminuyen con temperatura (−40 a 85 °C). En porcentaje nominal: ITRIP baja de ≈250 a ≈85 %; IHOLD, de ≈145 a ≈45 %. Región B bajo IHOLD: permanece conductor; región A sobre ITRIP: dispara; región C intermedia: resultado no garantizado.

## Página 37 — Especificaciones RUEF: límites eléctricos

`IH`: hold máximo al aire a 20 °C; `IT`: trip a 20 °C; `VMAX`: tensión permanente; `IMAX`: falla máxima ya disparado. RUEF090: IH 0,90 A, IT 1,80 A, 30 Vdc/30 Vac rms, IMAX 100 Adc/70 Aac. RUEF110: 1,10 A, 2,20 A y los mismos límites de tensión/corriente de falla.

## Página 38 — Especificaciones RUEF: térmica y resistencia

`PDtyp`: disipación disparado a 20 °C; max time-to-trip se mide a la corriente indicada y con 80 % de Vin sobre PPTC; más corriente→menos tiempo. `RMIN/RMAX`: límites iniciales a 20 °C; `R1MAX`: máximo una hora después de disparo/soldadura; lead size en mm²/AWG. Filas mostradas: 0,60 W, 4,50 A/5,9 s, 0,070/0,120/0,22 Ω, 0,205 mm²/AWG24; y 0,70 W, 5,50 A/6,6 s, 0,070/0,100/0,17 Ω, mismo terminal.

## Página 39 — Histéresis térmica

Tras disparo o soldadura, R puede tardar horas-años en acercarse a su valor inicial y se asume que no vuelve exactamente; no es acumulativo. En gráfico log R (1–10000 Ω) versus tiempo (0,1–10000 s), R cae rápidamente desde >1000 Ω a pocos Ω y luego muy lento. `R1MAX` limita la máxima resistencia posterior, por encima del rango inicial.

## Página 40 — Recuperación según potencia

Curvas R logarítmica versus 0–120 s para RXE017 (0,59 W), RXE185 (2,72 W), RUE090 (0,74 W), RXE375 (3,98 W), RUE400 (2,67 W) y RUE900 (4,05 W). Todas caen rápido al inicio y asintóticamente; mayor potencia suele recuperar antes/a menor R. Menor temperatura ambiente también acorta recuperación.

## Página 41 — Recuperación y cobre de PCB

PPTC SMD con pista de 0,010″ (`PD=0,43 W`) frente a 0,060″ (`PD=0,68 W`). La pista ancha disipa mejor: R cae más rápido y queda algo menor. Ambas bajan desde cientos de Ω a ≈1 Ω en 2–3 s y a ≈0,35–0,45 Ω hacia 30 s.

## Página 42 — Tiempo de disparo

Gráfico log-log tiempo (0,01–100 s) versus corriente de falla (1–100 A): más corriente produce disparo más rápido. Series A–M: RUEF090, 110, 135, 160, 185, 250, 300, 400, 500, 600, 700, 800 y 900. Las curvas de modelos de mayor corriente se desplazan a la derecha; por eso no basta un único “tiempo de fusible”.

## Página 43 — Resistencia versus temperatura

R normalizada a 20 °C para RUE090, RUE600 y RUE250. Parte en ≈1 a 20 °C y crece convexamente: ≈1,1 a 40 °C, ≈1,2–1,23 a 55 °C y hasta 1,38–1,45 a 70–72 °C. En estado no disparado puede variar hasta 45 % entre 15 y 75 °C.

## Página 44 — Rango comercial

IH: 10 mA–21 A; IT: 80 mA–40 A; VMAX hasta 250 V; IMAX 1–100 A; tiempo de disparo 8 ms–60 s; RMIN 1,6 mΩ–18 Ω; R1MAX 4,4 mΩ–290 Ω. Son rangos de familia, no simultáneos en un mismo modelo.

## Página 45 — Ejemplo BD540-30 de 40 A

PPTC Littelfuse BD540-30: 16 Vdc máx, 100 A máx. A 25 °C, R=0,0016–0,0044 Ω; disparo máx 13 s a 120 A; IT=40 A; IH=21 A; disipación disparado típica 6,2 W a 20 °C/14 V. La foto muestra carcasa verde de alta corriente con terminales planos.

## Página 46 — Identificación en placas

Dos fotos marcan PPTC SMD montados cerca de entradas/conectores; a la derecha aparecen los encapsulados aislados. Pueden parecer resistores/fusibles chip y llevar códigos como `160` o `X02`; su ubicación en serie con la alimentación ayuda a identificarlos.

## Página 47 — Curva de la bañera

Tasa de fallas versus tiempo: mortalidad infantil decreciente (Weibull), vida útil aproximadamente constante (exponencial) y desgaste creciente final (Weibull). La suma forma la “bañera”; los ítems débiles fallan temprano y los buenos por desgaste al final.

## Página 48 — Comentarios finales sobre PPTC

Protegen eventos inusuales, no transitorios repetitivos propios de snubbers; la activación permanente degrada. Aplicación típica: sobreconsumo en USB/cargadores. Como se dilatan, necesitan volumen libre, incluso si la placa se encapsula en epoxi. No cortan conexión galvánica y no sirven cuando la seguridad exige aislamiento; a veces se agrega fusible convencional en serie.

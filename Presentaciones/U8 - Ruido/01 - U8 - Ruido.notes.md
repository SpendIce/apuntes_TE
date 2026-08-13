# Unidad 8 — Reducción del ruido por interferencia electromagnética

Apuntes página por página de `01 - U8 - Ruido.pdf`. Se preservan las relaciones espaciales de esquemas, el sentido de corrientes, las conclusiones de curvas y los datos visibles en tablas y fotografías. Cuando una imagen sólo ilustra una familia de productos, se explicita su función en lugar de inferir modelos no legibles.

## Página 1 — Portada

Presentación de Tecnología Electrónica sobre **reducción del ruido por interferencia electromagnética (EMI)**, Facultad de Ingeniería del Ejército. Docentes: Prof. Ing. Alejandro Blasco e Ing. Juan Dominici.

## Página 2 — Alcance y clasificación del ruido EMI

La clase trata el ruido producido por variaciones rápidas de tensión o corriente, que se propagan electromagnéticamente e inducen tensiones/corrientes en cables y circuitos. Fuentes típicas: motores, maquinaria industrial, red eléctrica y equipos electrónicos. Se distinguen dos formas de recepción: **modo diferencial** y **modo común**.

## Página 3 — Ruido en modo diferencial

El ruido se suma a la señal **entre el conductor de ida y el retorno**; su generador queda dentro del lazo de circulación de la señal. Las flechas muestran señal y ruido recorriendo sentidos opuestos en ida/retorno, sin usar el plano de tierra. Por eso, toda mitigación debe actuar entre esos dos conductores.

## Página 4 — Filtro LC para modo diferencial

El filtro se inserta dentro del lazo: una inductancia `L` en serie con la ida y un capacitor `C` entre ida y retorno. `L` ofrece impedancia al componente de alta frecuencia y `C` lo deriva al retorno; el plano de tierra no forma parte del filtrado diferencial.

## Página 5 — Ruido en modo común y retorno por tierra

El generador de ruido está fuera del lazo útil. Mediante capacitancias parásitas, induce corriente en **ambos conductores en el mismo sentido**; el retorno se cierra por el plano de tierra y por la capacitancia parásita de la carga. El par de señal se comporta, para este ruido, como un único conductor.

## Página 6 — Referencias del ruido en modo común

Las flechas rojas remarcan que las dos vías transportan ruido con igual polaridad hacia la carga y que ambas se referencian respecto de tierra. La diferencia esencial frente al modo diferencial no es la fuente concreta, sino el camino de cierre: conductores juntos contra plano de tierra.

## Página 7 — Filtros LC simples para modo común

Un filtrado directo requiere una `L` serie en **cada** conductor y un `C` desde cada línea a tierra. Así se bloquean las corrientes comunes y se les da retorno capacitivo al plano. El inconveniente es que inductancias independientes también afectan la señal normal.

## Página 8 — Choque de modo común

Dos devanados comparten un núcleo de ferrite. En modo común, las corrientes circulan en igual sentido y sus campos `B` se suman: la inductancia es alta y atenúa ruido. En modo normal/diferencial, las corrientes son opuestas y los campos se cancelan: queda sólo una inductancia equivalente pequeña, próxima a núcleo de aire. El símbolo muestra los devanados acoplados y su polaridad.

## Página 9 — Preservación de la señal con el choque

Comparación temporal: dos inductores normales redondean los flancos de una señal cuadrada; el choque de modo común conserva la forma de la señal porque las corrientes diferenciales no magnetizan netamente el núcleo. Se usa también en datos, telefonía y video.

## Página 10 — Ejemplo telefónico

Esquema de una línea telefónica con choque bifilar: cada hilo atraviesa un devanado del mismo núcleo. Capacitores con tensión nominal indicada de **250 V** conectan el conjunto al filtrado/retorno. La disposición atenúa el componente común sin degradar la conversación diferencial.

## Página 11 — Formatos físicos de choques

Fotografías de choques de modo común toroidales, de núcleo partido, encapsulados y SMD. Aunque cambie el encapsulado, todos implementan dos conductores acoplados magnéticamente para sumar flujo común y cancelar flujo diferencial.

## Página 12 — Filtros de línea comerciales

Ejemplos de módulos EMI para entrada de red, uno encapsulado y otro integrado con conector. Estos filtros combinan elementos para ruido diferencial ya presente en la alimentación y para ruido común inducido simultáneamente en fase y neutro.

## Página 13 — Anatomía de un filtro monofásico de 220 Vca

El esquema separa funciones por color. En rojo: capacitores entre fase y neutro y una etapa serie, destinados al modo diferencial. En azul: choque acoplado y capacitores desde cada línea a `GND`, destinados al modo común. Cerca de la salida suelen usarse capacitores de tres terminales **X2Y**. La carga recibe fase y neutro después de ambas barreras.

## Página 14 — Filtros monofásico y trifásico

En el modelo monofásico LF-220/220P/230/230P, los elementos encerrados en rojo cruzan o actúan entre las dos líneas; los azules forman el choque y la derivación común a tierra (`E`). En el trifásico, capacitores entre fases y redes resistivas se marcan como diferenciales; el choque de tres devanados y capacitores de cada fase a tierra son comunes. La topología se replica por conductor, no se reduce a “poner un capacitor”.

## Página 15 — Construcción del capacitor X2Y

El X2Y integra electrodos intercalados simétricos: dos terminales de paso (`A` y `B`) y dos conexiones de tierra (`G1`, `G2`). El dibujo equivale a dos capacidades simétricas hacia tierra dentro de un único cuerpo y con trayectos de corriente opuestos, reduciendo inductancia parásita y desbalance.

## Página 16 — Respuesta de capacitor estándar frente a X2Y

Gráfico `S21 (dB)` vs frecuencia logarítmica `0,01–10 000 MHz`. El capacitor estándar (rojo) tiene resonancia propia cerca de **17 MHz** y ESL indicada de **880 pH**. El X2Y con dos tierras (azul oscuro) alcanza una atenuación más profunda, resonancia cerca de **34 MHz** y ESL de **110 pH**; con una sola tierra (violeta) mejora menos. Conclusión: la geometría y el retorno doble amplían la supresión útil, especialmente a alta frecuencia.

## Página 17 — X2Y en la entrada de un operacional

Un DA8221 recibe una señal balanceada. El X2Y se coloca inmediatamente antes de las entradas: sus terminales de paso continúan las dos líneas y el terminal común deriva interferencia simétrica. Resistencias de entrada aproximadas de `4,02 kΩ`, capacitores de `10 nF` y desacoples de `0,1 µF` completan el filtro y la alimentación ±`Vs`.

## Página 18 — Bead de ferrite en cable de señal

El cable pasa por una ferrite. Corrientes normales de señal (negro) son opuestas y sus campos se cancelan; corrientes de ruido común (rojo) tienen igual sentido y sus campos se suman en el núcleo. La ferrite, por tanto, presenta impedancia al ruido sin modificar idealmente la señal diferencial.

## Página 19 — Ferrites comerciales para cables

Fotos de núcleos partidos con broche y cilindros moldeados sobre cables. Los partidos permiten agregar filtrado sin cortar el cable; los integrados se montan durante fabricación. Todos buscan aumentar impedancia común a altas frecuencias.

## Página 20 — Vueltas y geometrías de ferrite

Se muestran toroides con varias vueltas, cilindros, anillos y núcleos partidos. Más vueltas elevan la inductancia/impedancia pero también parásitos; un paso recto ofrece menor inductancia y sirve a otra banda. La geometría se elige según frecuencia de corte y corriente.

## Página 21 — Concepto de línea balanceada

La señal se divide en dos versiones invertidas, mediante un driver diferencial (ejemplo AD8138 con resistencias de `499 Ω`) o transformador. Viajan por “hot” y “cold”, más tierra; el receptor invierte una y suma. El ruido común captado por ambas líneas queda con igual polaridad y se cancela en la resta. Aplicación típica: micrófono a preamplificador/consola.

## Página 22 — Flujo completo de cancelación balanceada

El transmisor genera dos señales opuestas. El ruido azul entra con igual signo en ambas. El receptor invierte una rama: la señal útil queda alineada para sumarse y el ruido queda opuesto para anularse. El esquema inferior expresa algebraicamente: `(s+n) - (-s+n) = 2s`.

## Página 23 — Señal original de 1 V pico

Simulación de una senoide de **1 V pico**: la gráfica recorre aproximadamente `+1 V` a `-1 V`. Un operacional genera la señal inicial; esta es la referencia para comparar las etapas balanceadas siguientes.

## Página 24 — Generación de las dos fases

Un operacional con resistencias de aproximadamente `15 kΩ` produce una copia invertida. La gráfica muestra dos senoidales de igual amplitud, una roja y una azul, separadas **180°** y limitadas a aproximadamente `±1 V`.

## Página 25 — Ruido común agregado durante la transmisión

Sobre ambas senoidales se superpone el mismo ruido de alta frecuencia, visible como rizado con igual orientación. El receptor usa dos entradas operacionales; el punto visual clave es que el ruido no cambia de polaridad entre conductores aunque las señales útiles sí.

## Página 26 — Inversión en recepción

Una de las ramas pasa por un inversor. En la gráfica, las señales útiles quedan coincidentes, mientras los rizos de ruido quedan enfrentados. Esta etapa prepara la suma que conserva señal y elimina interferencia común.

## Página 27 — Suma y resultado

El sumador operacional combina las dos ramas. La salida es una senoide limpia de **2 V pico**: se duplica la señal original porque se suman dos copias coherentes, mientras el ruido común se cancela por tener signos opuestos tras la inversión.

## Página 28 — Par trenzado

Cada torsión invierte el área y orientación del pequeño bucle. Las corrientes inducidas en bucles sucesivos tienen igual magnitud y sentido opuesto, por lo que tienden a cancelarse; además, el trenzado reduce el área encerrada y, con ella, el flujo acoplado.

## Página 29 — Lazo de tierra por conexión doble

Dos equipos unen sus carcasas por tierra y, además, conectan el blindaje en ambos extremos. Se forma un lazo amplio por tierra; una tensión común `VCM` impulsa corriente por ese lazo y aparece ruido común sobre la interconexión. La conexión de blindaje doble es incorrecta en este escenario.

## Página 30 — Corrientes desbalanceadas y conexión correcta

Arriba, el retorno adicional por tierra hace `i1 ≠ i2`, genera campo neto (`B ≠ 0`) y acopla ruido. Abajo, al referenciar tierra en un único punto, las corrientes de ida y retorno quedan balanceadas (`i1 = i2`) y el campo externo idealmente se anula (`B = 0`).

## Página 31 — Blindaje no usado como retorno múltiple

El dibujo superior tachado conecta blindaje y retorno de modo que aparece un segundo camino y un lazo. El inferior conecta la referencia de tensión en un solo punto y deja el blindaje sin cierre distante, evitando que circule corriente de tierra por él.

## Página 32 — Blindaje como retorno y conectores intermedios

Si el retorno viaja por el blindaje, su unión a tierra se realiza una sola vez, en la referencia de la señal. Si el blindaje se interrumpe por conectores, todos los tramos deben mantener continuidad entre sí, pero sin crear nuevas conexiones a tierra.

## Página 33 — Dos ubicaciones válidas para la tierra única

La conexión única puede estar en la fuente/transductor o en el equipo de medida/adquisición. Ambos esquemas son aceptables si sólo uno de los extremos une la pantalla con tierra; la elección depende de dónde se fija la referencia de señal.

## Página 34 — Separación galvánica entre etapas

Cuando no puede evitarse más de una tierra o el entorno es muy ruidoso, se intercala un amplificador de aislamiento y alimentaciones independientes o aisladas por transformador. El blindaje se conecta del lado del transductor/referencia; en el lado aislado **no** se une a la carcasa. La barrera elimina el camino conductivo que cerraría el lazo.

## Página 35 — Aislamiento analógico magnético AD202/AD204

Familia de amplificadores aislados por transformador/acople inductivo. El material destaca **ancho de banda de 5 kHz**, cuatro canales por pulgada, encapsulado pequeño, alta CMR, baja no linealidad y alimentación aislada interna; aplicaciones: adquisición multicanal, medición de corriente, control de motores y proceso, instrumentación y alto voltaje.

## Página 36 — Arquitectura interna del aislador magnético

La entrada y realimentación están en el lado aislado. Un modulador convierte la señal analógica, la cruza magnéticamente, y un demodulador reconstruye la salida. Un oscilador de **25 kHz** y transformadores transfieren también potencia hacia reguladores aislados de aproximadamente `±7,5 V`; la realimentación cierra el lazo para precisión, no existe continuidad galvánica.

## Página 37 — CMR del AD202

Gráfico de rechazo de modo común `CMR (dB)` frente a frecuencia `10 Hz–5 kHz`, para ganancias `G=1` (trazos) y `G=100` (líneas) y resistencias de salida común `RLO=0 Ω`, `500 Ω` y `10 kΩ`. El CMR cae al aumentar frecuencia y `RLO`; el mejor caso (`G=1`, `RLO=0`) baja de ~`160 dB` a ~`115 dB`, mientras los casos de `10 kΩ` terminan cerca de `60 dB`. La impedancia del retorno degrada fuertemente el aislamiento efectivo.

## Página 38 — Carga de salida, linealidad y ganancia

Curvas AD202/AD204 frente a carga de salida `0–1 MΩ`: no linealidad (eje izquierdo, `%`), cambio de ganancia (eje derecho, `%`) y coeficiente térmico (eje derecho, `ppm/°C`). Todas empeoran abruptamente por debajo de ~`0,1–0,2 MΩ` y se estabilizan al aumentar la resistencia. Conclusión: una carga de alta impedancia conserva precisión; el AD204 presenta menor no linealidad.

## Página 39 — Aislador capacitivo ISO122

Ficha del amplificador de aislamiento Burr-Brown ISO122: barrera ensayada al 100 %, tensión nominal indicada de `1500 Vrms`, ancho de banda `50 kHz`, alta IMR/CMR y operación bipolar de hasta `±10 V`, en DIP-16 o SOIC-28. Aplicaciones: transductores, lazos `4–20 mA`, control industrial, ECG, monitoreo de potencia y adquisición.

## Página 40 — Respuesta y encapsulado del ISO122

Se muestra el integrado y su pinout separado en lados de entrada/salida, cada uno con alimentación y tierra propias. Datos temporales: ancho de banda de pequeña señal **50 kHz**, tiempo de establecimiento de gran señal ~`2 µs`, subida ~`50 µs`, establecimiento al `0,1 %` ~`50 µs`, al `0,01 %` ~`350 µs` y recuperación de sobrecarga ~`150 µs`.

## Página 41 — Barrera capacitiva del ISO122

Diagrama interno simétrico: amplificadores `A1` y `A2` quedan a lados de una barrera formada por capacitores del orden de `1 pF`; redes de sensado (~`200 kΩ`, `150 pF`, corrientes indicadas de `200 µA`) modulan y reconstruyen la señal. `Gnd1` y `Gnd2`, y sus alimentaciones, permanecen separadas: el dato cruza por desplazamiento capacitivo, no por conducción.

## Página 42 — Respuesta temporal del aislador capacitivo

Cuatro oscilogramas comparan entrada/salida: seno a `2 kHz`, seno a `20 kHz`, escalón lento y escalón rápido. La salida sigue la senoide con pequeño desfase; al acercarse a la banda útil aumenta la diferencia. Los escalones muestran tiempo de subida y establecimiento finitos, evidenciando que la barrera no reproduce instantáneamente transitorios.

## Página 43 — Aislador SiO₂ AMC1200-Q1

Amplificador diferencial aislado por barrera capacitiva de dióxido de silicio, con **60 kHz** de ancho de banda y aislamiento certificado hasta `4000 Vpeak`. Datos destacados: no linealidad máx. `0,075 %`, offset máx. `1,5 mV`, ruido típico `3,1 mVrms`, corriente del lado alto máx. `8 mA` y CMR ~`108 dB`. La salida balanceada mejora inmunidad y evita que la alta tensión común alcance la electrónica de control.

## Página 44 — Entradas y salidas diferenciales del AMC1200

Bloque con `VINP/VINN` en el dominio `VDD1/GND1` y `VOUTP/VOUTN` en `VDD2/GND2`, separados por la barrera. Las formas de onda ilustran una pequeña señal diferencial de entrada superpuesta a varios voltios de modo común y dos salidas complementarias centradas alrededor de un nivel común; la información útil es su diferencia.

## Página 45 — Implantación de la barrera en PCB

Vista superior del AMC1200/AMC1200B: la zona del lado alto y la del controlador se mantienen separadas por un área libre (*clearance area*). El cobre, pistas y vías no deben atravesar esa franja salvo los pines del encapsulado; el objetivo es conservar distancia de fuga y aislamiento físico.

## Página 46 — CMR y respuesta de escalón del AMC1200

El gráfico de CMR se mantiene alrededor de `110 dB` a baja frecuencia y comienza a caer al aumentar la frecuencia de entrada. El escalón de escala completa muestra dos salidas complementarias: una sube y otra baja, con transición del orden de microsegundos (`2 µs/div`) y amplitudes indicadas de cientos de mV por división.

## Página 47 — Transferencia y no linealidad del AMC1200

`VOUTP` decrece y `VOUTN` crece casi linealmente cuando `VIN` recorre aproximadamente `-250 a +250 mV`; se cruzan cerca de cero. La no linealidad se mantiene en una banda estrecha, del orden de centésimas de porcentaje, y se comparan alimentaciones de salida `VDD2=3 V` y `5 V`.

## Página 48 — Aislamiento analógico óptico de 100 kHz

Familias ACPL-785E/HCPL-7850/7851/5962-97557, con **100 kHz** de ancho de banda, CMR `8 kV/µs` a `VCM=1000 V`, tolerancia de ganancia `5 %`, no linealidad `0,1 %` y bajo offset. El pinout separa `VDD1/GND1` y `VDD2/GND2`, con blindaje interno entre LED/fotodetector y salida diferencial.

## Página 49 — Optoacoplador lineal LOC110

Optoacoplador analógico con LED infrarrojo y dos fotodiodos, ancho de banda **>200 kHz**, linealidad servo `0,01 %` y THD típico `-87 dB`. Un fotodiodo realimenta el LED para compensar su no linealidad y deriva térmica; el segundo entrega una señal aislada proporcional a la corriente óptica controlada.

## Página 50 — Lazo servo con doble fotodiodo

El circuito usa un operacional de entrada para regular la corriente del LED según el primer fotodiodo (realimentación marcada). El segundo fotodiodo, al otro lado de la barrera punteada, alimenta otro operacional y `R4` para reconstruir `Vout`. Capacitores de `20 pF` y resistencias ajustan estabilidad y ganancia.

## Página 51 — Linealidad del aislamiento óptico

Gráfico `VOUT` frente a `VIN`: recta desde `(0 V, 0 V)` hasta aproximadamente `(2 V, 4 V)`. La pendiente cercana a `2 V/V` y ausencia visual de curvatura ilustran la linealización lograda por el fotodiodo de realimentación.

## Página 52 — Aislador digital magnético ADuM52xx

ADuM5210/5211/5212: dos canales digitales aislados y convertidor CC-CC aislado integrado (*isoPower*). Datos: hasta **100 Mbps**, salida regulada `3,15–5,25 V`, hasta `150 mW`, SPI hasta `15 MHz`, inmunidad a transitorios comunes `>25 kV/µs` y aislamiento `2500 Vrms` por 1 min. El encapsulado separa tierras primaria y aislada.

## Página 53 — Microtransformadores sobre silicio

Microfotografía del chip con una bobina central de potencia (**power coil**) y dos bobinas laterales de datos (**data coils**). La separación física muestra que energía y bits cruzan por acople magnético en canales distintos.

## Página 54 — Transceptor RS-232 aislado ADM3251E

Integra aislamiento de datos y fuente CC-CC aislada. Especifica `2,5 kV`, velocidad **460 kbps**, compatibilidad EIA/TIA-232E, protección ESD `±8 kV` por contacto/`±15 kV` por aire e inmunidad común `>25 kV/µs`. El bloque funcional ubica codificador, transformadores y decodificador entre `GND` y `GNDISO`.

## Página 55 — Pinout del ADM3251E

Encapsulado de 20 pines: lado lógico con `VCC`, `GND`, `ROUT`, `TIN`; lado aislado con `VISO`, bomba de carga (`C1±`, `C2±`, `V+`, `V−`), `TOUT`, `RIN` y `GNDISO`. La distribución física conserva la separación de dominios.

## Página 56 — Conexión de RS-232 aislada a microcontrolador

Esquema completo entre microcontrolador y ADM3251E: `Tx/Rx` cruzan el aislador, cada lado lleva desacoples de `0,1 µF`, y la bomba de carga usa capacitores del orden de `1 µF` (tantalio, `16 V`). `GND3` y `GND5` no se unen; esa separación es el objetivo eléctrico del circuito.

## Página 57 — Enlace digital por fibra plástica

Transmisor LED rojo IF-E99B, cable POF y receptor convierten señal eléctrica→óptica→eléctrica sin conductor entre extremos. Pico óptico ~`650 nm`, núcleo plástico de `1000 µm`, enlaces de más de **75 m** a **156 Mbps** con detector IF-D98 y ancho analógico que permite modulación por encima de `70 MHz`.

## Página 58 — Preparación del extremo de fibra

Fotografía de una herramienta/cortador sujetando fibra plástica y un pequeño tramo seccionado. La terminación exige un corte limpio y perpendicular para acoplar luz al emisor/receptor con baja pérdida.

## Página 59 — Conectores para fibra plástica

Ejemplos de acoples simples, roscados, bayoneta y conectores dobles. Las fotos muestran alineación mecánica del núcleo y alivio de tensión; el conector no introduce continuidad eléctrica.

## Página 60 — Montaje del conector óptico

Esquema de inserción: la fibra atraviesa el cuerpo del conector hasta quedar alineada con LED/lente en el inserto. Se muestran múltiples receptáculos para PCB, rectos y acodados, que fijan posición y repetibilidad del acople.

## Página 61 — Módulo de interfaz óptica

Placa con dos conectores ópticos y electrónica de conversión, junto a un cable dúplex terminado. Ilustra una implementación práctica de canal bidireccional aislado: dos fibras separan transmisión y recepción.

## Página 62 — Emisor IF-E99B y encapsulado

Vistas del conector roscado y dibujo dimensional/circuito del LED. Se reiteran enlaces de más de `75 m` a `156 Mbps` sobre POF de `1000 µm` y modulación directa de RF >`70 MHz`; la mecánica asegura alineación sin un conector óptico complejo.

## Página 63 — Aislamiento en control de motor trifásico

El microcontrolador de baja tensión intercambia `PWM` y fallas con la lógica de compuertas mediante enlaces ópticos `TX/RX`. Del lado alto, un CC-CC aislado alimenta el driver de seis IGBT que conmuta una carga trifásica. La barrera separa interfaz humana/control de la etapa de potencia peligrosa.

## Página 64 — Cables POF simples y dúplex

Fotos de fibra plástica individual negra y cable dúplex naranja; las secciones muestran núcleo/revestimiento y dos fibras paralelas. El dúplex permite dos sentidos o dos canales conservando aislamiento galvánico.

## Página 65 — Cubiertas reforzadas para POF

Dos cables rojos con capas de protección y secciones circular simple/múltiple; iconos señalan prestaciones ambientales como resistencia UV y al fuego. El contenido visual enfatiza que la fibra puede recibir armadura y cubierta industrial sin perder su función aislante.

## Página 66 — Cables ópticos multifibra

Secciones de cables con varios tubos/fibras coloreadas, relleno y cubierta exterior, en variantes de distinta densidad. Son soluciones para agrupar múltiples canales ópticamente aislados en un único tendido.

## Página 67 — Calidad de la cara óptica

Dos macrofotografías de extremos de fibra: una terminación rugosa/deformada y otra circular y pulida. Una cara plana y limpia mejora el acople; defectos o suciedad dispersan luz y elevan pérdidas.

## Página 68 — Electrónica interna de un equipo óptico

Fotografía del interior de un instrumento con cuatro canales repetidos y conectores de panel. Cada canal posee su propia placa de acondicionamiento/conversión, mostrando una arquitectura modular.

## Página 69 — Panel de instrumento de medición

Frente rotulado “medidor de velocidad de detonación” con cuatro entradas numeradas `1–4`, cableadas mediante conectores coaxiales/ópticos del banco. La imagen vincula la técnica de aislamiento con instrumentación de eventos rápidos.

## Página 70 — Equipo en operación

Fotografía del mismo panel con los cuatro canales conectados y cables descendiendo del instrumento. Documenta la disposición real de adquisición multicanal, no agrega una topología distinta.

## Página 71 — Retornos en estrella

Fuente, fuente de alimentación, etapas `1…n` y carga comparten un **único punto** de retorno en el impreso/equipo. Todos los retornos confluyen allí para evitar áreas de lazo y tensiones comunes creadas por corrientes de otras etapas.

## Página 72 — Desacople individual de integrados

Cada `IC` debe recibir alimentación filtrada localmente con capacitor de baja ESL: uno solo, dos en paralelo o red compuesta con inductor/ferrite y capacitor de tres terminales. El diagrama contrasta capacitor independiente, paralelo y filtro compuesto; los componentes se colocan entre el cableado de fuente y el pin del integrado, con retorno corto.

## Página 73 — El desacople de 0,1 µF no es una receta universal

Se recuerda la práctica de poner al menos `0,1 µF` cerámico en cada alimentación, a veces en paralelo con otro mayor para baja frecuencia. La advertencia central es que valor, ESL, proximidad e interacción entre capacitores importan: sumar componentes sin analizar su modelo real puede empeorar la impedancia.

## Página 74 — Ubicación física del desacople

El capacitor debe quedar lo más próximo posible a `VDD` y `GND`. Las pistas entre IC y capacitor deben ser **cortas y anchas**, y se prefieren MLCC de baja ESL. Los dos dibujos muestran alimentación entrando desde derecha o izquierda, pero siempre atravesando primero el nodo desacoplado.

## Página 75 — Origen de la antirresonancia

Dos capacitores reales en paralelo (`1 µF` y `1 kpF`, es decir `1000 pF`) incluyen `ESL` y `ESR`. Gráfico de impedancia `0,01–10 Ω` vs `1–1000 MHz`: cada uno tiene su autorresonancia, pero entre ambas aparece un **pico de antirresonancia** por interacción inductivo-capacitiva. Valores ilustrativos: ESL ~`0,6 nH`; ESR ~`10 mΩ` para `1 µF` y ~`60 mΩ` para `1000 pF`.

## Página 76 — Lectura por regiones de la impedancia paralela

La curva roja cae hasta la autorresonancia del `1 µF` cerca de `10 MHz`, sube a un pico de varios ohmios alrededor de `100–200 MHz`, vuelve a caer por la resonancia del `1000 pF` y luego crece inductivamente. Las flechas verdes delimitan las regiones dominadas por cada componente. El pico es una banda donde el “desacople extra” filtra peor.

## Página 77 — Diferencia de valores mayor que 10:1

Ejemplo `10 µF` en paralelo con `1000 pF`, excitado por pulsos indicados `1 µs/10 ns`. En el modelo ideal las impedancias se cruzan suavemente; con ESR/ESL reales, la curva verde genera un pico de antirresonancia al agregar el capacitor pequeño. Una separación de cuatro órdenes de magnitud deja resonancias demasiado alejadas.

## Página 78 — Valores dentro de una década

Con `10 µF` y `1 µF`, diferencia `10:1`, la curva verde ya no exhibe un pico pronunciado. Sus resonancias se solapan y la impedancia combinada mantiene una transición descendente útil. Regla práctica presentada: capacitores paralelos adyacentes no deberían diferir más de diez veces.

## Página 79 — Mitigación 1 y 2 de antirresonancia

Dos estrategias de layout: (1) cadena de valores en paralelo donde cada salto sea ≤`10×`; (2) varios capacitores **del mismo valor**, agregando unidades si falta desempeño. Los dibujos ubican la batería entre fuente de ruido (IC), alimentación y tierra, con pistas compactas.

## Página 80 — Mitigación 3 y 4

Alternativas: (3) insertar una bead de ferrite en serie entre grupos de capacitores para desacoplar sus resonancias; (4) usar un capacitor de tres terminales, que fuerza corriente a través del componente y reduce ESL del retorno. El capacitor X2Y/3-terminal queda junto al IC y con tierra directa.

## Página 81 — Modelo de bead de ferrite

Se muestran bead axial y SMD. El núcleo rodea el conductor; su equivalente incluye inductancia y pérdidas resistivas dependientes de frecuencia, además de capacitancias parásitas. A diferencia de una inductancia ideal, la ferrite disipa energía EMI, pero su encapsulado y montaje también importan.

## Página 82 — Medición: valores muy distintos y separación física

Comparación por analizador de espectro/osciloscopio: (1) un MLCC de `1 µF` da mejora leve sin antirresonancia; (2) `1 µF + 1000 pF` separados `1 mm` crean antirresonancia; (3) los mismos separados `6 mm` dan el **peor** resultado. La pista extra agrega inductancia, desplaza el pico y aumenta su influencia.

## Página 83 — Medición: iguales o escalonados correctamente

Caso 1: `1 µF` de referencia. Caso 2: dos `0,47 µF` a `1 mm`, igual valor, sin antirresonancia. Caso 3: cuatro MLCC a `1 mm` (`1 µF + 0,1 µF + 0,01 µF + 1000 pF = 1,111 µF`), con saltos ≤`10×`, ofrece el mejor resultado; el rizado cae al aumentar capacitores bien coordinados.

## Página 84 — Medición: baja ESL y tres terminales

Caso 1: MLCC estándar `1 µF`. Caso 2: `1 µF` de baja ESL, sin antirresonancia y con mejor supresión. Caso 3: capacitor de tres terminales `1 µF`, que reduce marcadamente ruido y rizado del lado de salida: es el mejor de los analizados. Igual capacitancia no implica igual desempeño.

## Página 85 — Aplicación X2Y en FPGA SerDes

Caso de estudio: bypass de un FPGA Altera Stratix II GX SerDes con capacitores X2Y. La propuesta promete diseño simplificado y mejor desempeño; las fotos ubican componentes X2Y alrededor de una placa de alta velocidad.

## Página 86 — Comparación visual de PCB MLCC y X2Y

Dos fotografías de la misma zona de FPGA: el diseño MLCC distribuye muchos capacitores pequeños; el diseño X2Y usa menos componentes alrededor del encapsulado. La reducción proviene de cada X2Y simétrico sustituyendo varias rutas de bypass, no de omitir desacople.

## Página 87 — Red de bypass de referencia

Esquemático del diseño Altera: **20** capacitores de bypass de alta frecuencia en una red y **18** en otra, total **38** encapsulados 0402. Las ramas conectan múltiples pines/plano a tierra, evidenciando complejidad y parásitos de distribución.

## Página 88 — Red de bypass modificada con X2Y

La alternativa usa **6 + 7 = 13 X2Y** para reemplazar los 38 capacitores 0402. Cada componente atiende pares/simetrías de alimentación; el objetivo es reducir cantidad y conexiones manteniendo o mejorando la impedancia.

## Página 89 — Comparación de impedancia

Gráfico `1 mΩ–100 Ω` vs `1 MHz–10 GHz`. En `20–100 MHz`, **7 X2Y** distribuidos logran impedancia `2–3×` menor que **20 capacitores 0402** concentrados alrededor del IC; se indica >`2,5:1` menos resonancias de alta frecuencia. La referencia muestra picos mayores por conexiones al plano y agrupamiento.

## Página 90 — Diagrama de ojo a 3,125 Gbps

PRBS23 durante 1 minuto: diseño X2Y frente a referencia. El X2Y reduce jitter pico a pico de **49 ps a 32 ps** (>`34 %`) y aumenta amplitud de ojo de **820 mVpp a 870 mVpp** (~`5 %`). Un ojo más ancho/alto implica más margen temporal y de tensión.

## Página 91 — Evitar ángulos agudos en PCB

El campo de una corriente se concentra alrededor de la pista. Las esquinas agudas y entrantes están tachadas porque producen discontinuidad de impedancia, concentración de corriente/campo y mayor irradiación. El trazado inferior reemplaza vértices abruptos por transiciones redondeadas/suaves.

## Página 92 — Anillo de guarda de tierra

En una placa de cuatro capas, una pista periférica abierta deja que el campo se extienda fuera del borde (caso tachado). Rodear la placa con un **anillo de tierra** cerrado y bien unido proporciona un retorno próximo y contiene el campo; el dibujo inferior muestra el guard ring envolviendo las pistas.

## Página 93 — Blindaje ferromagnético

Una bobina rodeada por material de **alta permeabilidad** desvía/absorbe el flujo magnético. Las líneas de campo se cierran preferentemente dentro del escudo en lugar de expandirse al exterior; sirve especialmente para campos magnéticos de baja frecuencia.

## Página 94 — Blindaje conductivo y corrientes inducidas

Una capa de alta conductividad sometida a campo variable desarrolla corrientes de circulación (Foucault). Esas corrientes generan un campo de reacción opuesto al inductor; la superposición reduce el campo total fuera del blindaje. El mecanismo depende de frecuencia y conductividad, no sólo de permeabilidad.

## Página 95 — Lámina autoadhesiva Mu-ferro

Rollo de foil para suprimir ruido magnético de inductores, edificios próximos a líneas y equipos sensibles a campos geomagnéticos. Estructura multicapa: película PET `25 µm`, adhesivo hot-melt `25 µm`, Mu-ferro `18 µm`, otra capa adhesiva `25 µm`, PET `25 µm` y adhesivo doble faz opcional; espesor total indicado **0,12 mm**.

## Página 96 — Eficacia frente a frecuencia

Gráfico de efecto de blindaje `0–40 dB` vs frecuencia logarítmica `1–1000 kHz`, con seis curvas:

- **Mu-ferro foil** (rojo): sube desde ~`4 dB` a `1 kHz`, alcanza el mayor máximo, ~`25 dB` cerca de `100 kHz`, y baja a ~`13 dB` a `1 MHz`.
- **PC Permalloy** (azul): sube desde ~`2 dB`, llega a ~`21 dB` alrededor de `70–100 kHz` y cae a ~`11–12 dB` a `1 MHz`.
- **Co-based amorphous** (magenta): crecimiento casi monótono desde ~`3 dB` hasta una meseta de ~`22 dB` hacia `500–1000 kHz`; supera a Mu-ferro y permalloy en el extremo alto.
- **Cu** (amarillo): casi nulo a baja frecuencia y crecimiento sostenido desde decenas de kHz hasta ~`22 dB` a `1 MHz`.
- **Al** (gris): tendencia ascendente semejante a Cu, ligeramente inferior en parte del rango y próxima a ~`21 dB` a `1 MHz`.
- **Fe** (verde): prácticamente `0 dB` hasta decenas de kHz; aumenta tarde y llega sólo a ~`10 dB` a `1 MHz`.

Tabla completa:

| Material | Espesor (mm) | Peso relativo |
|---|---:|---:|
| Mu-ferro foil | 0,12 | 57 |
| PC Permalloy | 0,5 | 100 |
| Co-based amorphous | 0,018 | 32 |
| Cu | 0,035 | 72 |
| Al | 0,05 | 31 |
| Fe | 0,02 | 36 |

El peso relativo se define respecto de PC Permalloy de `0,05 mm` para la misma área. Conclusión: los materiales de alta permeabilidad dominan en frecuencia baja/media; Cu y Al ganan eficacia al subir frecuencia por corrientes inducidas.

## Página 97 — Eficacia a 50 Hz y nivel de campo

Gráfico de efecto de blindaje a **50 Hz**, eje vertical `0–50 dB` y campo magnético logarítmico `1–1000 µT`. Se comparan nueve series:

- **Mu-ferro, 20 capas**: ~`31 dB` a campo bajo y crecimiento hasta ~`41 dB`; es la mejor serie o queda apenas por encima de Permalloy de `1 mm`.
- **Mu-ferro, 8 capas**: crece aproximadamente de `23` a `33 dB` hasta unos cientos de `µT`, y luego empieza a caer (~`28 dB` en el extremo), señal de saturación.
- **Mu-ferro, 4 capas**: crece desde ~`15 dB` hasta un máximo próximo a `28 dB` alrededor de `100 µT`, después cae con fuerza a campo alto.
- **Mu-ferro, 2 capas**: sube desde valores intermedios bajos, alcanza un máximo menor y cae antes/más intensamente que las configuraciones más gruesas.
- **Mu-ferro, 1 capa**: parte cerca de `10 dB`, alcanza ~`20 dB` alrededor de `30–40 µT` y se desploma hasta pocos dB al aumentar el campo; es la primera en saturarse.
- **PC Permalloy, 1,0 mm** (azul): ~`32 dB` a bajo campo y crecimiento sostenido hasta ~`40 dB`, sin caída visible en el rango.
- **PC Permalloy, 0,5 mm** (cian): ~`24 dB` a bajo campo y crecimiento hasta ~`34 dB`.
- **Acero al silicio orientado, 0,7 mm** (verde oscuro): crecimiento aproximadamente de `12` a `27 dB`.
- **Acero al silicio orientado, 0,35 mm** (verde claro): trayectoria similar pero algo inferior, aproximadamente `11–25 dB`.

Tabla completa:

| Material/configuración | Espesor (mm) | Peso relativo |
|---|---:|---:|
| Mu-ferro foil, 20 capas | 2,4 | 57 |
| Mu-ferro foil, 8 capas | 0,96 | 23 |
| Mu-ferro foil, 4 capas | 0,48 | 11 |
| Mu-ferro foil, 2 capas | 0,24 | 6 |
| Mu-ferro foil, 1 capa | 0,12 | 3 |
| PC Permalloy | 1,0 | 100 |
| PC Permalloy | 0,5 | 50 |
| Acero Si orientado | 0,7 | 61 |
| Acero Si orientado | 0,35 | 31 |

El peso relativo se define respecto de PC Permalloy de `1,0 mm` para la misma área. Conclusión: más capas de Mu-ferro retrasan la saturación y elevan la atenuación; comparar sólo dB iniciales sin nivel de campo puede ocultar una caída severa a campos altos.

## Página 98 — Cajas de blindaje sobre PCB

Fotografías de tapas metálicas cubriendo circuitos completos o sectores junto a disipadores. Las paredes conductoras crean compartimentos y reducen acople radiado entre bloques; los múltiples puntos de contacto al plano evitan ranuras largas.

## Página 99 — Formatos de materiales y juntas

Muestras de marcos, mallas, chapas, tubos, espumas/juntas conductivas y cinta flexible aplicada a un módulo. Cada forma resuelve continuidad en uniones, aberturas o geometrías irregulares; un blindaje es tan eficaz como sus juntas y penetraciones.

## Página 100 — Escudos fijos y clips de PCB

Familias de latas fijas, escudos a nivel de placa, compartimentos y clips pequeños/de esquina. Los clips permiten una tapa desmontable manteniendo contacto eléctrico repetido con la base soldada a PCB.

## Página 101 — Herrajes de blindaje

Pines, clips medianos/grandes, clips de esquina, botes fijos y latas con tapa. Se ilustran distintos puntos de retención para cerrar el perímetro con baja impedancia; más contactos reducen longitud efectiva de ranuras.

## Página 102 — Recubrimiento conductor de níquel

Spray/pintura de níquel eléctricamente conductor aplicado al interior de una carcasa no metálica. Producto 3801 disponible en aerosol de `365 ml`, latas de `5 L` y `20 L`. El recubrimiento transforma la superficie en una envolvente conductora si conserva continuidad y puesta a referencia.

## Página 103 — Placas de apantallamiento

Placas LT de espesor reducido **2,7 mm**. Tabla estándar: `500×500 mm` (~`2,724 kg`), `500×1000 mm` (~`5,448 kg`) y `1000×1000 mm` (~`10,895 kg`), códigos PLT0101/0102/0103. También se ofrecen placas especiales según dibujo.

## Página 104 — Canal y tapa de apantallamiento

Canal metálico con tapa por encaje, longitud `3000 mm`. Tabla: altura `80 mm`, base `200 mm`, código SCT0733, `7,271 kg/m`; con altura `100 mm`, bases `100/200/300/400/500 mm`, códigos SCT0717/0719/0720/0721/0722 y pesos `5,397/8,432/11,893/15,142/17,995 kg/m`.

## Página 105 — Escudo compuesto conductor-ferromagnético

Sección de canal con capas continuas: material **conductor** y material ferromagnético de **alta permeabilidad**, incluida la tapa y el solape de cierre. El conductor atiende campos eléctricos/alta frecuencia por corrientes inducidas; el ferromagnético guía flujo magnético. El solape evita una discontinuidad abierta en la unión.

## Página 106 — Recintos apantallados

Fotografías de una sala/cámara con paneles metálicos continuos y una medición en su interior. Es el escalado del mismo principio a recinto completo: paredes, techo, juntas y accesos deben formar una envolvente conductora continua.

## Página 107 — Cierre sin contenido

Página final en blanco. No contiene texto, gráfico ni información visual adicional.

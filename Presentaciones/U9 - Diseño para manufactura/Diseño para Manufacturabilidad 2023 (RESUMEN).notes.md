# Diseño para Manufacturabilidad 2023 (RESUMEN) — Notas completas

Fuente: Presentación PPT/PDF, Tecnología Electrónica, Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio", Prof. Ing. Juan M. Dominici. Año 2023. 32 páginas.

---

## Página 1 — Portada

- Logo: escudo del Ejército Argentino / Facultad de Ingeniería.
- FACULTAD DE INGENIERÍA DEL EJÉRCITO "Gral. Div. Manuel N. Savio"
- TECNOLOGÍA ELECTRÓNICA
- Prof. Ing. Juan M. Dominici
- Título de la unidad: **Diseño para Manufacturabilidad**
- Año: 2023

---

## Página 2 — ¿Qué es el diseño para manufacturabilidad?

- El diseño para manufacturabilidad (DFM) consiste en una serie de procedimientos a seguir para materializar el diseño de un circuito, teniendo en cuenta las reglas básicas de diseño de circuitos impresos.
- Al sintetizar los procesos de manufactura se reduce el error, lo que lleva a nuestro producto al éxito en el mercado por su costo y confiabilidad.
- El uso adecuado del "DFM" conlleva a la reducción del costo sin tener que sacrificar la calidad del producto.
- Para que el DFM sea exitoso es necesario tener acceso a los siguientes tipos de información:
  - Bocetos, dibujos, especificaciones del producto y alternativas de diseños
  - Conocimiento detallado de los procesos de fabricación y ensamble disponibles
  - Costos estimados de manufactura, volúmenes de producción y tiempo al mercado
- Para lograr recoger la información anteriormente mencionada es necesario que el equipo de desarrollo esté conformado por individuos provenientes de las siguientes áreas funcionales:
  - Ingeniería, Finanzas, Producción, Diseño y Mercadeo

---

## Página 3 — Lineamientos a seguir

Lista de los tres lineamientos generales que se desarrollan en páginas siguientes:

- KISS "Keep It Simple, Stupid" — "Keep It Short and Simple"
- DFE "Design for Excellence"
- Documentarse antes de comenzar el diseño

---

## Página 4 — KISS "Keep It Simple, Stupid"

- Afirma que la simplicidad es la clave del éxito de un diseño en ingeniería.
- En el desarrollo de sistemas complejos en ingeniería, debemos:
  - Desarrollar empleando partes sencillas, comprensibles que redundará en errores de fácil detección y corrección.
  - Rechazar lo rebuscado e innecesario
- En otras palabras advierte al diseñador para que en su labor no "compre" problemas sino que "venda" soluciones. *(texto resaltado en rojo en la diapositiva, indicando énfasis del docente)*

---

## Página 5 — DFE "Design for Excellence"

- DFE "Design for Excellence" abarca los siguientes aspectos (lista de ítems que componen el DFE):
  - Fabricación y Montaje
  - Confiabilidad
  - Pruebas y Servicio
  - Desmontaje y montaje
  - Uso y Operatividad
  - Verde, Medio Ambiente y Reciclaje
  - Calidad y Costo
  - Logística
  - Inspección
  - Etc. Etc.
- Depende fuertemente tanto del diseñador como del medio en que este se desempeña y del contexto en que se lleve a cabo dicho diseño.

---

## Página 6 — Documentarse antes de comenzar el diseño

- Cada vez que uno inicia un proyecto seguramente no es el primero que intenta resolver el problema que enfrenta, por tal motivo es recomendable que recopile toda documentación referida al diseño que está por encarar, a las técnicas y/o herramientas que pueden serle útiles para el diseño, como por ejemplo:
  - Hojas de Datos (Fe de Erratas)
  - Notas de Aplicación
  - Ejercicios o Ejemplos de Diseño
  - Manuales de Usuario
  - Manuales de Referencia Técnica
  - etc.
- Frase destacada (en rojo): "Durante la etapa de diseño saque provecho de la información recopilada 'Aprendiendo del trabajo de los demás'"

---

## Página 7 — Pasos a seguir (índice de la metodología)

Lista de las etapas que se desarrollan en el resto de la presentación:

- Metodología de trabajo
- Diseño electrónico Analógico y/o Digital
- Dibujo del Impreso
- Componentes
- Detalles de Producto
- Fabricación del circuito impreso
- Fabricación del Producto

---

## Página 8 — Metodología de trabajo (introducción)

- Se opta por la más usada, simple y segura. Mediante el uso de una herramienta CAD se procede paso a paso con:
  - Dibujo del Circuito Eléctrico
  - Dibujo del Circuito Impreso
  - Vinculación entre ambos a fin de permitir cambios durante el diseño a partir de cualquiera de los dos.

---

## Página 9 — Metodología de trabajo: Dibujo del Circuito Eléctrico

- Esquema Eléctrico o SCH "Schematic".
- Adecuar cada componente al que usará realmente:
  - Extraer un componente similar de las bibliotecas de su CAD.
  - Copiarlo en una biblioteca o "Library" creada especialmente para este diseño particular.
  - Modificarlo hasta cumplir 100% con su hoja de datos.
  - Al modificarlo respetar las ER o "Electrical Rules".
- Aplicar el ERC o "Electrical Rules Check" a medida que se avanza en el dibujo y ver que el dibujo lo pasa OK.
- Generar la lista de conexiones eléctricas "Netlist".

---

## Página 10 — Metodología de trabajo: Dibujo del Circuito Impreso

- Circuito Impreso o PCB "Printed Circuit Board".
- Adecuar cada componente al que usará realmente:
  - Extraer un componente similar de las bibliotecas de su CAD.
  - Copiarlo en una biblioteca o "Library" creada especialmente para este diseño particular.
  - Modificarlo hasta cumplir 100% con la hoja de datos.
  - Respetar las DR "Design Rules".
- Comenzar por las cotas mecánicas y puntos de sujeción.
- Aplicar el DRC "Design Rules Check" a medida que avanza en el dibujo y ver que el mismo lo pasa.

---

## Página 11 — Metodología de trabajo: Vinculación entre SCH y PCB

- Vincular los dibujos del Esquema Eléctrico y Circuito Impreso nos permitirá efectuar cambios durante el diseño (incluso a partir de cualquiera de ellos).
- Recordar que los cambios pueden producirse durante la etapa de diseño o a causa de revisión.
- Esta metodología de trabajo asegura la portabilidad del diseño permitiendo el posterior aprovechamiento parcial o total del mismo.

---

## Página 12 — Diseño electrónico Analógico y/o Digital (factores)

- Los factores que intervienen son:
  - Tensiones, Corrientes y Potencia en juego.
  - Rango de Frecuencia.
  - Comportamiento térmico.
  - Condiciones ambientes de operación.
  - EMC "ElectroMagnetic Compatibility"
  - EMI "ElectroMagnetic Interference" o RI "RadioFrequency Interference"
  - Compatibilidad Eléctrica.

---

## Página 13 — Diseño electrónico Analógico y/o Digital: EMC

- EMC "ElectroMagnetic Compatibility"
  - Reducir la generación de ruido y aumentar la inmunidad al ruido (radiado y conducido)
  - Es recomendable atender los siguientes factores:
    - Frecuencia máxima del sistema
    - Inductancias Parásitas
    - Fuente de alimentación
    - Blindajes y puesta a tierra

---

## Página 14 — Dibujo del Impreso: Grillas, dimensiones y separaciones

- Utilizar Grillas para:
  - Posicionar componentes
  - Posicionar trazas, pads y vías
- Dimensionar adecuadamente:
  - Trazas
  - Pads y vías (perforaciones con dimensión de perforado final acotando la variedad de perforado)
  - Textos (relación altura/ancho de la traza)
- Respetar Separación Mínima:
  - Entre trazas, pads y vías
  - Entre componentes
- Comenzar por el contorno de placa y calados:
  - Dejar una banda sin cobre en los bordes de la placa

---

## Página 15 — Dibujo del Impreso: bloques funcionales y trazas

- Dividir el dibujo en bloques funcionales o áreas de trabajo:
  - Resolver un bloque a la vez.
  - Identificar las conexiones críticas y comenzar por ellas.
  - Terminado un bloque reubicarlo.
  - Terminados todos los bloques interconectarlos.
  - Terminada la interconexión realizar una Revisión General.
- Trazas:
  - Deben ser lo más cortas posibles.
  - Pasar por (o partir desde) el centro del pad o vía.
  - Tener quiebres a 90º (facilita el trazado) o 45º (minimiza el área de dibujo).
    - Sugerencia: comenzar a 90º y pasar a 45º.
  - No usarlas para rellenar áreas de cobre.
    - Usar la traza del ancho adecuado o "Fill" / "Poligon".
  - Usar varias vías de paso en trazas de alto consumo que pasan de capa "layer".
  - Refuerce las T's con V's.

---

## Página 16 — Dibujo del Impreso: Ancho y Resistencia de trazas

Tabla "Track Width Reference Table (for 10deg C temp rise). Track Width is in Thous (mils)":

| Current (Amps) | Width for 1oz | Width for 2 oz | milli Ohms/Inch |
|---|---|---|---|
| 1 | 10 | 5 | 52 |
| 2 | 30 | 15 | 17.2 |
| 3 | 50 | 25 | 10.3 |
| 4 | 80 | 40 | 6.4 |
| 5 | 110 | 55 | 4.7 |
| 6 | 150 | 75 | 3.4 |
| 7 | 180 | 90 | 2.9 |
| 8 | 220 | 110 | 2.3 |
| 9 | 260 | 130 | 2.0 |
| 10 | 300 | 150 | 1.7 |

(Tabla de referencia empírica: relaciona la corriente que circula por una traza de cobre con el ancho mínimo necesario, según el espesor del cobre (1 oz o 2 oz), para no superar un aumento de temperatura de 10°C, y da la resistencia en milliOhms por pulgada de traza.)

---

## Página 17 — Dibujo del Impreso: Separación entre trazas

Tabla "Clearances for Electrical Conductors":

| Voltage (DC or Peak AC) | Internal | External (<3050m) | External (>3050m) |
|---|---|---|---|
| 0-15V | 0.05mm | 0.1mm | 0.1mm |
| 16-30V | 0.05mm | 0.1mm | 0.1mm |
| 31-50V | 0.1mm | 0.6mm | 0.6mm |
| 51-100V | 0.1mm | 0.6mm | 1.5mm |
| 101-150V | 0.2mm | 0.6mm | 3.2mm |
| 151-170V | 0.2mm | 1.25mm | 3.2mm |
| 171-250V | 0.2mm | 1.25mm | 6.4mm |
| 251-300V | 0.2mm | 1.25mm | 12.5mm |
| 301-500V | 0.25mm | 2.5mm | 12.5mm |

(Tabla de separación mínima requerida entre conductores eléctricos según la tensión DC o de pico AC en juego, distinguiendo entre separación interna (entre capas internas del PCB) y externa, y para la externa distinguiendo si el equipo opera por debajo o por encima de los 3050 metros de altitud —a mayor altitud, menor rigidez dieléctrica del aire, por lo que se exige mayor separación—.)

---

## Página 18 — Dibujo del Impreso: Hole & Pad Calculation (imagen)

Página compuesta íntegramente por una imagen técnica (sin texto en bullets), titulada "Hole & Pad Calculation":

- Fórmulas/definiciones de variables:
  - **A** = Drill diameter (non plated) — diámetro de la perforación no metalizada.
  - **B** = Annular ring — anillo anular (anillo de cobre alrededor del taladro).
  - **C** = Land diameter — diámetro del pad ("land"):
    - Mechanical: C = A + .010 + (2·B)
    - Micro Via: C = A + .006 + (2·B)
  - **D** = Cu-thickness typical .001 (some .0005) — espesor típico del cobre.
- Diagrama: vista en planta de un pad circular (donut). Se muestran, con flechas y cotas:
  - **D**: espesor de cobre marcado en el borde del anillo (flecha corta apuntando al grosor del anillo de cobre).
  - **A**: diámetro del taladro central (línea vertical de cota a través del círculo interior/agujero).
  - **B**: anillo anular, cota horizontal corta indicando el ancho del anillo de cobre entre el borde del taladro y el borde del pad.
  - **Landsize C**: cota horizontal que abarca todo el diámetro exterior del pad (el "land").
- En síntesis, el diagrama enseña cómo se calcula el diámetro final del pad de cobre (land) a partir del diámetro de la perforación, sumando el anillo anular necesario a cada lado, con fórmulas distintas para pads mecánicos convencionales vs. micro-vías.

---

## Página 19 — Dibujo del Impreso: reglas de copper pour, simetría, test points

- No dejar áreas de cobre sin conectar ni colocar vías debajo de un componente.
- Mantener la simetría en la distribución de componentes y en el trazado.
- Aprovechar los pads para interconectar capas "layers".
- Prever puntos de prueba "Test points".
- Aplicar el DRC "Design Rules Check" a medida que se avanza en el dibujo y modificarlo hasta ver que lo pase.
- Tratar que alguien revise el trabajo.

---

## Página 20 — Dibujo del Impreso: topologías de puesta a tierra (imagen)

Página compuesta por dos diagramas de topología de conexión a tierra/alimentación (etiquetados "USER") y una tabla comparativa. Sin texto en bullets, solo imagen técnica.

**Diagrama izquierdo — "Source Single Point" (arriba) y "Source 'Star'" (abajo):**
- Arriba: seis líneas rotuladas "USER" convergen en un único punto llamado "Source / Single Point" (todas las líneas parten en abanico desde un mismo nodo central, como rayos).
- Abajo: ocho líneas "USER" dispuestas radialmente en forma de estrella (8 puntas, como una brújula) que convergen todas en un punto central rotulado "Source 'Star'". Es visualmente similar al "Single Point" de arriba pero con más ramas y distribución simétrica en las 8 direcciones.

**Diagrama derecho — "Source Multipoint":**
- Seis líneas "USER" en la parte superior, pero en vez de converger en un único punto, se conectan a un bus/línea horizontal común, la cual desciende y se conecta al nodo "Source / Multipoint" mediante una única bajada en escalón (forma de "L" invertida). Es decir, todos los USER comparten un tramo de línea común (bus) antes de llegar a la fuente, en lugar de tener cada uno su propio tramo directo.

**Tabla "Trace Type" (comparación Power vs Signal según topología):**

| Topología | Power | Signal |
|---|---|---|
| Single Point | Best | O.K. |
| Star | O.K. | Best |
| Multipoint | Worst | Worst |

(Conclusión implícita: para trazas de alimentación (Power) la mejor topología de puesta a tierra/distribución es punto único (Single Point); para trazas de señal la mejor es en estrella (Star); la topología multipunto (bus compartido) es la peor opción tanto para alimentación como para señal.)

---

## Página 21 — Dibujo del Impreso: Figuras 1 a 4 (buenas prácticas EMC/layout)

Página de imagen técnica con 4 figuras numeradas, cada una mostrando un ejemplo de mala práctica (izquierda) vs. buena práctica (derecha) dentro del mismo recuadro, con una leyenda inferior indicando la regla.

- **Figura 1 — "Keep HF Tracks Short"**: dos pares de terminales (círculos) conectados por una traza. A la izquierda, la traza sigue un camino largo en zigzag (forma de escalón/serpenteante) entre los dos terminales — mala práctica. A la derecha, los dos terminales están unidos por una línea recta y corta — buena práctica. Regla: las pistas de alta frecuencia deben ser lo más cortas posibles.

- **Figura 2 — "Avoid Track Stubs"**: a la izquierda, tres terminales conectados a una línea horizontal común, con una traza vertical corta que "cuelga" (stub) sin conectar a nada más (terminación abierta) — mala práctica. A la derecha, los terminales están conectados en cadena (daisy chain) sin ramificaciones sueltas, formando un camino continuo tipo "V" sin extremos colgantes — buena práctica. Regla: evitar los "stubs" o derivaciones de traza que terminan en el aire (generan reflexiones/ruido en alta frecuencia).

- **Figura 3 — "Use Guard Ring and Ground Fill on Terminations and Sensitive Components"**: tres sub-imágenes que muestran técnicas de protección:
  - "Ground Fill on Trace Side": un componente/terminación rodeado de una gran área de cobre sólido (relleno de tierra) de lado de las pistas.
  - "Guard Ring": un patrón de pads/terminales rodeados por un anillo de guarda (puntos formando un contorno protector alrededor de los pads sensibles).
  - "Guard Ring on Trace Side": similar al anterior pero mostrado del lado de las pistas, con bloques rellenos de cobre (rectángulos negros) rodeando los pads como anillo de guarda.
  - Regla: usar anillo de guarda y relleno de tierra en terminaciones y componentes sensibles, para blindar contra ruido/interferencia.

- **Figura 4 — "Avoid Overlapping Power Planes"**: dos pares de rectángulos rotulados "Vcc" y "Vdd" representando planos/áreas de alimentación en distintas capas. A la izquierda, los rectángulos Vcc y Vdd se superponen parcialmente (uno de los rectángulos está montado encima/solapado con el otro) — mala práctica. A la derecha, los rectángulos Vcc y Vdd están completamente separados, sin superposición — buena práctica. Regla: evitar que los planos de distintas tensiones de alimentación se superpongan entre capas (genera acoplamiento capacitivo no deseado).

---

## Página 22 — Dibujo del Impreso: Figuras 5 a 8 (buenas prácticas EMC/layout, continuación)

- **Figura 5 — "Make Tracking Run Orthogonally Between Layers"**: diagrama de una cuadrícula de trazas donde unas corren en sentido vertical y otras en sentido horizontal (perpendiculares entre sí), con terminales (círculos) en los extremos de cada segmento, formando un patrón tipo reja/cruz. Regla: en capas adyacentes del PCB, el trazado debe correr en direcciones ortogonales (una capa horizontal, la adyacente vertical) para minimizar el acoplamiento diafónico (crosstalk) entre capas.

- **Figura 6 — "Do Not Leave Floating Conducting Areas"**: dos componentes tipo transistor/diodo (cuerpo negro rectangular con 2-3 patas curvas hacia abajo) montados sobre pads. Se muestran dos variantes de montaje de las patas sobre los pads, pero la leyenda indica no dejar áreas conductoras "flotantes" (pads o islas de cobre sin conexión eléctrica definida), ya que pueden actuar como antenas parásitas.

- **Figura 7 — "Eliminate Loops in Supply Lines"**: dos filas idénticas de bloques PSU → CCT1 → CCT2 con rótulos Vcc/GND a la derecha.
  - Fila superior (mala práctica): desde CCT1 hay una traza adicional que baja y vuelve a conectar formando un lazo/bucle cerrado hacia la línea de alimentación (loop visible bajo CCT1).
  - Fila inferior (buena práctica): la conexión de CCT1 a las líneas de alimentación es directa, sin bucle de retorno adicional.
  - Regla: eliminar los lazos (loops) en las líneas de alimentación, ya que un lazo cerrado actúa como antena de bucle, aumentando la radiación EMI y la susceptibilidad a interferencias.

- **Figura 8 — "Decouple Supply Lines at Local Boundaries"**: diagrama esquemático con una antena (símbolo de antena) conectada a Vcc, línea superior de alimentación y línea inferior de GND. En dos puntos de la línea Vcc se insertan inductores (bobinas, símbolo de espiras) en serie, y en cada punto intermedio (entre el inductor y el bloque de circuito) se coloca un capacitor a GND, antes de llegar a los bloques "CCT1" (dos bloques CCT1, uno por cada rama). Regla: desacoplar las líneas de alimentación en los límites/fronteras locales de cada circuito, usando filtros LC (inductor en serie + capacitor a tierra) cerca de cada bloque funcional, para evitar que el ruido de un circuito se propague a otro por la línea de alimentación compartida.

---

## Página 23 — Dibujo del Impreso: Figuras 9 a 12 (buenas prácticas EMC/layout, continuación)

- **Figura 9 — "Place High Speed Circuits Close to PSU"**: diagrama de bloques en fila: PSU | High Speed Circuit (Micro) | Medium Speed Circuit (Display) | [Low Speed (Interface) arriba / DC Circuit (Analog) abajo, en la última columna dividida en dos]. Regla: los circuitos de alta velocidad deben ubicarse físicamente lo más cerca posible de la fuente de alimentación (PSU), y a partir de ahí distribuir en orden decreciente de velocidad los demás bloques (velocidad media, luego baja velocidad/interfaz y analógico/DC al final).

- **Figura 10 — "Isolated Individual Systems"**: esquema con antena conectada a Vcc (línea superior) y GND (línea inferior). Sobre estas líneas cuelgan dos bloques idénticos en paralelo, cada uno compuesto por un conversor DC-DC (símbolo de rectángulo con "DC" arriba y "DC" abajo, cruzado por una diagonal, indicando aislación galvánica) seguido de un bloque de circuito (CCT1 y CCT2 respectivamente). Regla: aislar galvánicamente cada subsistema mediante su propio conversor DC-DC, en vez de compartir una única alimentación no aislada entre todos los circuitos.

- **Figura 11 — "Use Common Mode Choke Between Signal Lines"**: dos líneas paralelas (par de señal) que van desde "Signal Input" (izquierda) hacia "Receiving Circuit" (derecha). En el tramo intermedio de ambas líneas se dibuja un devanado (bobina, espiras) representando un choke de modo común, con puntos de polaridad (punto negro) al inicio de cada devanado indicando que ambos bobinados están arrollados sobre el mismo núcleo (acoplados magnéticamente). Regla: usar un choke de modo común entre pares de líneas de señal para atenuar el ruido de modo común sin afectar la señal diferencial.

- **Figura 12 — "Decouple Close to IC Supply Lines"**: dibujo tipo fotografía/placa real mostrando un circuito integrado (rectángulo negro con pines tipo DIP a la derecha) y, muy próximo a sus pines de alimentación, un componente de desacople (rectángulo negro pequeño, un capacitor) conectado a un plano/pad de GND (rotulado "GND") mediante una traza corta en forma de "L". Regla: los capacitores de desacople deben ubicarse físicamente lo más cerca posible de los pines de alimentación del CI, con el camino de retorno a GND lo más corto posible.

---

## Página 24 — Componentes: disposición, montaje y proceso de soldadura

- Disposición de componentes:
  - Orientación
  - Distancias mínimas admisibles
  - Comportamiento térmico colectivo
- Montaje de los componentes:
  - Inserción
  - Montaje superficial
  - Mezcla de inserción y montaje superficial (hay al menos 3 variantes)
- Proceso de soldadura:
  - Manual
  - Por ola "wave soldering"
  - Por horno "reflow soldering"
- Retrabajo

---

## Página 25 — Componentes: proceso "Through-hole Wave Soldering" (imagen)

Página de imagen técnica (sin bullets de texto) que muestra el flujo de proceso de soldadura por ola para componentes de inserción (through-hole), en 4 pasos secuenciales con flechas:

1. **Mounting of component (insertion)**: el componente (cuerpo gris rectangular con dos patas metálicas) se inserta a través de los orificios de la placa (línea verde = PCB), quedando las patas asomando por el lado opuesto.
2. **Flux application**: se aplica flux (flechas azules apuntando hacia arriba desde abajo de la placa) sobre las patas que sobresalen del lado de soldadura.
3. **Flow (Wave) soldering**: la placa, inclinada, pasa sobre una "ola" de estaño fundido (representada por dos montículos grises curvos) que baña las patas y las suelda por contacto.
4. **Visual check**: (flecha hacia la fila inferior, primera imagen) verificación visual final del componente ya soldado, con las patas terminadas y una gota de soldadura visible (cono verde) bajo la placa.

Título de la figura: **"Through-hole Wave Soldering"**.

---

## Página 26 — Componentes: proceso "SMD Wave Soldering" (imagen)

Página de imagen técnica (sin bullets de texto) que muestra el flujo de proceso de soldadura por ola para componentes de montaje superficial (SMD), en 6 pasos secuenciales con flechas (dos filas de 3):

**Fila superior:**
1. **Adhesive application**: se depositan dos puntos de adhesivo (círculos rosados) sobre la placa (línea verde) en las posiciones donde irá el componente.
2. **Mounting of component**: el componente SMD (cuerpo gris con terminales curvos, puntos rojos = pads de soldadura) se posiciona sobre el adhesivo.
3. **Cure Adhesive**: se aplica calor (flechas rojas descendentes rotuladas "Heat") para curar/endurecer el adhesivo y fijar el componente antes de soldar.

**Fila inferior:**
4. **Flux application**: la placa (ahora invertida/boca abajo, con el componente fijado por adhesivo) recibe flux desde abajo (flechas azules ascendentes).
5. **Flow**: la placa inclinada pasa sobre la ola de estaño fundido (montículos grises), similar al proceso through-hole pero con el componente ya pegado bocabajo por el adhesivo.
6. **Visual check**: verificación visual final, mostrando el componente SMD ya soldado sobre la placa.

Título de la figura: **"SMD Wave Soldering"**.

Diferencia clave respecto a la página 25: en SMD Wave Soldering se necesita un paso adicional de fijación con adhesivo (curado con calor) antes de la aplicación de flux, porque los componentes SMD no quedan mecánicamente retenidos por inserción como los through-hole, y deben soportar boca abajo el paso por la ola de soldadura.

---

## Página 27 — Componentes: proceso "SMD Reflow Soldering" (imagen)

Página de imagen técnica (sin bullets de texto) que muestra el flujo de proceso de soldadura por reflow (horno) para componentes SMD, en 5 pasos secuenciales con flechas (dos filas):

**Fila superior:**
1. **Solder paste printing**: se imprime pasta de soldadura (mediante estarcido/stencil) sobre los pads de la placa (dos rectángulos de pasta sobre la línea verde de PCB).
2. **Visual check of solder amount**: verificación visual de la cantidad de pasta depositada (se muestra un montículo verde/pasta sobre los pads, con líneas de referencia indicando la inspección).
3. **Mounting of component**: el componente SMD se posiciona sobre la pasta de soldadura ya depositada.

**Fila inferior:**
4. **Reflow**: la placa con el componente ya posicionado sobre la pasta pasa por un horno, representado por flechas rosadas onduladas rotuladas "Heat" que calientan desde abajo, fundiendo la pasta de soldadura.
5. **Visual check**: verificación visual final del componente soldado, con la gota/menisco de soldadura ya formado y sólido bajo el componente.

Título de la figura: **"SMD Reflow Soldering"**.

Diferencia clave respecto a wave soldering: en reflow no hay ola de estaño fundido ni flux aplicado por inmersión; en su lugar se deposita pasta de soldadura (aleación de estaño en polvo + flux) por estarcido antes de montar el componente, y luego se funde dicha pasta con calor de horno (reflow), sin necesidad de adhesivo previo porque la propia pasta de soldadura retiene el componente por tensión superficial durante el proceso.

---

## Página 28 — Detalles de producto

- El desarrollo del producto se basa en algunos de los ítems enumerados en DFE "Design For Excellence".
- Cada desarrollador de producto tiene su propio equipamiento y método de desarrollo que acotan su capacidad de desarrollo.
- El producto desarrollado dependerá fuertemente del contexto en que se lleve a cabo su desarrollo y posterior producción.

---

## Página 29 — Fabricación del circuito impreso

- Cada fabricante de impreso tiene su propio equipamiento y método de fabricación que acotan su capacidad productiva.
- Los fabricantes de impreso proveen especificaciones mediante boletines de asistencia técnica conteniendo:
  - Tipos de materiales y sus características eléctricas (conductoras y dieléctricas)
  - Dimensiones mínimas del dibujo
  - Perforados posibles
  - Errores y tolerancias
  - Recubrimientos aislantes y/o conductores especiales
  - Dimensiones de placas y paneles
  - Formato de archivo para la transferencia del dibujo
- Recuadro/logo "MAYER" con enlaces de referencia a fabricantes de PCB citados en la diapositiva:
  - http://www.mayerpcb.com/productos-y-servicios.html
  - http://www.seicircuits.com/blog/product/circuitos-impresos/
  - https://www.pcbway.com/

---

## Página 30 — Fabricación del producto

- Cada armador de placas tiene su propio equipamiento y método de fabricación que acotan su capacidad productiva.
- Los armadores de placas proveen especificaciones mediante boletines de asistencia técnica conteniendo:
  - Posicionamiento de componentes.
  - Montaje de componentes.
  - Técnicas de soldadura.
  - Dimensiones de placas y paneles.
  - Errores y tolerancias.
  - Recubrimientos aislantes y/o conductores especiales.
  - Formato de archivo para la transferencia de información.

---

## Página 31 — Normas a tener en cuenta

- Normas IPC & ANSI:
  - **IPC 2221A** — Generic Standard on Printed Board Design
  - **IPC 2222** — Sectional Standard on Rigid PWB Design
  - **IPC 2251** — Design Guide for the Packaging of High Speed Electronic Circuits
  - **ANSI/IPC A-610D** — Acceptability of Electronic Assemblies
  - **IPC HDBK-610** — Handbook and Guide to IPC-A-610
  - **ANSI/IPC A-600G** — Acceptability of Printed Boards
  - **IPC 7351A** — Generic Requirements for Surface Mount Land Pattern and Design Standard — INCLUDES LAND PATTERN VIEWER SOFTWARE
  - **IPC 7525A** — Stencil Design Guidelines
  - **IPC 9592** — Requirements for Power Conversion Devices for the Computer and Telecommunications Industries
  - **IPC C-406** — Design and Application Guidelines for Surface Mount Connectors

---

## Página 32 — Cierre

- Texto único en pantalla: **"FIN"** (en letra cursiva verde grande, centrada). Sin contenido adicional.

---

## Notas de transcripción

- Las páginas 18 y 20 son diapositivas compuestas íntegramente por imágenes técnicas (sin bullets de texto propio), transcriptas y descritas en detalle a partir de inspección visual directa de las imágenes renderizadas (no aparecen en la extracción de texto plano del PDF).
- Las páginas 21, 22 y 23 (Figuras 1 a 12, buenas prácticas de layout/EMC) fueron verificadas a 300dpi además del contact sheet a 150dpi, dada la densidad de texto pequeño (rótulos Vcc/Vdd/GND/CCT1/CCT2/PSU, nombres de figuras). Confianza alta en la transcripción de todas las etiquetas.
- Las páginas 25, 26 y 27 (procesos de soldadura Through-hole Wave, SMD Wave, SMD Reflow) son diagramas de proceso tipo imagen/foto de manual técnico, con texto en inglés embebido en la imagen (no extraíble como texto plano); transcriptas íntegramente a partir de inspección visual.
- No se identificaron páginas o gráficos con baja confianza de transcripción: todas las imágenes fueron legibles a 150dpi, y las tres páginas más densas en texto pequeño (21-23) fueron re-verificadas a 300dpi sin ambigüedades.

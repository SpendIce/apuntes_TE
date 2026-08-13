# Capacitores Electroquímicos — Notas completas de la presentación

Fuente: `04 - U4 - Capacitores Electroquímicos.pdf` — Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio", Tecnología Electrónica (098R), Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata. Año 2026. 29 páginas.

---

## Página 1 — Portada

**CAPACITORES — Electroquímicos**

Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio". Tecnología Electrónica (098R). Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata. Año 2026.

Logo institucional del Ejército Argentino / Facultad de Ingeniería.

---

## Página 2 — Las tres familias de capacitores: Capacitores no polarizados

Hay tres técnicas para almacenar cargas en un capacitor, y de allí derivan las tres grandes familias existentes, a saber:

**Capacitores no polarizados**

- Los capacitores no polarizados consisten de dos placas (ánodo y cátodo) con un material dieléctrico en el medio (cerámica, mica, vidrio, películas plásticas, etc).

Diagrama: símbolos de capacitor. Izquierda: "Non-Polarized Capacitor" (dos líneas rectas paralelas, símbolo estándar). Derecha: "Polarized Capacitor" (una línea recta y una curva, símbolo de capacitor polarizado/electrolítico).

---

## Página 3 — Capacitores polarizados: Electrolíticos

- Los capacitores electrolíticos también consisten de dos placas (ánodo y cátodo), pero el dieléctrico (óxido metálico) sólo está en contacto con el ánodo. El contacto con el cátodo se realiza a través de un electrolito (sustancia líquida o sólida, con iones libres que permiten conducción por ella, o sea, no es un conductor eléctrico sino que es un conductor iónico donde no hay conducción de electrones, por ejemplo agua con sal). Los electrolitos sólidos están formados por una red rígida de iones a través de la cual otros iones pueden migrar. Se los conoce también como conductores superiónicos.

Diagrama: cuatro símbolos de capacitores electrolíticos (variantes de polaridad, con signos + y distintas convenciones de trazo curvo/recto) mostrando las notaciones habituales de este tipo de componente.

---

## Página 4 — Capacitores polarizados: Electroquímicos

- Los capacitores electroquímicos o **Supercapacitores**, que también consisten de dos placas (ánodo y cátodo), no poseen el dieléctrico convencional, y la acumulación de cargas ocurre por un proceso electrostático llamado de doble capa (Double-Layer) entre el electrodo y el electrolito, y un proceso electroquímico de óxido reducción (redox).

Ilustración: personaje de historieta "Super Capacitor" (superhéroe con capa, con un capacitor como cabeza/torso), meramente ilustrativo/mnemotécnico.

---

## Página 5 — Árbol de clasificación: POLARIZADOS

Diagrama de árbol jerárquico bajo el nodo raíz **POLARIZADOS**, que se divide en dos ramas:

**Rama ELECTROLÍTICOS** (verde), que se subdivide por material del ánodo:
- **ALUMINIO** → Húmedo, Polymero Híbrido → Polymero Sólido
- **TANTALIO** → Húmedo, MnO2 Sólido → Polymero Sólido
- **NIOBIO** → Polymero Sólido, MnO2 Sólido

**Rama ELECTROQUÍMICOS** (magenta):
- **Doble capa (Double Layer)** → Supercapacitor Híbrido
- **Pseudo Capacitor** → Supercapacitor Híbrido

(Tanto "Doble capa" como "Pseudo Capacitor" convergen hacia el nodo "Supercapacitor Híbrido", indicando que el híbrido combina ambos mecanismos).

---

## Página 6 — Participación de cada tipo (gráfico de barras de composición de mercado)

Título: **PARTICIPACIÓN DE CADA TIPO**

Gráfico de barra apilada tipo "despiece" (breakdown chart) que descompone el mercado total de capacitores y lo detalla por familia y subtipo:

- Barra central "**TOTAL**", de arriba hacia abajo:
  - **CERÁMICO** (rosa, el segmento más grande)
  - **ELECTROLÍTICO** (verde)
  - **PELÍCULA** (celeste, banda delgada)
  - Franja amarilla muy fina en la base (sin etiquetar explícitamente, separador visual)

- A la izquierda, una flecha roja conecta la porción superior de la barra "TOTAL" con una barra secundaria etiquetada abajo como "**SUPERCAPACITOR**", que se descompone en:
  - **MICA** (verde turquesa, arriba)
  - **OTROS** (violeta, abajo)
  - **SUPERCAPACITOR** (rosa pálido, franja fina en la base)

  (Nota: esta barra secundaria en realidad desglosa la categoría "OTROS" del total en Mica, Otros y Supercapacitor — el rótulo inferior "SUPERCAPACITOR" es la etiqueta de esa barra completa en el diagrama original, agrupando estos subtipos minoritarios).

- A la derecha, una flecha roja conecta el segmento "ELECTROLÍTICO" de la barra TOTAL con una barra secundaria que lo desglosa en:
  - **ALUMINIO** (arriba)
  - **TANTALIO** (medio)
  - **NIOBIO** (etiqueta debajo de la barra, franja roja fina en la base)

- Anotaciones de texto a la derecha de la barra TOTAL, con llave (bracket):
  - **ALUMINIO**: 90% húmedo / 10% polímero
  - **TANTALIO**: 10% húmedo / 90% polímero/MnO2

**Conclusión que debe extraer el lector**: dentro del mercado total de capacitores, los cerámicos dominan ampliamente, seguidos por los electrolíticos (donde el aluminio es mayoritariamente húmedo y el tantalio mayoritariamente polímero/MnO2), y los supercapacitores (junto con mica y otros) representan una porción minoritaria del total.

---

## Página 7 — Gráfico Voltage vs Capacitance (comparación de familias)

Gráfico log-log de burbujas/regiones (ejes: eje X = **Capacitance** en escala logarítmica desde 1 pF hasta 1 MF pasando por 1 nF, 1 µF, 1 mF, 1 F, 1 kF; eje Y = **Voltage** en escala logarítmica desde 1 V hasta 100 kV pasando por 10 V, 100 V, 1 kV, 10 kV).

Regiones superpuestas (áreas de operación típica) para cada familia de capacitores:
- **Ceramic capacitors** (región amarilla/naranja, abajo a la izquierda): bajas capacitancias (desde ~1 pF) y rango amplio de tensión hasta decenas de kV.
- **Plastic film capacitors** (región naranja, superpuesta): capacitancias intermedias (nF a µF), tensiones desde decenas de V hasta 10-100 kV.
- **Power capacitors** (región gris punteada, arriba a la derecha): las tensiones más altas (hasta 100 kV) con capacitancias del orden de µF a mF.
- **Tantalum capacitors with solid electrolyte** (región marcada con línea/flecha verde): capacitancias µF, tensiones bajas-medias (decenas a cientos de V).
- **Aluminum electrolytic capacitors** (región violeta/azul): capacitancias grandes (µF a F), tensiones bajas a medias (hasta ~1 kV).
- **Double-layer and supercapacitors** (región marrón, extremo derecho): las capacitancias más grandes (F a kF, hasta 1 MF), pero las tensiones más bajas (1 V a decenas de V).

**Conclusión que debe extraer el lector**: existe un trade-off claro entre capacitancia y tensión de trabajo según la tecnología: los supercapacitores logran capacitancias many órdenes de magnitud superiores a cualquier otra familia, pero a costa de operar a tensiones muy bajas (pocos volts), mientras que los capacitores cerámicos y de película permiten las tensiones más altas pero con capacitancias mucho menores.

---

## Página 8 — Capacitores Electroquímicos - Tipos (diagrama de flujo)

Título: **Capacitores Electroquímicos - Tipos**

Diagrama de flujo jerárquico:

- **ELECTROQUÍMICOS** (nodo raíz, azul)
  - → **Súpercapacitor Electroestático de Doble Capa de Helmhotz (EDLC)**
  - → **Pseudo Capacitor**
  - Ambos convergen hacia → **Súpercapacitor Híbrido**

Esto anticipa la estructura del resto de la presentación: dentro de los electroquímicos existen tres subtipos — EDLC, Pseudocapacitor, e Híbrido (combinación de los dos primeros).

---

## Página 9 — EDLC — Un poco de Historia (1)

Título: **EDLC – Un poco de Historia**

Fotografía de Hermann von Helmholtz (retrato en blanco y negro, hombre con barba, vestimenta de época).

- En 1853, Hermann von Helmholtz, nacido en 1821 en Potsdam, Alemania, descubrió que si se pone en contacto un conductor electrónico, por ejemplo una barra de cobre, cargado eléctricamente, con un conductor iónico (electrolito), sobre la superficie del conductor eléctrico se generan dos camadas de iones polarizados.
- La del electrodo, está constituida por cargas que se mantienen retenidas a los cristales fijos del material del mismo, formando una superficie de cargas (interna).
- La otra está constituida por los iones del electrolito, de polaridad opuesta, que son atraídos hacia el electrodo, en cantidad tal que se compensen una con otra, formando una segunda superficie de cargas.
- Sin embargo, ambas superficies no entran en contacto, pues en el medio se le interpone una camada de moléculas del solvente de la solución electrolítica.

---

## Página 10 — EDLC — Un poco de Historia (2)

Título: **EDLC – Un poco de Historia**

- Esta camada es de sólo una molécula de espesor, por lo que resulta sumamente delgada (del tamaño de la molécula).
- A esta capa de moléculas se la denomina el "**Plano Interno de Helmholtz**" (IHP por sus siglas en inglés).
- Quedan adheridas al electrodo por un proceso de energía superficial similar al de la tensión superficial, que en español se denomina "**adsorción**". No es por oposición de cargas, ya que está formada por moléculas del soluto, que son eléctricamente neutras.

Diagrama (corte transversal del electrodo negativo y su interfaz con el electrolito), de izquierda a derecha:
- **Collector** (colector metálico, extremo izquierdo, flecha roja).
- **Negative Electrode** (electrodo negativo, estructura reticulada/hexagonal en gris, representando el material de carbón poroso), marcado con un círculo "−" (polo negativo).
- Iones "**Polarized solvent molecular layer**" (capa de moléculas de solvente polarizadas, pequeños hexágonos con signo "+" adheridos a la superficie del electrodo) — corresponde al **Inner Helmholtz plane (IHP)**, señalado con flecha.
- **Solvated cations** (cationes solvatados, representados como círculos "+" rodeados de moléculas de solvente, flotando más alejados del electrodo) — corresponde a la zona de **Diffuse layer** y al **Outer Helmholtz plane (OHP)**, ambos señalados con flechas.
- **Separator** (línea punteada vertical, el separador que evita contacto entre electrodos).
- **Electrolyte** (región etiquetada a la derecha, con signos "+" representando exceso de carga positiva en el electrolito hacia el electrodo opuesto, marcado con círculo "+").

**Conclusión que debe extraer el lector**: el IHP es la capa dieléctrica real del EDLC — una única capa molecular de solvente adsorbida sobre el electrodo, distinta de la capa difusa de cationes solvatados (OHP) que se posiciona más lejos del electrodo.

---

## Página 11 — EDLC — Un poco de Historia (3): formación del dieléctrico equivalente

Título: **EDLC – Un poco de Historia**

- Al estar separando la capa de cargas dentro del electrodo, de la capa de iones con carga opuesta de la solución electrolítica, o sea en el campo eléctrico generado por ambos planos de cargas, forman dipolos, eléctricamente neutros, que se orientan todos paralelos entre sí, oponiéndose al campo externo, exactamente el mismo mecanismo que ocurre en el dieléctrico de un capacitor.
- El conjunto termina siendo un dieléctrico entre dos planos de cargas de polaridad opuesta, o sea acaba constituyendo un capacitor.
- A la capa de iones que fueron atraídos al electrodo se la denomina "**Plano Externo de Helmholtz**" (OHP en su abreviación en inglés, de Outer Helmholtz Plane), y al proceso completo se lo llama de "**Doble Capa**" o DL (del inglés "Double Layer").

Fórmula: **Q = C·V**

Diagrama (modelo físico de un capacitor de placas paralelas genérico, análogo usado para explicar el dieléctrico):
- Placa izquierda con carga "+Q" ("Charge +Q"), placa derecha con carga "-Q".
- Entre ambas placas: región etiquetada "dieléctric[o]" con flechas "**Electric field E**" apuntando de la placa positiva a la negativa.
- "**Plate area A**" — el área de las placas.
- Zoom/detalle inferior: se muestra la "carga Q" distribuida sobre el "área A" de la placa, con vectores de campo "E" (verde) y "Ed" (dentro del dieléctrico), y una fuerza "F = ∂q·Ed" actuando sobre una carga diferencial "∂q", con distancia "d" entre placas — modelo usado para derivar Q = C·V.

---

## Página 12 — Comparación de espesores dieléctricos: Película plástica vs Electrolítico de aluminio vs IHP

- Un capacitor de película plástica de polipropileno (PP) vimos que tenía un espesor de dieléctrico de unos 2 µm. Con 2V entre ánodo y cátodo, el campo eléctrico es de **1.000 V/mm**.

  Cálculo: E = V/d = 2 volt / 2 µm = **1.000 V/mm**

  **Tabla — Film characteristics:**

  | Film characteristics | PET | PEN | PPS | PP |
  |---|---|---|---|---|
  | Relative permittivity at 1 kHz | 3.3 | 3.0 | 3.0 | 2.2 |
  | Minimum film thickness (µm) | 0.7...0.9 | 0.9...1.4 | 1.2 | 1.9...3.0 |

  (En la diapositiva, la columna "PP" y la fila "Minimum film thickness (µm)" están resaltadas con círculos rojos, ya que son los valores usados en el cálculo del campo eléctrico de esta diapositiva.)

- Un capacitor electrolítico de aluminio con dieléctrico de Al2O3 vimos que tenía un espesor de dieléctrico mucho más delgado, de unos 1,4 nm/V, que para 2V es de 2,8 nm = 0,0028 µm. Con 2V entre ánodo y cátodo, el campo eléctrico es de **714.000 V/mm**.

  Cálculo: E = V/d = 2 volt / 0,0028 µm = **714.000 V/mm**

  **Tabla — propiedades del óxido de aluminio como dieléctrico:**

  | Anode-material | Dielectric | Oxide structure | Relative permittivity | Breakdown voltage (V/µm) | Electric layer thickness (nm/V) |
  |---|---|---|---|---|---|
  | Aluminum | Aluminium oxide Al2O3 | amorphous | 9.6 | 710 | 1.4 |
  | Aluminum | Aluminium oxide Al2O3 | crystalline | 11.6...14.2[3] | 800...1000[4] | 1.25...1.0 |

  (Resaltados con círculos rojos: la fila "Aluminum / Aluminium oxide Al2O3" y la columna "Electric layer thickness (nm/V)", origen del valor 1,4 nm/V usado en el cálculo.)

**Conclusión que debe extraer el lector**: el dieléctrico del capacitor electrolítico de aluminio es ~700 veces más delgado que el de un film de polipropileno, lo que multiplica el campo eléctrico resultante para la misma tensión aplicada (714.000 V/mm vs 1.000 V/mm).

---

## Página 13 — Espesor del IHP y campo eléctrico resultante

- El espesor del Plano Interno de Helmholtz (IHP), que es el dieléctrico, es de sólo una molécula del solvente del electrolito, que puede medir, típicamente, unos 0,4 nm. Con 2V entre ánodo y cátodo, el campo eléctrico es de **5.000.000 V/mm = 5 MV/mm**, muy por encima de lo que se puede obtener con cualquiera de las otras familias de capacitores.

  Cálculo: E = V/d = 2 volt / 0,4 nm = **5.000.000 V/mm = 5 MV/mm**

Gráfico (potencial eléctrico vs distancia, dentro de la interfaz electrodo-electrolito):
- Eje Y: **Potential**. Eje X: **Distance**.
- Curva roja: cae abruptamente desde un valor máximo justo en la superficie del electrodo (dentro de la región etiquetada "**Electrode**", achurada en amarillo/gris, con cargas "+" alineadas verticalmente a la izquierda), pasa por el espesor "**d2**" (marcado en el eje X con una llave), y luego decae de forma más gradual (curva exponencial) a través de la zona de "**Diffuse layer**" donde se representan "Solvated ions" (iones solvatados dispersos) hasta estabilizarse en un valor bajo más allá del "**Separator**" (línea punteada vertical a la derecha).
- Se indica un ion "Potential" individual con flecha curva mostrando su trayectoria/difusión dentro de la diffuse layer.

**Conclusión que debe extraer el lector**: la mayor caída de potencial ocurre en la capa d2 (equivalente al IHP), consistente con que es allí donde se concentra el campo eléctrico intensísimo (5 MV/mm) calculado en el texto.

---

## Página 14 — Materiales de electrodo: carbón activado, grafeno, nanotubos de carbón

- Los electrodos en este tipo de capacitor generalmente son de carbón, en diferentes formas, como el carbón activado, el grafeno o nanotubos de carbón. Todos tienen la particularidad de ser excepcionalmente porosos, por lo que presentan una superficie muy grande. Por ejemplo:

Tres fotografías/imágenes con su descripción:

1. **CARBÓN ACTIVADO**: fotografía de un trozo sólido y polvo negro de carbón. Presenta una superficie de **3.000 m² por gramo de carbón**.
2. **GRAFENO**: ilustración de la estructura reticular hexagonal (panal de abejas) típica del grafeno, esferas grises unidas en red plana. Presenta una superficie de **2.630 m² por gramo de grafeno**.
3. **NANOTUBOS DE CARBÓN**: micrografía (escala 1 µm visible) mostrando una maraña de fibras/tubos blancos entrelazados. Presenta una superficie de **1.615 m² por gramo de nanotubo**.

**Conclusión que debe extraer el lector**: el carbón activado presenta la mayor superficie específica de los tres materiales, lo que —combinado con el espesor dieléctrico mínimo del IHP— explica las capacitancias extraordinariamente altas de los supercapacitores.

---

## Página 15 — Fórmula de capacitancia y justificación de valores altos

- Si recordamos que la capacitancia de un capacitor está dada por:

  **Cd = ε·(A/d)**

  donde: **A** = área de las placas, en m²; **d** = espesor del dieléctrico, en m; **ε** = permitividad del dieléctrico.

- Considerando la gran superficie del electrodo y el pequeño espesor del dieléctrico, se obtienen capacitancias excepcionalmente grandes.

---

## Página 16 — Supercapacitor EDLC: construcción y funcionamiento

- **Supercapacitor EDLC**: Consiste de un ánodo y un cátodo, en cada uno de los cuales ocurre el efecto de doble capa, pero con polaridad invertida, con un separador en el medio para que los electrodos no entren en contacto entre sí, pero que permite el paso de los iones en ambos sentidos.
- Al carbón (activado, grafeno, nanotubo, etc) se lo deposita sobre una hoja metálica que hace de soporte y, a su vez, de contacto. El electrolito puede ser con base acuosa u otro tipo de solvente.

Diagrama comparativo con dos estados, unidos por flechas rojas etiquetadas "**Capacitor descargado**" (flecha hacia la derecha) y "**Capacitor cargado**" (flecha hacia la izquierda):

- **Estado descargado** (derecha): estructura simétrica con "**Collector**" en ambos extremos, "**Electrode**" (relleno hexagonal gris, material de carbón poroso) a cada lado, con iones "**Solvated ions**" (verdes con "+" y "−" en su interior) distribuidos de forma dispersa/aleatoria entre ambos electrodos, separados por "**Separator**" y "**Electrolyte**" en el medio.
- **Estado cargado** (izquierda): mismo esquema pero con polo "−" a la izquierda y "+" a la derecha; los iones ahora están orientados/migrados: cationes (verde con "+") concentrados junto al electrodo negativo y aniones (verde con "−") concentrados junto al electrodo positivo, formando las respectivas dobles capas de Helmholtz en cada interfaz — visible también el detalle "**Inner Helmholtz plane (polarized solvent molecules)**" señalado con flechas rojas en la parte inferior de la estructura cargada.

**Conclusión que debe extraer el lector**: en el estado descargado los iones del electrolito están distribuidos aleatoriamente; al cargar el capacitor, migran y se acumulan selectivamente junto al electrodo de polaridad opuesta, formando las dos dobles capas (una en cada electrodo) que dan lugar a la capacitancia equivalente en serie.

---

## Página 17 — Circuito equivalente: dos capacitores en serie

- Como en cada electrodo se configura la doble capa de Hemholtz, el conjunto termina siendo equivalente a dos capacitores en serie, por lo que la capacidad total será de:

  **C_total = (C1 · C2) / (C1 + C2)**

Diagrama esquemático de la celda EDLC completa (corte transversal), con numeración 1 a 6 sobre las distintas capas, de izquierda a derecha:
- "2 3 4" (izquierda) — colector, electrodo, doble capa de Helmholtz izquierda (**Doble capa de Hemholtz**, señalada con flecha roja).
- "5" — cuerpo central etiquetado con un círculo con flecha (símbolo de resistencia/fuente, "1" numerado arriba) — representa el electrolito.
- "6" — **Separador** (línea punteada central, señalada con flecha roja).
- "4 3 2" (derecha, simétrico) — doble capa de Helmholtz derecha (**Doble capa de Hemholtz**, señalada con flecha roja), electrodo, colector.
- Dentro de la región central se muestran cargas "+" y "−" distribuidas (representando los iones del electrolito).
- Debajo, el circuito equivalente simplificado: dos capacitores en serie etiquetados **C1** (izquierda, junto al polo "+") y **C2** (derecha, junto al polo "−"), conectados por una línea verde intermedia que representa la resistencia/conducción del electrolito.

---

## Página 18 — Distribución de potencial y circuito equivalente completo en DC

- En el gráfico se muestra la distribución de potencial en el interior del supercapacitor EDLC, y el circuito equivalente en DC.

Diagrama superior: corte transversal del supercapacitor (colector — electrodo poroso izquierdo con iones — separador central punteado — electrodo poroso derecho con iones — colector), con polos "−" a la izquierda y "+" a la derecha. Superpuesta, una curva roja escalonada representa el **potencial (Voltage, eje vertical derecho "Voltage (V)")** en función de la posición horizontal: el potencial cae abruptamente en cada interfaz electrodo-electrolito (las dos dobles capas) y varía más suavemente (con pendiente) dentro del cuerpo del electrolito/separador — el patrón típico de caída de tensión "escalón-rampa-escalón".

Circuito equivalente en DC (debajo del diagrama):
- Dos resistencias **R_E** (una en cada extremo, resistencia de los electrodos/colectores).
- Dos capacitores **C1** y **C2** (cada uno en serie con una resistencia **R_i**, resistencia interna del electrolito, entre C1 y C2).
- En paralelo con toda la rama serie (R_E–C1–R_i–C2–R_E), una resistencia de fuga **R_Leak** (representa la corriente de autodescarga del supercapacitor).

**Conclusión que debe extraer el lector**: el modelo eléctrico completo del EDLC no es un capacitor ideal — incluye resistencias serie (R_E, R_i, que limitan la potencia entregable / generan ESR) y una resistencia de fuga en paralelo (R_Leak, responsable de la autodescarga).

---

## Página 19 — Pseudocapacitor: introducción y analogía con baterías (proceso redox)

Título: **Pseudocapacitor**

- Hay un segundo tipo, denominado pseudocapacitor, donde el efecto de doble capa de Helmholtz, si bien está presente, es minoritario, y en cada electrodo ocurre, mayoritariamente, el proceso químico de óxido reducción (redox), como el empleado en las baterías.

Diagrama tipo "celda galvánica" (pila de Daniell, análoga a la explicación de redox en baterías):
- **Voltímetro** conectado entre dos electrodos, con flujo de electrones "e⁻" indicado en ambos cables.
- Izquierda: **Electrodo ánodo** de **Zn** (zinc), sumergido en un vaso con **Electrolito** de **ZnSO4** (disociado en iones **Zn²⁺** y **SO4²⁻**), con flecha amarilla hacia abajo etiquetada "**Disolución de ZnSO4**", que lleva a una ampliación circular mostrando átomos de **Zn** disolviéndose como **Zn²⁺** (reacción de oxidación: Zn → Zn²⁺ + 2e⁻).
- Derecha: **Electrodo cátodo** de **Cu** (cobre), sumergido en un vaso con **Electrolito** de **CuSO4** (disociado en iones **Cu²⁺** y **SO4²⁻**), con flecha azul hacia abajo etiquetada "**Disolución de CuSO4**", que lleva a una ampliación circular mostrando iones **Cu²⁺** depositándose como átomos de **Cu** (reacción de reducción: Cu²⁺ + 2e⁻ → Cu).
- **Puente Salino** (salt bridge) conectando ambos vasos, con iones **Cl⁻** y **Na⁺** fluyendo a través de él para mantener la neutralidad eléctrica.
- Ecuaciones químicas mostradas: Zn + 2e⁻ → Zn²⁺ ("oxidación"); Cu²⁺ + 2e⁻ → Cu ("reducción"); reacción global: Zn + Cu²⁺ → Zn²⁺ + Cu, con ΔG < 0.
- Pie de imagen: "Proceso de óxido reducción (redox) similar al empleado en las baterías".

---

## Página 20 — Pseudocapacitor: comparación energía específica vs potencia específica

Título: **Pseudocapacitor**

- Las baterías permiten almacenar una cantidad mucho mayor de energía por unidad de volumen (energía específica), pero no permiten altas corrientes en cortos tiempos, es decir entregar altas potencias.
- Los supercapacitores doble capa EDLC que acabamos de ver, por lo contrario, tienen una altísima potencia específica, pudiendo entregar corrientes extremadamente grandes (cientos de amperes) en cortísimos tiempos, pero no tienen tanta energía específica como las baterías.

---

## Página 21 — Pseudocapacitor: mecanismo de pseudocapacitancia (iones específicamente adsorbidos)

Título: **Pseudocapacitor**

- Proceso de pseudocapacitancia, con la participación (minoritaria) de la doble capa de Helmholtz y el proceso (mayoritario) de óxido reducción (redox), sin reacción química con los átomos de los electrodos, sino que sólo hay una transferencia de cargas.

Diagrama titulado "**Pseudocapacitance with specifically adsorbed ions**": corte transversal del electrodo negativo ("Negative electrode", relleno hexagonal gris) con "**Collector**" a la izquierda. Desde el electrodo hacia el electrolito se distinguen, de izquierda a derecha:
- **Specifically adsorbed ions (redox ions)** — iones verdes con "−" pegados directamente a la superficie del electrodo (señalados con flecha), representando la reacción redox propiamente dicha.
- **Polarized solvent molecules** — capa de moléculas de solvente polarizadas (hexágonos pequeños con "+"), equivalente al Inner Helmholtz plane.
- **Solvated cations** — cationes solvatados (círculos "+" con moléculas de solvente alrededor) más alejados, en la región del electrolito marcada con signos "+".
- **Separator** a la derecha (línea punteada vertical).

**Conclusión que debe extraer el lector**: a diferencia del EDLC puro (página 10), en el pseudocapacitor los iones no solo se adsorben físicamente sino que participan de una verdadera transferencia de carga (reacción redox superficial) con el electrodo, sin llegar a reaccionar químicamente con los átomos del electrodo (no hay aleación/compuesto nuevo, solo transferencia de electrones).

---

## Página 22 — Cuadro comparativo: principios de almacenamiento de carga

Título: **Cuadro comparativo**

Diagrama grande (fondo amarillo pálido) titulado "**Fixed capacitors, charge storage principles**", con cuatro columnas comparando el mecanismo físico de almacenamiento de carga de cada familia. Cada columna muestra un corte transversal esquemático (electrodo "+" — capa activa — electrodo "−") y, debajo, un gráfico U (tensión) vs distancia normalizada mostrando el perfil de caída de potencial dentro del dispositivo:

1. **Ceramic-, Film capacitors etc.**: estructura "Electrode / d (dieléctrico, naranja) / Electrode". Etiqueta: "Ceramic, Film (dielectric) — **electrostatic storage**". Gráfico U vs d: caída de tensión **lineal** (rampa recta) a lo largo de todo el espesor "d" del dieléctrico.

2. **Electrolytic capacitors**: estructura "Rough anode / d,a (capa de óxido muy fina + electrolyte/cathode) / Cathode terminal". Etiqueta: "Oxide layer (dielectric) — **electrostatic storage**". Gráfico U vs d,a: caída de tensión muy abrupta y concentrada en el espesor "d" (capa de óxido, muy delgada), con nota "**negligible for solid polymer electrolyte**" señalando la porción de caída en la zona "a" (electrolito), que es despreciable si el electrolito es polímero sólido.

3. **Supercapacitors (Electro-chemical capacitors) → Double-layer capacitors**: estructura "Anode electrode / a (Electrolyte) / Cathode electrode", con "Helmholtz layers" señaladas en ambas interfaces. Etiqueta: "**electrostatic storage**". Comparten el gráfico U vs a de la cuarta columna.

4. **Supercapacitors (Electro-chemical capacitors) → Pseudo-capacitors**: estructura "Anode electrode / a (Electrolyte) / Cathode elektrode", con "Charge transfer, redox reactions" señaladas en ambas interfaces. Etiqueta: "**electrochemical storage**". Gráfico U vs a (compartido/comparado con double-layer): caída de tensión en dos escalones dentro del espesor "a", con un tramo intermedio de pendiente suave entre ambos escalones — patrón distinto del EDLC puro.

**Conclusión que debe extraer el lector**: los capacitores cerámicos/film y los electrolíticos almacenan carga por mecanismo puramente electrostático (con un dieléctrico físico real: espesor "d"), mientras que los supercapacitores (double-layer y pseudocapacitores) no tienen dieléctrico físico sino una capa "a" formada dentro del propio electrolito — electrostática en el caso double-layer, electroquímica (con transferencia de carga/reacciones redox) en el caso pseudocapacitor.

---

## Página 23 — Supercapacitor Híbrido: definición

Título: **Supercapacitor Híbrido**

- Existe también un tercer tipo de supercapacitor, llamado híbrido, en el cual uno de los electrodos emplea, mayoritariamente, el proceso de doble capa de Helmhotz, y el otro electrodo emplea, también mayoritariamente, el proceso de óxido reducción.
- Con esto se obtiene un supercapacitor con un poco más de potencia específica (típica de la doble capa) y también con un poco más de energía específica (típica del proceso redox).

---

## Página 24 — Ejemplos comerciales de supercapacitores (fotos con especificaciones)

Cinco fotografías de supercapacitores comerciales reales, cada una con su rótulo de especificación en texto rojo:

1. **1 F, 5,5V** — par de capacitores cilíndricos pequeños tipo moneda/botón, sobre papel cuadriculado, con etiquetas visibles "1.0 F 5.5 V".
2. **220 µF, 3,3V** — componente plano tipo "supercapacitor de moneda" con terminales metálicos formados (clip), de forma circular chata.
3. **60 F, 2,7V** — capacitor cilíndrico verde de mayor tamaño, con etiqueta "...ies HV Series H...".
4. **90 F, 16V cada uno** — banco de tres capacitores cilíndricos negros grandes montados en serie/paralelo con terminales roscados rojo y negro, sobre una mesa.
5. **165 F, 48V** — módulo compacto de color azul con carcasa rectangular tipo batería, terminales roscados (rojo y negro) y un conector auxiliar con cableado.

**Conclusión que debe extraer el lector**: se ilustra la enorme dispersión de formatos comerciales de supercapacitores, desde componentes pequeños de baja capacitancia/tensión (1F, 5.5V) hasta módulos de banco de gran capacitancia agrupada (165F, 48V) usados en aplicaciones de potencia (p. ej. automotrices).

---

## Página 25 — Construcción de los supercapacitores (formato cilíndrico)

Título: **Construcción de los supercapacitores**

Diagrama de despiece (exploded view) de un supercapacitor cilíndrico, con partes numeradas 1 a 10:

1. **Terminales**
2. **Ventana de seguridad**
3. **Disco de sellado**
4. **Cuerpo de aluminio**
5. **POLO POSITIVO**
6. **Separador**
7. **Electrodo de carbón**
8. **Colector**
9. **Electrodo de carbón**
10. **POLO NEGATIVO**

La ilustración muestra el enrollado tipo "jelly roll" (bobinado en espiral) típico de estos componentes: capas alternadas de electrodo de carbón (7, 9), colector (8) y separador (6), enrolladas y alojadas dentro de la carcasa cilíndrica de aluminio (4), con los terminales (1) saliendo por la parte superior a través del disco de sellado (3) y la ventana de seguridad (2, válvula de alivio de presión).

---

## Página 26 — Construcción de los supercapacitores (formato prismático)

Título: **Construcción de los supercapacitores**

Dos ilustraciones de despiece de supercapacitores en formato prismático/plano (tipo "pouch" o celda apilada), con polos "+" y "−" marcados en cada una. Partes numeradas:

1. **Electrodo positivo**
2. **Electrodo negativo**
3. **Separador**

Se muestran las capas planas apiladas/plegadas (tipo acordeón) de electrodo positivo, electrodo negativo y separador entre ellos, envueltas en una carcasa exterior tipo "pouch" flexible (bolsa laminada).

---

## Página 27 — Características principales

Título: **Características principales**

- Se usa, esencialmente, como remplazo de las baterías.
- No acepta corriente alterna.
- Muy aplicado para compensar la falta de capacidad de las baterías para responder a grandes picos de corriente.
- Uso como freno regenerativo y recuperación de la energía consumida en el frenado de un vehículo.
- Son de muy baja tensión.
- Ciclos de carga y descarga extremadamente rápidos, incomparables con los de cualquier tipo de batería (segundos contra horas).
- Soporta muchísimos ciclos de carga y descarga, contrariamente a lo que sucede con las baterías (decenas o centenas de miles contra algunos miles).

---

## Página 28 — Capacitancia vs Frecuencia

Título: **Capacitancia vs Frecuencia**

Gráfico: eje X = **Frequency (Hz)**, escala logarítmica de 0,01 Hz a 1000 Hz (marcas en 0,01 — 0,1 — 1 — 10 — 100 — 1000). Eje Y = **Capacitance C_DC / C_f** (relación entre la capacitancia medida en DC y la capacitancia a la frecuencia f), escala lineal de 0 a 1,2.

Curva roja: se mantiene cercana a 1,0 para frecuencias muy bajas (0,01 a ~0,1 Hz), luego cae de forma pronunciada (tipo sigmoide/escalón descendente) entre aproximadamente 0,1 Hz y 10 Hz, y se aplana cerca de 0 para frecuencias por encima de ~10-100 Hz.

**Conclusión que debe extraer el lector**: la capacitancia efectiva de un supercapacitor cae drásticamente al aumentar la frecuencia — a partir de pocos Hz ya pierde la mayor parte de su capacitancia nominal (medida en DC), consistente con el hecho de que el mecanismo de doble capa depende de la difusión iónica dentro del electrolito poroso, un proceso lento que no puede seguir al campo eléctrico a altas frecuencias. Esto confirma la característica de la página 27: "No acepta corriente alterna".

---

## Página 29 — Cuadro comparativo final: Supercapacitores vs Electrolítico de aluminio vs Batería de litio-ión

Título: **Comparación de supercapacitores entre sí y con los capacitores electrolíticos y baterías de litio-ión**

Tabla comparativa completa:

| Parámetro | Electrolítico de aluminio de electrolito húmedo | Supercapacitor EDLC | Pseudocapacitor | Supercapacitor híbrido | Batería de litio-ión |
|---|---|---|---|---|---|
| Temperature range, Celsius (°C) | −40 … +125 °C | −40 … +70 °C | −20 … +70 °C | −20 … +70 °C | −20 … +60 °C |
| Maximum charge, Volts (V) | 4 … 630 V | 1.2 … 3.3 V | 2.2 … 3.3 V | 2.2 … 3.8 V | 2.5 … 4.2 V |
| Recharge cycles, thousands (k) | unlimited | 100 k … 1 000 k | 100 k … 1 000 k | 20 k … 100 k | 0.5 k … 10 k |
| Capacitance, Farads (F) | ≤ 2.7 F | 0.1 … 470 F | 100 … 12 000 F | 300 … 3 300 F | — |
| Specific energy, Watt hours per kilogram (Wh/kg) | 0.01 … 0.3 Wh/kg | 1.5 … 3.9 Wh/kg | 4 … 9 Wh/kg | 10 … 15 Wh/kg | 100 … 265 Wh/kg |
| Specific power, Watts per gram (W/g) | > 100 W/g | 2 … 10 W/g | 3 … 10 W/g | 3 … 14 W/g | 0.3 … 1.5 W/g |
| Self-discharge time at room temp. | short (days) | middle (weeks) | middle (weeks) | long (month) | long (month) |
| Efficiency (%) | 99% | 95% | 95% | 90% | 90% |
| Working life at room temp., in years (y) | > 20 y | 5 … 10 y | 5 … 10 y | 5 … 10 y | 3 … 5 y |

**Conclusión que debe extraer el lector**: esta tabla resume cuantitativamente el trade-off central de toda la presentación:
- El electrolítico de aluminio tiene la mayor potencia específica (>100 W/g) y el mayor rango de tensión/temperatura, pero la menor energía específica.
- La batería de litio-ión tiene, por lejos, la mayor energía específica (100-265 Wh/kg) pero la menor potencia específica y la menor cantidad de ciclos de recarga soportados (0.5k-10k, muchísimo menos que los supercapacitores).
- Los supercapacitores (EDLC, pseudocapacitor, híbrido) ocupan la posición intermedia: mucha más energía específica que el electrolítico pero mucha menos que la batería; mucha más potencia específica y vida útil/ciclos que la batería pero menos que el electrolítico. Dentro de esta familia, el orden de energía específica creciente (y potencia específica decreciente) es EDLC < Pseudocapacitor < Híbrido, confirmando lo explicado en la página 23 sobre el híbrido combinando ventajas de ambos mecanismos.

---

*Fin de las notas — 29 páginas cubiertas en su totalidad.*

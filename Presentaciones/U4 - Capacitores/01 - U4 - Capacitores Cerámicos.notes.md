# U4 — Capacitores Cerámicos (Tecnología Electrónica, 098R)

Fuente: `01 - U4 - Capacitores Cerámicos.pdf` (45 páginas)
Facultad de Ingeniería del Ejército "Gral. Div. Manuel N. Savio"
Prof. Ing. Juan M. Dominici — J.T.P. Ing. Fernanda J. Zapata — Año 2026

---

## Página 1 — Portada

Diapositiva de título institucional.

- Logo: escudo "Ejército Argentino / Facultad de Ingeniería" (águila/figura sobre libro, texto circular "EJERCITO ARGENTINO" / "FACULTAD DE INGENIERIA").
- "FACULTAD DE INGENIERÍA DEL EJÉRCITO — 'Gral. Div. Manuel N. Savio'"
- "TECNOLOGÍA ELECTRÓNICA (098R)"
- "Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata"
- Título grande: "CAPACITORES" / "CERÁMICOS"
- Año: "2026"

---

## Página 2 — Las tres familias de capacitores: no polarizados

- Hay tres técnicas para almacenar cargas en un capacitor, y de allí derivan las tres grandes familias existentes.
- Recuadro "Capacitores no polarizados".
- Texto: los capacitores no polarizados consisten de dos placas (ánodo y cátodo) con un material dieléctrico en el medio (cerámica, mica, vidrio, películas plásticas, etc).
- Imagen: dos símbolos esquemáticos de capacitor: "Non-Polarized Capacitor" (dos líneas rectas paralelas) y "Polarized Capacitor" (una línea recta + una línea curva, símbolo típico de electrolítico).

---

## Página 3 — Las tres familias de capacitores: polarizados electrolíticos

- Recuadro "Capacitores polarizados — Electrolíticos".
- Texto: los capacitores electrolíticos también consisten de dos placas (ánodo y cátodo), pero el dieléctrico (óxido metálico) sólo está en contacto con el ánodo. El contacto con el cátodo se realiza a través de un electrolito (sustancia líquida o sólida, con iones libres que permiten conducción por ella, o sea, no es un conductor eléctrico sino que es un conductor iónico donde no hay conducción de electrones, por ejemplo agua con sal). Los electrolitos sólidos están formados por una red rígida de iones a través de la cual otros iones pueden migrar. Se los conoce también como conductores superiónicos.
- Imagen: cuatro símbolos esquemáticos de capacitores electrolíticos/polarizados con distintas variantes de marcado de polaridad (+, +/-, etc.).

---

## Página 4 — Las tres familias de capacitores: polarizados electroquímicos

- Recuadro "Capacitores polarizados — Electroquímicos".
- Texto: los capacitores electroquímicos o **Supercapacitores**, que también consisten de dos placas (ánodo y cátodo), no poseen el dieléctrico convencional, y la acumulación de cargas ocurre por un proceso electrostático llamado de doble capa (Double-Layer) entre el electrodo y el electrolito, y un proceso electroquímico de óxido reducción (redox).
- Imagen: caricatura de un "SUPER CAPACITOR" (superhéroe con capa, aludiendo a supercapacitor) — puramente ilustrativa, sin contenido técnico adicional.

---

## Página 5 — Diagrama comparativo: principios de almacenamiento de carga (en inglés)

Página íntegramente gráfica (sin texto extraíble), título "Fixed capacitors, charge storage principles". Compara tres familias mediante diagramas de corte transversal y curvas de tensión U vs distancia:

1. **Ceramic-, Film capacitors, etc.** — corte con electrodo (+) — dieléctrico cerámico/film (naranja, rotulado "Ceramic, Film (dielectric)") — electrodo (−). Distancia rotulada "d". Curva U vs d: rampa lineal descendente completa entre electrodos. Rótulo: "electrostatic storage".
2. **Electrolytic capacitors** — corte con "Rough anode" (+) — capa de óxido delgada "Oxide layer (dielectric)" pegada al ánodo, rotulada "d" — luego "Electrolyte (Cathode)" (zona ancha) — "Cathode terminal" (−). Rótulo de distancia total "a". Curva U vs d/a: caída abrupta de tensión muy cerca del ánodo (en la fina capa de óxido) y luego prácticamente plana a través del electrolito; nota aclaratoria "negligible for solid polymer electrolyte" (la caída en el electrolito es despreciable para electrolito de polímero sólido). Rótulo: "electrostatic storage".
3. **Supercapacitors (Electro-chemical capacitors)**, con dos subtipos:
   - **Double-layer capacitors**: corte con "Anode electrode" (+) — "Electrolyte" — "Helmholtz layers" (doble capa) — "Cathode electrode" (−). Curva U vs a: dos caídas simétricas de tensión junto a cada electrodo (en las capas de Helmholtz) con meseta plana en el medio. Rótulo: "electrostatic storage".
   - **Pseudo-capacitors**: corte similar ("Anode electrode" — "Electrolyte" — "Cathode electrode") pero el mecanismo es "Charge transfer, redox reactions" (transferencia de carga, reacciones redox). Curva U vs a: similar a la anterior pero con caída más gradual/escalonada. Rótulo: "electrochemical storage".

Conclusión que se desprende: cerámicos y film almacenan carga puramente por campo eléctrico entre placas separadas por dieléctrico sólido (proceso electrostático simple); electrolíticos concentran casi toda la caída de tensión en la fina capa de óxido sobre el ánodo; los supercapacitores de doble capa almacenan por acumulación electrostática de iones en la interfase electrodo-electrolito (capas de Helmholtz), mientras que los pseudo-capacitores además involucran reacciones químicas redox (almacenamiento electroquímico, no sólo electrostático).

*(Nota de confianza: página sin respaldo de texto extraído; los rótulos pequeños "d"/"a" y las curvas U fueron leídos de la imagen renderizada; se recomienda verificación visual humana si se requiere precisión absoluta en los detalles finos.)*

---

## Página 6 — Árbol de clasificación: No Polarizados

Diagrama de árbol jerárquico, título "NO POLARIZADOS":

- **NO POLARIZADOS**
  - **CERÁMICOS**
    - **CLASE 1**: P100, NP0, N150, N220
    - **CLASE 2**: X7R, 5ZU, Y5V, X7S, X8R
    - **CLASE 3**: tachado con una cruz roja (obsoleta, ya no se fabrica)
  - **MICA** (rama independiente, resaltada en violeta, sin subdivisión)
  - **PELÍCULA**
    - **PELÍCULA METALIZADA**
    - **LÁMINA METÁLICA**
      - Ambas ramas conducen a una lista común de materiales: PAPEL (para película metalizada) y PP, PET, PEN, PPS, PTFE (para lámina metálica, agrupados en un mismo recuadro).

---

## Página 7 — Árbol de clasificación: Polarizados

Diagrama de árbol jerárquico, título "POLARIZADOS":

- **ELECTROLÍTICOS**
  - **ALUMINIO** → HÚMEDO, POLYMERO HÍBRIDO → POLYMERO SÓLIDO
  - **TANTALIO** → HÚMEDO, MnO2 SÓLIDO → POLYMERO SÓLIDO
  - **NIOBIO** → POLYMERO SÓLIDO, MnO2 SÓLIDO
- **ELECTROQUÍMICOS**
  - **Doble capa (Double Layer)**
  - **Pseudo Capacitor**
  - Ambos convergen en → **Supercapacitor Híbrido**

---

## Página 8 — Participación de mercado de cada tipo

Título "PARTICIPACIÓN DE CADA TIPO". Gráfico de barras apiladas tipo "cascada" que descompone el total del mercado:

- Barra **TOTAL**: dividida en segmentos apilados — **CERÁMICO** (segmento rosa, el más grande, aprox. mitad superior), **ELECTROLÍTICO** (verde, aprox. un tercio), **PELÍCULA** (amarillo, franja delgada en la base).
- Desglose de **CERÁMICO**: no tiene desglose adicional en esta diapositiva (el segmento se usa como referencia proporcional).
- Desglose lateral derecho de **ELECTROLÍTICO** → se abre en una barra secundaria dividida en **ALUMINIO** (rosa claro) y **TANTALIO** (verde), con **NIOBIO** como leyenda aparte (barra muy pequeña, casi no visible).
  - Anotación: ALUMINIO — 90% húmedo, 10% polímero.
  - Anotación: TANTALIO — 10% húmedo, 90% polímero/MnO2.
- Desglose lateral izquierdo (otra barra secundaria): **MICA** (verde azulado) y **OTROS** (violeta), con **SUPERCAPACITOR** como leyenda pequeña en la base.

Conclusión: los capacitores cerámicos son el tipo dominante en el mercado total, seguidos por los electrolíticos (donde el aluminio se usa mayormente húmedo y el tantalio mayormente en polímero/MnO2 sólido).

---

## Página 9 — Rango de Voltaje vs Capacitancia por tecnología

Página íntegramente gráfica (sin texto extraíble). Gráfico log-log:

- Eje Y (vertical): **Voltage**, escala logarítmica de 1V a 100kV (1V, 10V, 100V, 1kV, 10kV, 100kV).
- Eje X (horizontal): **Capacitance**, escala logarítmica de 1pF a 1MF (1pF, 1nF, 1µF, 1mF, 1F, 1kF, 1MF).
- Regiones (blobs de colores translúcidos) que muestran el rango típico de voltaje-capacidad de cada tecnología:
  - **Ceramic capacitors** (amarillo/naranja claro): ocupa la franja de menor capacidad (desde ~1pF) con voltajes que van desde bajos hasta muy altos (hasta ~10-40kV en su extremo superior), extendiéndose aproximadamente hasta el rango de µF.
  - **Plastic film capacitors** (naranja/rojo, contorno rojo): superpuesto parcialmente con cerámicos, cubre un rango de capacidad algo mayor (desde ~1nF hasta ~1µF-1mF) con voltajes de hasta ~1-10kV.
  - **Power capacitors** (gris, contorno punteado): la región de mayor voltaje (hasta 100kV), capacidades intermedias (~1nF a ~1mF).
  - **Aluminum electrolytic capacitors** (azul/violeta): capacidades altas (desde ~1µF hasta ~1F), voltajes bajos a medios (hasta ~1kV).
  - **Tantalum capacitors with solid electrolyte**: región pequeña señalada con flecha verde, superpuesta en la zona de voltajes bajos-medios y capacidades del orden de µF a mF.
  - **Double-layer and supercapacitors** (marrón/rojo oscuro): la región de mayor capacidad (desde ~1F hasta 1MF y más), pero de voltaje muy bajo (1V a ~10-30V).

Conclusión: existe una relación inversa clara entre voltaje máximo y capacidad máxima alcanzable en cada tecnología; los cerámicos destacan por poder alcanzar los voltajes más altos de todas las familias a baja capacidad, mientras que los supercapacitores logran capacidades enormes sólo a muy bajo voltaje.

---

## Página 10 — Capacitores cerámicos: presentaciones Disco y Multi-capa (fotos)

Título "CAPACITORES CERÁMICOS", con dos columnas "DISCO" y "MULTI-CAPA":

- **DISCO**: tres fotografías de capacitores de disco cerámico con terminales axiales (leads): uno color ámbar/dorado pequeño de dos patas, uno azul con marcado "561" (bulto tipo "gota"), uno naranja grande marcado "103K 500V" sujeto con una pinza, y otro naranja pequeño marcado "151" y otro diminuto marcado "7".
- **MULTI-CAPA**: fotografía de una bandeja/tira con múltiples chips SMD tipo MLCC (rectangulares metálicos, varias filas), mostrando el tamaño miniatura característico de los multicapa.

---

## Página 11 — Construcción de un capacitor de Disco

Título "DISCO". Diagrama de corte de un capacitor cerámico de disco (encapsulado tipo "gota", amarillo) con etiquetas señaladas por flechas rojas:

- **Cubierta protectora**: recubrimiento externo amarillo/resina que envuelve el conjunto.
- **Disco cerámico (dieléctrico)**: disco gris central, el material dieléctrico propiamente dicho.
- **Electrodo**: capa metálica sobre la cara del disco cerámico, en contacto con éste.
- **Traba para el circuito impreso**: doblez/gancho en los terminales que fija mecánicamente el componente a la placa.
- **Terminal de conexión**: los dos alambres (leads) que salen hacia abajo del encapsulado.

---

## Página 12 — Construcción Multi-capa (MLCC)

Título "MULTI CAPA (Multi Layer, MLCC)", subtítulo "MLCC = Multi Layer Ceramic Capacitor".

Diagrama de corte de un chip MLCC (visto como bloque rectangular con capas horizontales apiladas, terminales metálicos en ambos extremos), con 3 elementos numerados y señalados con flechas:

1. **Electrodos metálicos (ánodo y cátodo)**: las láminas metálicas horizontales intercaladas dentro del bloque cerámico (las flechas 1 y 2 señalan capas alternadas).
2. **Dieléctrico**: el material cerámico entre cada par de electrodos.
3. **Terminales**: los casquetes metálicos en los dos extremos del chip, que conectan alternadamente a los electrodos pares e impares (formando dos grupos: ánodo y cátodo).

Debajo, dos fotografías/renders 3D: una vista en corte de un chip MLCC mostrando las capas internas apiladas en color, y una vista externa de un chip SMD terminado (color bronce/plateado, forma típica 0805/1206).

---

## Página 13 — Dieléctrico: concepto de polarización

Título "Dieléctrico".

Texto: El material dieléctrico es el elemento central que determina el comportamiento de los capacitores cerámicos. En estos materiales, en presencia de un campo eléctrico E, aparece una polarización P generada por los dipolos inducidos en su interior, que se orientan en el sentido del campo. La magnitud de dicha polarización depende del valor de la permitividad ε del material, la cual es igual a la pendiente de la curva de P en función de E. A mayor pendiente corresponde mayor permitividad. Hay tres tipos de materiales dieléctricos, según el comportamiento de su polarización.

Diagrama adjunto: capacitor de placas paralelas con carga **+Q** en la placa izquierda y **−Q** en la derecha, campo eléctrico **E** (flecha azul) atravesando el dieléctrico ("dielectric", región naranja con dipolos +/− orientados en fila), área de placa rotulada **Plate area A**.

---

## Página 14 — Los tres tipos de dieléctrico (curvas P vs E)

Continuación de "Dieléctrico" (sin repetir título visible en el cuerpo, pero mismo tema), con tres descripciones y sus gráficos P (polarización) vs E (campo eléctrico):

1. **Material dieléctrico lineal**. P varía linealmente con E. Tendrá, por lo tanto, una permitividad ε constante, pero de bajo valor, ya que la pendiente de la recta es pequeña.
   - Gráfico: recta que pasa por el origen con pendiente moderada/baja. Rótulo: "LINEAL (ε constante)".

2. **Material paraeléctrico**. Su polarización no es lineal, pero al retirar el campo, vuelve a cero. Un sector de la curva es de alta permitividad.
   - Gráfico: curva en forma de "S" suave (sigmoide) que pasa por el origen; un tramo central marcado con un óvalo rojo indica el "sector de alto ε" (mayor pendiente local). Rótulo: "PARAELÉCTRICO".

3. **Material ferroeléctrico**, es aquel que tiene una polarización natural, sin necesidad de la existencia de un campo eléctrico externo. Tiene histéresis. Puede revertirse aplicando un campo externo de sentido contrario. Es el de mayor pendiente, o sea el de mayor permitividad.
   - Gráfico: curva de histéresis típica (lazo cerrado tipo "S" con dos ramas separadas, no pasa por el origen); un óvalo rojo marca el "sector de alto ε". Rótulo: "FERROELÉCTRICO".

---

## Página 15 — Dieléctrico: paraeléctrico vs ferroeléctrico, origen de las Clases

Título "Dieléctrico" (continuación).

- El material paraeléctrico (basado, por ejemplo, en óxido de titanio) permite condensadores técnicamente superiores.
- El problema con este material es que, a pesar de tener mayor permitividad que los dieléctricos lineales, esta no es lo suficientemente alta para obtener capacitores de gran capacidad.
- Los dieléctricos ferroeléctricos, (como por ejemplo los basados en titanato de bario mezclados con algunos óxidos) disponen de una permitividad mucho mayor que los paraeléctricos, por lo que se pueden obtener mayores capacitancias. Lamentablemente, los capacitores fabricados con este dieléctrico tienen un comportamiento técnico peor.
- En consecuencia se fabrican dos tipos, o clases, de capacitores.
- Antiguamente había una Clase 3, hoy ya obsoleta.

---

## Página 16 — Cerámicos Clase 1: introducción

Título "CERÁMICOS CLASE 1".

- Con dieléctrico paraeléctrico, para aplicaciones con exigencias técnicas altas.
- Más estables, de muy baja variación de su capacidad dentro del rango de temperatura de trabajo, y de bajas pérdidas, especialmente a altas frecuencias, de baja variación con el voltaje, buenos para circuitos resonantes en osciladores, por su baja variación térmica.
- Se pueden seleccionar valores precisos de variación con la temperatura, que permitan compensar térmicamente a un circuito.
- No es posible obtener los altos valores de capacidad obtenibles en la clase 2.

---

## Página 17 — Cerámicos Clase 1: tipo de dieléctrico (coeficiente α)

Título "CERÁMICOS CLASE 1 – TIPO DE DIELÉCTRICO".

Texto: A estos capacitores se los selecciona, además de por su capacidad y su voltaje máximo, por su coeficiente de temperatura α. Como tienen un rango de variación de α muy estrecho, es común usarlos para ponerlos en paralelo con otro componente, por ejemplo una bobina en un oscilador, para compensar térmicamente al conjunto. O por su baja variación, por ejemplo, un NP0 tiene un α ±0·10⁻⁶/K (Kelvin) con una tolerancia en α de sólo ±30 ppm/K en su rango de trabajo (ejemplo, de −55 a +125 °C). En todo ese rango el ΔC/C es de sólo ±0.54%. Se los denomina con P o N según α sea positivo o negativo.

Callouts destacados:
- **NP0**: α = 0 ppm/°C con máxima tolerancia de ±30 ppm/K.
- **N220**: α = −220 ppm/°C con máxima tolerancia de ±60 ppm/K.

Tabla "Ceramic names / Temperature coefficient α (10⁻⁶/K) / α-Tolerance (10⁻⁶/K)" (se destacan con círculo rojo las filas NP0 y N220):

| Ceramic names | Temperature coefficient α (10⁻⁶/K) | α-Tolerance (10⁻⁶/K) |
|---|---|---|
| P100 | 100 | ±30 |
| NP0 | 0 | ±30 |
| N33 | −33 | ±30 |
| N75 | −75 | ±30 |
| N150 | −150 | ±60 |
| N220 | −220 | ±60 |
| N330 | −330 | ±60 |
| N470 | −470 | ±60 |
| N750 | −750 | ±120 |
| N1000 | −1000 | ±250 |
| N1500 | −1500 | ±250 |

---

## Página 18 — Cerámicos Clase 1: codificación (tabla de letras/números EIA-IEC)

Título "CERÁMICOS CLASE 1 – CODIFICACIÓN".

Texto: Denominación oficial dada por la International Electrotechnical Comission (IEC) y por la Electronic Industries Alliance (EIA) para el código de temperatura. La EIA fue disuelta en EEUU cuando pasó al sistema métrico decimal, pero su nomenclatura aún se utiliza. Se resalta en el cuadro el código R2H.

Tabla de codificación de tres columnas (letra código de coeficiente / número código de multiplicador / letra código de tolerancia). Se resaltan con círculo rojo: "L: 0.8" → no, en realidad se resaltan "2: −100" y "H: ±60" y "R: 2.2" (para formar el ejemplo R2H):

| Temperature coefficient α 10⁻⁶/K — Letter code | Multiplier of the temperature coefficient — Number code | Tolerance ppm/K of the temperature coefficient — Letter code |
|---|---|---|
| C: 0.0 | 0: −1 | G: ±30 |
| B: 0.3 | 1: −10 | H: ±60 (resaltado) |
| L: 0.8 | 2: −100 (resaltado) | J: ±120 |
| A: 0.9 | 3: −1000 | K: ±250 |
| M: 1.0 | 4: +1 | L: ±500 |
| P: 1.5 | 6: +10 | M: ±1000 |
| R: 2.2 (resaltado) | 7: +100 | N: ±2500 |
| S: 3.3 | 8: +1000 | |
| T: 4.7 | | |
| V: 5.6 | | |
| U: 7.5 | | |

---

## Página 19 — Cerámicos Clase 1: codificación, ejemplo y equivalencia IEC/EIA

Título "CERÁMICOS CLASE 1 – CODIFICACIÓN".

Texto: Ejemplo: N220 en código EIA es R2H, porque R es 2.2, el 2 entre la R y la H es el multiplicador por −100, y la H significa tolerancia de α de ±60 ppm/°C. El código IEC es el EIA sin el número intermedio (es decir, N220 → EIA "R2H" → IEC "RH").

Tabla de equivalencias completa IEC/EN vs EIA vs nombre cerámico vs valores:

| IEC/EN-letter code | EIA letter code | Ceramic names | Temperature coefficient α (10⁻⁶/K) | α-Tolerance (10⁻⁶/K) |
|---|---|---|---|---|
| AG | M7G | P100 | 100 | ±30 |
| CG | C0G | NP0 | 0 | ±30 |
| HG | H2G | N33 | −33 | ±30 |
| LG | L2G | N75 | −75 | ±30 |
| PH | P2H | N150 | −150 | ±60 |
| RH | R2H | N220 | −220 | ±60 |
| SH | S2H | N330 | −330 | ±60 |
| TH | T2H | N470 | −470 | ±60 |
| UJ | U2J | N750 | −750 | ±120 |
| QK | Q3K | N1000 | −1000 | ±250 |
| VK | P3K | N1500 | −1500 | ±250 |

---

## Página 20 — Cerámicos Clase 1: Capacitancia vs Temperatura (comparación de dieléctricos)

Título "CERÁMICOS CLASE 1 – Capacitancia vs temperatura".

Texto: Ejemplos de variación con la temperatura de cerámicos Clase 1, para diferentes dieléctricos.

Gráfico: eje Y **ΔC/C₀ (%)** de −10 a 7,5; eje X **Temperature (°C)** de −50 a 150. Cuatro rectas de distinta pendiente, cada una representando un dieléctrico Clase 1, todas cruzando aproximadamente por el mismo punto cerca de 25°C/0%:
- **P100** (amarillo): pendiente positiva suave, sube de aprox. −1% a −50°C hasta +3% a 125°C.
- **NP0** (rojo): prácticamente plana en 0% en todo el rango (coeficiente α≈0).
- **N470** (verde): pendiente negativa moderada, de +4% a −50°C hasta −5% a 125°C.
- **N750** (azul): pendiente negativa más pronunciada, de +7,5% a −50°C hasta −8% a 125°C.

Conclusión: cuanto mayor es el |α| nominal del material (P100 < NP0 < N470 < N750 en valor absoluto), mayor es la pendiente de variación de capacidad con la temperatura; el NP0 es el más estable (línea plana).

---

## Página 21 — Cerámicos Clase 1: Capacitancia vs Temperatura del NP0 (rango de tolerancia)

Título "CERÁMICOS CLASE 1 – Capacitancia vs temperatura".

Texto: Variación con la temperatura de un cerámicos NP0.

Gráfico: eje Y **ΔC/C₀ (%)** de −0,4 a 0,3; eje X **Temperature [°C]** de −50 a 150. Se muestra una envolvente en forma de "V" invertida/rombo azul (dos rectas que convergen y divergen, formando un rombo alargado) que delimita el **rango de tolerancia para α = 30·10⁻⁶/K** ("Tolerance range for α = 30·10⁻⁶/K"), y dentro de esa envolvente varias curvas punteadas rojas (etiquetadas **NP0**) que representan muestras reales, todas centradas y cruzando cerca de 0% en torno a los 25°C, permaneciendo dentro de la banda de tolerancia en todo el rango −50°C a 125-150°C.

Conclusión: el NP0 real se mantiene dentro de una banda de tolerancia muy angosta (±0,3%/−0,4%) en todo el rango de temperatura de trabajo, confirmando su extrema estabilidad térmica.

---

## Página 22 — Cerámicos Clase 1: valores de permitividad por material

Título "CERÁMICOS CLASE 1 – VALORES DE PERMITIVIDAD".

Texto: Debido al bajo valor de permitividad del dieléctrico, son los de menor capacidad por unidad de volumen.

Tabla:

| Dieléctrico | Permitividad ε | Coeficiente de Temperatura α [ppm/°K] |
|---|---|---|
| MgNb₂O₆ | 21 | −70 |
| ZnNb₂O₆ | 25 | −56 |
| MgTa₂O₆ | 28 | 18 |
| ZnTa₂O₆ | 38 | 9 |
| (ZnMg)TiO₃ | 32 | 5 |
| (ZrSn)TiO₄ | 37 | 0 |
| Ba₂Ti₉O₂₀ | 40 | 2 |

---

## Página 23 — Cerámicos Clase 2: introducción

Título "CERÁMICOS CLASE 2".

- Diseñados con dieléctrico ferroeléctrico, que tiene mayor permitividad que los paraeléctricos de la Clase 1, para aplicaciones de baja exigencia técnica, como filtros de ripple, acoplamiento de alterna para quitar la continua entre dos etapas de un circuito, etc.
- Permite capacitores de mayor valor para un mismo tamaño de cuerpo y voltaje.
- En contraposición, tienen peores características técnicas, como menor precisión, menor estabilidad, etc. Debido a la no linealidad del dieléctrico, la variación de capacidad en el rango térmico de trabajo tampoco es lineal, y además la capacidad también varía con el voltaje aplicado.
- Los dieléctricos ferroeléctricos presentan el fenómeno de piezoelectricidad, es decir que cambian de dimensión física con la variación del voltaje aplicado, o, al contrario, vibraciones mecánicas generan variaciones de tensión, introduciendo ruido eléctrico. Por este motivo no se los emplea en circuitos de audio. También presentan el problema de envejecimiento.

---

## Página 24 — Cerámicos Clase 2: codificación EIA

Título "CERÁMICOS CLASE 2 – CODIFICACIÓN EIA".

Texto: La codificación más común es la de la EIA, que consiste en dos letras y un número entre ellas. La primer letra indica la temperatura mínima de trabajo, el número indica la temperatura máxima, y la segunda letra indica la variación porcentual de la capacidad, dentro de los extremos de temperatura de trabajo. Ejemplo:

**Z5U** significa: Rango de temperatura de trabajo entre +10°C y +85°C. Variación de la capacidad de +22/−56% entre +10°C y +85°C.

Tabla:

| Temperatura mínima de trabajo | Temperatura máxima de trabajo | ΔC/C₀% en el rango de temperatura de trabajo |
|---|---|---|
| X = −55 °C (−67 °F) | 4 = +65 °C (+149 °F) | P = ±10% |
| Y = −30 °C (−22 °F) | 5 = +85 °C (+185 °F) (resaltado) | R = ±15% |
| Z = +10 °C (+50 °F) (resaltado) | 6 = +105 °C (+221 °F) | L = ±15%, +15/−40% above 125 °C [11] |
| | 7 = +125 °C (+257 °F) | S = ±22% |
| | 8 = +150 °C (+302 °F) | T = +22/−33% |
| | 9 = +200 °C (+392 °F) | U = +22/−56% (resaltado) |
| | | V = +22/−82% |

(Nota: la fila resaltada con círculo rojo confirma el ejemplo Z5U → Z=+10°C, 5=+85°C, U=+22/−56%.)

---

## Página 25 — Cerámicos Clase 2: tipos de dieléctrico más usuales

Título "CERÁMICOS CLASE 2 – TIPOS DE DIELÉCTRICO".

Texto: Los valores más usuales fabricados (pero no los únicos) son los siguientes:

- **X8R** (−55/+150, ΔC/C₀ = ±15%)
- **X7R** (−55/+125 °C, ΔC/C₀ = ±15%)
- **X6R** (−55/+105 °C, ΔC/C₀ = ±15%)
- **X5R** (−55/+85 °C, ΔC/C₀ = ±15%)
- **X7S** (−55/+125 °C, ΔC/C₀ = ±22%)
- **Z5U** (+10/+85 °C, ΔC/C₀ = +22/−56%)
- **Y5V** (−30/+85 °C, ΔC/C₀ = +22/−82%)

---

## Página 26 — Cerámicos Clase 2: codificación IEC

Título "CERÁMICOS CLASE 2 – CODIFICACIÓN IEC".

Texto: Si bien la codificación según la norma IEC no es tan empleada como la EIA, son varios los fabricantes que la utilizan. Agrega en el código la variación porcentual de la capacidad en relación al voltaje de trabajo. Ejemplo: El Z5U sería **2E6**, pues 2E es +22/−56% y el 6 es +10°C a +85°C.

Dos tablas lado a lado:

Tabla 1 — Código de capacidad:

| Código IEC de capacidad | ΔC/C₀% sin tensión | ΔC/C₀% a tensión nominal |
|---|---|---|
| 2B | ±10% | +10/−15% |
| 2C | ±20% | +20/−30% |
| 2D | +20/−30% | +20/−40% |
| 2E | +22/−56% (resaltado) | +22/−70% |
| 2F | +30/−80% | +30/−90% |
| 2R | ±15% | – |
| 2X | ±15% | +15/−25% |

Tabla 2 — Código de rango de temperatura:

| Código IEC de rango de temperatura de trabajo | Rango de temperatura de trabajo |
|---|---|
| 1 | −55 … +125 °C |
| 2 | −55 … +85 °C |
| 3 | −40 … +85 °C |
| 4 | −25 … +85 °C |
| 5 | (−10 … +70) °C |
| 6 (resaltado) | +10 … +85 °C |

---

## Página 27 — Cerámicos Clase 2: equivalencia EIA e IEC

Título "CERÁMICOS CLASE 2 – EQUIVALENCIA EIA e IEC".

Texto: Algunos códigos de IEC tienen su equivalente en EIA, por ejemplo:

- **X7R** se corresponde con **2X1**
- **Z5U** se corresponde con **2E6**
- **Y5V** similar a **2F4**, pero con: ΔC/C₀ = +30/−80% en vez de +30/−82%
- **X7S** similar a **2C1**, pero con: ΔC/C₀ = ±20% en vez de ±22%
- **X8R** no tiene equivalente en IEC

---

## Página 28 — Cerámicos Clase 2: Capacitancia vs Temperatura (vs NP0 Clase 1)

Título "CERÁMICOS CLASE 2 – Capacitancia vs temperatura".

Texto: Comparación de ΔC/C₀% entre algunos tipos de Clase 2 con el NP0 de Clase 1.

Gráfico: eje Y **ΔC/C₀ (%)** de −80 a 0 (aprox.); eje X **Temperature (°C)** de −50 a 150. Curvas:
- **NP0** (rojo): prácticamente plana cerca de 0%, con ligera variación dentro de una banda estrecha (amarilla) en todo el rango.
- **X7R** (amarillo/naranja): curva suave con leve joroba positiva cerca de temperatura ambiente y caída moderada hacia los extremos, manteniéndose dentro de una banda verde (~±15%).
- **Z5U** (verde): cae más pronunciadamente a temperaturas altas y bajas, dentro de banda intermedia.
- **Y5V** (azul): la variación más extrema, cayendo hasta cerca de −80% en los extremos de temperatura, dentro de banda violeta (la más ancha).

Conclusión: el orden de estabilidad térmica de mejor a peor es NP0 (Clase 1) > X7R > Z5U > Y5V (todos Clase 2), confirmando que dentro de la Clase 2 hay una gradación amplia de estabilidad según el código EIA.

---

## Página 29 — Cerámicos Clase 2: Capacitancia vs Temperatura (Clase 1 vs Clase 2, dos gráficos)

Título "CERÁMICOS CLASE 2 – Capacitancia vs temperatura".

Texto: Comparación de ΔC/C₀% entre Clase 1 y Clase 2.

Dos gráficos lado a lado, unidos por una flecha roja de "zoom" que indica que el gráfico de la izquierda (Clase 1, escala fina ±7,5% a −10%) es la vista "acercada" de la banda amarilla estrecha alrededor de 0% en el gráfico de la derecha (Clase 1+2 combinados, escala amplia +10% a −80%):

- Gráfico izquierdo (repetición del gráfico de la página 20, Clase 1: P100, NP0, N470, N750).
- Gráfico derecho (repetición del gráfico de la página 28, Clase 1 NP0 + Clase 2 X7R/Z5U/Y5V), con las mismas bandas de color.

Conclusión visual: la escala de variación de capacidad de los cerámicos Clase 2 (decenas de %) es un orden de magnitud mayor que la de los Clase 1 (unidades de %), razón por la cual en el gráfico combinado la curva NP0 se ve como una línea casi plana.

---

## Página 30 — Cerámicos Clase 2: Capacitancia vs Voltaje

Título "CERÁMICOS CLASE 2 – Capacitancia vs voltaje".

Texto: Los capacitores cerámicos cambian su capacitancia en función del voltaje entre placas. Este efecto es mucho más notorio en los dieléctricos ferroeléctricos, por lo que los capacitores clase 2 se ven mucho más afectados. Este comportamiento genera alinealidades; por ejemplo, en circuitos de audio puede ser un factor adicional a la distorsión armónica. El valor nominal de capacidad se mide a una tensión entre 0,5V a 1V.

Dos gráficos:

1. **Variación de la capacidad para un cerámico Clase 2 de 25V nominal comparado con un Clase 1 NP0**. Eje Y ΔC/C₀ (%) de −75 a 0; eje X "% of rated voltage" de 0 a 100. Curvas: **NP0** (rojo, plana en 0%), **X7R** (verde, cae suavemente hasta ~−20% al 100%), **Z5U** (azul, cae hasta ~−50%), **Y5V** (negro, cae hasta ~−75%, la más afectada).

2. **Variación de la capacidad para un cerámico X7R de diferente V nominal. Uno de 100V usado a 25V cae menos que uno de 25V usado a 25V**. Eje Y ΔC/C₀ (%) de −100 a 0; eje X "Applied DC voltage U/U_R (%)" de 0 a 100. Tres curvas de X7R según su voltaje nominal: **X7R 25V** (amarillo, cae más rápido, hasta ~−50% cerca del 100%), **X7R 100V** (naranja, intermedio), **X7R 400V** (azul, cae más pronunciadamente después del 50%, alcanzando ~−90-100% cerca del 100%). Conclusión: a igual tensión aplicada absoluta, un capacitor de mayor voltaje nominal (que trabaja a un % menor de su rated voltage) sufre menor caída porcentual de capacidad.

---

## Página 31 — Cerámicos Clase 2: Capacitancia vs Frecuencia

Título "CERÁMICOS CLASE 2 – Capacitancia vs frecuencia".

Texto: Los capacitores también cambian su capacitancia con la frecuencia. Los dipolos del dieléctrico tienen una constante de tiempo de rotación, y van acompañando el giro generado por el cambio de signo del voltaje con mayor dificultad a medida que la frecuencia crece, reduciéndose así su permitividad efectiva.

Gráfico: eje Y **ΔC/C₀ (%)** de −15 a 0; eje X **Frequency (kHz)**, escala logarítmica de 1 a 1000+ kHz. Curvas: **NP0** (rojo, plana en 0% en todo el rango), **X7R** (verde, cae progresivamente hasta ~−10% cerca de 1000kHz), **Y5V** (azul, cae más rápido y más, hasta ~−15% ya antes de 1000kHz).

Subtítulo: "Variación de la capacitancia con la frecuencia para un cerámico Clase 2 X7R y Y5V, comparado con un Clase 1 NP0".

---

## Página 32 — Cerámicos Clase 2: Capacitancia vs Tiempo (envejecimiento)

Título "CERÁMICOS CLASE 2 – Capacitancia vs tiempo".

Texto: La polarización de los dieléctricos ferroeléctricos decae con el tiempo, reduciendo así su permitividad y consecuentemente la capacitancia del capacitor. A este fenómeno se lo denomina "envejecimiento", y afecta principalmente a los cerámicos Clase 2, ya que son los que usan este tipo de dieléctrico. Es más veloz al comienzo, estabilizándose finalmente en un valor constante. En los Clase 1 también ocurre, pero es mucho menor.

Gráfico: eje Y **ΔC/C₀ (%)** de −30 a 0; eje X **Operating time (h)**, escala logarítmica de 1 a 10000 horas. Curvas: **NP0** (rojo, plana en 0%), **X7R** (verde, cae gradualmente hasta ~−10% a 10000h), **Z5U** (azul, cae hasta ~−20%), **Y5V** (negro, cae hasta ~−30%, la de mayor envejecimiento).

Nota aclaratoria: "10.000 horas a 8hr/día, 365 días al año, son 3,5 años" — contextualiza la escala temporal del eje X en términos de uso real.

---

## Página 33 — Cerámicos Clase 2: Absorción dieléctrica

Título "CERÁMICOS CLASE 2 – Absorción dieléctrica".

Texto: Se denomina absorción dieléctrica (soakage) al efecto por el cual un capacitor que ha sido totalmente descargado a 0 volt, retoma carga espontáneamente. Por este motivo los grandes capacitores, particularmente los supercapacitores de muchos faradios, cuando se entregan de fábrica o están fuera de uso, se mantienen cortocircuitados con un alambre conductor, pues un eventual cortocircuito entre bornes puede generar altísimas corrientes, causando, por ejemplo, un incendio.

Gráfico: "Voltage Rebound Due to Soakage in Capacitors". Eje Y voltaje de 0.00V a 0.14V; eje X "Time in Seconds" de 0 a 420. Dos curvas: **Multilayer Ceramic (1 µF)** (azul, sube rápido y se estabiliza alrededor de 0.12-0.13V con algo de ruido/escalones) y **Aluminum Electrolytic (220 µF)** (rojo, sube más rápido inicialmente pero se estabiliza en un valor algo menor, alrededor de 0.10-0.12V).

Valores típicos citados en el texto:
- Clase 1, NP0: de hasta 0,3% a 0,6% del voltaje original.
- Clase 2, X7R: de hasta 2,0% a 2,5% del voltaje original.

---

## Página 34 — Capacitores cerámicos: ejemplos de oferta comercial (Digikey)

Título "CAPACITORES CERÁMICOS", subtítulo "Ejemplos de oferta en Digikey".

Comparación Clase 1 vs Clase 2:

| | Clase 1 | Clase 2 |
|---|---|---|
| Capacitancia | desde 0,1pF a 2 µF | desde 0,1pF a 470 µF |
| Voltaje | desde 4V a 50.000V | desde 2,5V a 30.000V |
| Formato | 87% SMD, 13% de orificio | 93% SMD, 7% de orificio |

Ejemplo de búsqueda concreto: capacitor de 10nF, ±10%, 25V, −55°C a 125°C:

- **Clase 1**: sólo NP0 o U2J, cuerpo de 1,6mm x 0,8mm, a U$S 0,5 x1. 82% de los que tienen son SMD, y 18% son de orificio.
- **Clase 2**: sólo X7R, cuerpo de 0,6mm x 0,3mm, a U$S 0,1 x1. Sólo SMD, no disponen de orificio para este valor.

---

## Página 35 — Mayor valor de Clase 1 en Digikey (Kemet)

Título "MAYOR VALOR DE CLASE 1 EN DIGIKEY".

Producto: **Kemet, L1GN30C205KA10** — 2µF, NP0, largo 25mm. Precio: U$S 110,87 x1 / U$S 91,75 x1000. Stock: 15 en stock.

Imagen: render 3D de un capacitor apilado tipo "stack" con múltiples terminales pin (through-hole), aspecto de módulo rectangular con pines metálicos en ambos lados.

Texto adicional (recuadro producto): "KEMET Power Solutions - Military Case Code (KPS-MCC), High Temperature SMPS Ceramic Stacked Capacitors combine a robust and proprietary C0G/NPO base metal electrode (BME) dielectric system with a durable lead frame technology for high temperature and high power SMPS applications. These devices are specifically designed to withstand the demands of harsh industrial environments such as down-hole oil exploration and automotive/avionics engine compartment circuitry."

Recuadro de características "KPS-MCC High Temperature 200°C SMPS Stacks 50 – 2,000 VDC (Industrial Grade)":
- Straight Pin lead wires for "through-hole" mounting.
- Formed "J" and "L" lead wires for surface mounting.
- Operating temperature range of −55° to +200°C.
- Military-style case codes (MCC) 3, 4, and 5.
- DC voltage ratings of 50 − 2,000 VDC.
- Capacitance offerings ranging from 4.7 nF − 2.0 µF.
- Industrial grade.
- High frequency performance and bulk capacitance in a reduced footprint.
- Low ESR and ESL.
- High thermal stability.
- High ripple current capability.

---

## Página 36 — Mayor valor de Clase 2 en Digikey (Nippon Chemi-Con, parte 1)

Título "MAYOR VALOR DE CLASE 2 EN DIGIKEY".

Dos productos con foto:

1. **680µF ±20% 16V Ceramic Capacitor Y5U (E) Radial**, 28x20x8mm. Stock=0. (foto: componente gris rectangular con marcado "1E477 3S 29", terminales radiales, marca Nippon Chemi-Con).
2. **470µF ±20% 25V Ceramic Capacitor X7R Radial**, 29x20x12mm, U$S 42,36 x10. (foto: componente azul con recubrimiento, terminales radiales).

Debajo, ficha técnica genérica "DIPPED RADIAL LEAD MULTILAYER CERAMIC CAPACITORS" — serie **THD Series** (Nippon Chemi-Con), con sello "RoHS Compliant". Diagrama de despiece del componente con etiquetas: Coating Resin, Ceramic Dielectric, Termination, Solder (Pb-free), Internal Electrode, Lead Wire.

Features listados:
1. Small size and large capacitance, high ripple current.
2. Temperature characteristic is Y5U in EIA code.
3. Superior humidity characteristic and long life.
4. Excellent noise absorption.
5. Resin (UL94 V-0) used for coating.

Applications listadas:
1. Automotive equipments.
2. Smoothing circuit of switching mode AC-DC or DC-DC converter.
3. Noise suppressor for various kinds of equipments.
4. By-pass or decoupling circuits.

---

## Página 37 — Mayor valor de Clase 2 en Digikey (Taiyo Yuden X6S)

Título "MAYOR VALOR DE CLASE 2 EN DIGIKEY".

Producto: **470µF ±20% 2.5V Ceramic Capacitor X6S**, formato **1812 (4532 Metric)**. Precio: U$S 8,45 x1 y U$S 6,01 x100.

Captura de ficha Digikey del producto **PMK432C6477MM-T** (Taiyo Yuden):
- Digi-Key Part Number: 587-4367-6-ND.
- Manufacturer: Taiyo Yuden.
- Manufacturer Part Number: PMK432C6477MM-T.
- Description: CAP CER 470UF 2.5V X6S 1812.
- Manufacturer Standard Lead Time: 17 Weeks.
- Detailed Description: 470µF ±20% 2.5V Ceramic Capacitor X6S 1812 (4532 Metric).
- Documents & Media: Datasheet, Video File "TAIYO YUDEN MLCCs", Featured Product "470 µF Multilayer Ceramic Capacitor", EDA/CAD Models, Online Catalog "M Series, General Purpose".
- Price break: 1 unidad = $8.45; 10 = $7.514 c/u ($75.14); 100 = $6.0113 c/u ($601.13).

Foto: chip MLCC SMD grande de color gris/negro con terminales metálicos en los extremos (formato 1812).

---

## Página 38 — Capacitor cerámico de muy alto voltaje (TDK Y5S)

Producto: **700pF ±10% 50000V (50kV) Ceramic Capacitor Y5S Disk, Metal Fitting**, dimensiones **1.496" Dia x 1.299" L (38.00mm x 33.00mm)**. Precio: U$S 81,59 x1 / U$S 66,29 x100.

Captura de ficha Digikey del producto **FHV-10AN** (TDK Corporation):
- Digi-Key Part Number: 445-2237-ND.
- Manufacturer: TDK Corporation.
- Manufacturer Part Number: FHV-10AN.
- Description: CAP CER 700PF 50KV Y5S DISK.
- Manufacturer Standard Lead Time: 12 Weeks.
- Detailed Description: 700pF ±10% 50000V (50kV) Ceramic Capacitor Y5S Disk, Metal Fitting - Threaded.
- Stock: 12 In Stock, "Can ship immediately".
- Documents & Media: Datasheets "FHV Series", Featured Product "Ultra-High-Voltage Metal Fitting Terminal Capacitors", Online Catalog "FHV Series".
- Price break: 1 = $81.59; 10 = $76.494 ($764.94); 100 = $66.2948 ($6,629.48).

Foto: componente cilíndrico marrón/negro tipo "aislador" con rosca metálica y perno central, aspecto robusto tipo aislante de alta tensión (bushing).

---

## Página 39 — Capacitor cerámico de muy alto voltaje (Vishay Z5U axial)

Producto: **3300pF −20%, +80% 30000V (30kV) Ceramic Capacitor Z5U Axial**. Precio: U$S 27,81 x50.

Ficha de fabricante Vishay: "**660C, 660R — Vishay Cera-Mite**. High Voltage Ceramic DC Disc Capacitors with Axial Leads, 10 kVDC to 30 kVDC."

Features:
- Class 1 and class 2 ceramic.
- High insulation resistance.
- Epoxy encapsulated.
- Wide capacitance range.
- Ceramic single-layer capacitor.
- Material categorization: for definitions of compliance please see www.vishay.com/doc?99912.
- Sello "RoHS*" (con asterisco de compliance).

Foto: dos capacitores de disco color rojo/naranja, terminales axiales rectos, marcados "660" y otro código parcialmente visible.

---

## Página 40 — Capacitor de desacople X2Y (feedthrough): introducción y circuitos

Título "CERÁMICOS – Capacitor de desacople X2Y (feedthrough)".

Texto: Diseñados específicamente con una ESL (inductancia serie equivalente) ultra baja, para una alta eficiencia en el filtrado de EMI (interferencia electromagnética) y para desacople de señal. Es común usar dieléctrico NP0 (clase 1) o X7R o X5R (clase 2). En el circuito 1 vemos su uso en la reducción de ruido en modo común, y en el circuito 2 en modo diferencial.

**Circuit 1** (reducción de ruido en modo común): esquema con **Pwr 1** y **Pwr 2** como entradas, un componente X2Y (representado con símbolo de capacitor de 3 terminales) conectado entre ambas líneas de potencia y **GND**, mostrando cómo el X2Y deriva el ruido común de ambas líneas a tierra simultáneamente a través de un único componente integrado.

**Circuit 2** (reducción de ruido en modo diferencial): esquema con **Pwr** y **GND**, mismo símbolo X2Y conectado entre la línea de potencia y GND, en configuración distinta para atacar el ruido diferencial.

Debajo, un esquema de aplicación más completo: un amplificador de instrumentación **AD8221 (U1)**, con entradas **+IN** y (implícita −IN vía R1B), resistencias de ganancia **R1A = 4.02kΩ 1%** y **R1B = 4.02kΩ 1%** conectadas a **RG**, un componente **X2Y** en la entrada con capacitor **C1 = 10nF**, capacitores de desacople de alimentación **C3 = 330nF** y **C4 = 10nF** en **+Vs**, y **C5 = 330nF** y **C6 = 10nF** en **−Vs**, con salida **V_OUT** (pin 6) y numeración de pines del IC (1 a 8) visible. Este circuito ilustra el uso práctico del X2Y como filtro de entrada de un amplificador de instrumentación de precisión.

*(Nota de confianza: el esquema del amplificador de instrumentación tiene texto pequeño; los valores de componentes fueron legibles pero se recomienda una revisión visual humana para confirmar la numeración exacta de pines del AD8221 si es crítica.)*

---

## Página 41 — Capacitor de desacople X2Y: construcción interna

Título "CERÁMICOS – Capacitor de desacople X2Y (feedthrough)".

Diagramas de construcción interna del componente X2Y:

- Arriba: descomposición esquemática — dos electrodos "A" (rojo) y "B" (azul) enfrentados en forma de flechas opuestas, que al sumarles ("+") un conjunto de **"Shield electrodes"** (electrodos de blindaje, en gris, apilados) dan como resultado ("=") la estructura completa con electrodos **G1** y **G2** (blindajes/tierra) rodeando a A y B.
- Medio: vista de corte de un chip con terminal **A** (rojo, izquierda) y **B** (azul, derecha), y dos terminales de blindaje **G** arriba y abajo (verde), mostrando las capas internas alternadas de A, B y G.
- Abajo: símbolo esquemático del componente de 4 terminales — **A** arriba, **B** abajo, **G1** a la izquierda y **G2** a la derecha, representando dos capacitores integrados que comparten los electrodos de blindaje/tierra (G).
- Fotos de chips SMD reales: uno marcado con G1/G2 en los extremos superiores y A/G1/B/G2 en las esquinas, mostrando la disposición física de los 4 terminales en un chip rectangular tipo MLCC.

Conclusión: la construcción X2Y integra en un solo chip dos capacitores (A-G y B-G) que comparten un electrodo común de blindaje, lo que reduce drásticamente la inductancia serie equivalente respecto de usar dos capacitores discretos independientes.

---

## Página 42 — Capacitor de desacople X2Y: presentaciones físicas de potencia

Título "CERÁMICOS – Capacitor de desacople X2Y (feedthrough)".

Fotografías de tres capacitores feedthrough de mayor tamaño/potencia (no son los chips SMD miniatura de la página anterior, sino versiones de mayor voltaje/corriente para paso de conductor):

- Componente axial pequeño tipo resistor/capacitor con cuerpo negro y banda dorada/cobre, terminal pasante recto (feedthrough simple).
- Componente cilíndrico plateado grande con rosca externa, terminal pasante central, y un juego de tuercas/arandelas de montaje (feedthrough roscado tipo "stud").
- Componente cilíndrico metálico con terminal superior tipo tornillo/perno, cuerpo con marcado parcialmente visible, montaje similar a un pasamuros.

Estas imágenes ilustran variantes constructivas del capacitor feedthrough para aplicaciones de mayor potencia (filtrado EMI en paneles, gabinetes, líneas de alimentación industriales).

---

## Página 43 — Capacitor de desacople X2Y: respuesta en frecuencia (S21)

Título "CERÁMICOS – Capacitor de desacople X2Y (feedthrough)".

Gráfico: eje Y **s21 (dB)** de −70 a 0; eje X **Frequency (MHz)**, escala logarítmica de 0.01 a 10000. Tres curvas, todas en forma de "V" (mínimo de atenuación en una frecuencia de resonancia, luego suben de nuevo):

- **Standard capacitor** (rojo): mínimo (mayor atenuación) alrededor de ~17MHz, con valor mínimo de aproximadamente −55dB; sube más rápidamente después de la resonancia (menor rango efectivo de filtrado a alta frecuencia).
- **X2Y — Opposing current flow with one ground** (violeta claro): mínimo desplazado a mayor frecuencia (~30MHz aprox.), atenuación algo mejor.
- **X2Y — Opposing current flow with dual ground** (azul oscuro): el mejor desempeño, mínimo más profundo (cercano a −65/−70dB) y desplazado a mayor frecuencia (~34MHz), manteniéndose con mejor atenuación en un rango más amplio antes de degradarse a alta frecuencia.

Anotaciones con diagramas pequeños de flujo de corriente:
- Flecha roja apuntando al mínimo del "Standard cap": rótulo **"SRF 17MHz = 880pH"** (frecuencia de resonancia propia y la inductancia parásita equivalente), con icono de un capacitor estándar mostrando el flujo de corriente ("Current") en una sola dirección/capa.
- Flecha azul apuntando al mínimo de la curva X2Y de doble tierra: rótulo **"SRF 34MHz = 110pH"**, con icono del capacitor X2Y mostrando flujos de corriente opuestos ("Current" en direcciones contrarias en capas adyacentes), lo que cancela parcialmente la inductancia parásita (ESL mucho menor: 110pH vs 880pH).

Conclusión: la topología X2Y, al hacer circular las corrientes en sentidos opuestos dentro de capas adyacentes, cancela campos magnéticos y reduce la ESL de 880pH (capacitor estándar) a 110pH, desplazando la frecuencia de auto-resonancia (SRF) de 17MHz a 34MHz y mejorando la atenuación de EMI en un rango de frecuencias más amplio.

---

## Página 44 — Capacitores cerámicos de potencia

Título "CERÁMICOS – Capacitores de potencia".

Texto: Los capacitores cerámicos de potencia de Clase 1 se utilizan, principalmente, por ejemplo en los osciladores de grandes plantas transmisoras de radio, donde son necesarias las buenas características propias de esa clase. Los de Clase 2 se usan en líneas de transmisor de potencia, hornos de inducción, fuentes de potencia de alto voltaje, etc. Las imágenes muestran diferentes presentaciones de cerámicos de potencia.

Fotografías:
- Foto grande (izquierda, pie de foto "Cerámicos de potencia en una planta transmisora"): interior de una sala/gabinete industrial mostrando bobinas de cobre en espiral y múltiples capacitores cerámicos de potencia de gran tamaño (cuerpos cilíndricos azules/blancos) montados en una estructura de cobre, típico de una etapa de sintonía/adaptación de una planta transmisora de radio.
- Foto de un capacitor tipo disco de gran tamaño, cuerpo amarillo/dorado con terminal central roscado plateado (tipo "doorknob capacitor").
- Foto de un capacitor cilíndrico marrón pequeño con dos terminales axiales tipo lengüeta metálica.
- Foto de un capacitor tipo disco de gran diámetro, cuerpo marrón oscuro, con base de montaje blanca y terminal superior azul roscado.

---

## Página 45 — Conjuntos integrados de capacitores cerámicos (redes SIP)

Título "CERÁMICOS – Conjuntos integrados".

Descripción de tres topologías de redes de capacitores integrados en un único encapsulado tipo SIP (Single In-line Package), cada una con su diagrama esquemático de pines:

1. **Isolated Capacitors (902 Circuit)**: diagrama muestra pares de pines (1-2, 3-4, ... hasta 13-14) cada uno con su propio capacitor aislado entre sí (símbolos de capacitor independientes entre pines consecutivos, con puntos suspensivos "..." indicando repetición). Texto: "These models incorporate 2 to 7 isolated capacitors of equal value, each connected between two pins."

2. **Bussed Capacitors (901 Circuit)**: diagrama muestra una línea de bus común (pin 1) de la cual parten múltiples capacitores individuales hacia cada uno de los pines restantes (2 a 14). Texto: "These models incorporate 3 to 13 capacitors of equal value, each connected between a common bus (Pin 1) and a separate pin."

3. **Dual-Bussed Capacitors (904 Circuit)**: diagrama muestra un bus dual que conecta el pin 1 con el último pin (n), y capacitores individuales conectados entre este bus dual y cada pin intermedio. Texto: "These models incorporate 2 to 12 capacitors of equal value, each connected to a dual buss that connects Pin 1 to the last pin."

Fotografías de productos reales tipo SIP (Single In-line Package):
- Módulo negro con 9-10 pines rectos en fila, tipo peine (formato SIP clásico).
- Chip rectangular marrón/dorado con 8 pines (2 filas de 4) tipo DIP pequeño, con marcado parcial visible.
- Módulo rectangular color ámbar/dorado con múltiples pines en una fila inferior (formato SIP más ancho), similar a un módulo de resistencias o capacitores en red.

Esta página cierra la presentación (última página, 45 de 45).

---

## Notas de confianza / puntos a revisar manualmente

- **Página 5** (diagrama "Fixed capacitors, charge storage principles", en inglés): página puramente gráfica sin respaldo de texto extraído. Los rótulos pequeños "d", "a" y el detalle fino de las curvas U vs distancia fueron interpretados de la imagen renderizada a 150dpi; se recomienda una revisión visual humana si se necesita precisión absoluta en esos detalles menores.
- **Página 9** (gráfico Voltage vs Capacitance / rangos por tecnología): también sin texto extraíble; los límites exactos de cada región de color (blob) fueron estimados visualmente y podrían no ser exactos al píxel; verificar si se requieren valores numéricos precisos.
- **Página 40** (esquema del amplificador de instrumentación AD8221 con X2Y): texto de valores de componentes es pequeño en el render estándar; los valores (R1A/R1B = 4.02kΩ 1%, C1=10nF, C3/C5=330nF, C4/C6=10nF) fueron legibles pero se sugiere confirmación visual si el circuito se va a reproducir con precisión.
- Todas las demás páginas (1–4, 6–8, 10–39, 41–45) contaron con texto extraíble consistente y/o imágenes claramente legibles a la resolución utilizada; confianza de transcripción alta.

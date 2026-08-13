# CAPACITORES — Película Plástica

Fuente: FACULTAD DE INGENIERÍA DEL EJÉRCITO "Gral. Div. Manuel N. Savio" — TECNOLOGÍA ELECTRÓNICA (098R). Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata. Año 2026.

Documento: `02 - U4 - Capacitores Película Plástica.pdf` (54 páginas).

---

## Página 1 — Portada

- FACULTAD DE INGENIERÍA DEL EJÉRCITO "Gral. Div. Manuel N. Savio"
- TECNOLOGÍA ELECTRÓNICA (098R)
- Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata
- Título: **CAPACITORES — Película Plástica**
- Año: 2026
- Incluye el escudo/logo de la Facultad de Ingeniería del Ejército Argentino.

---

## Página 2 — Introducción: técnicas de almacenamiento de carga / Capacitores no polarizados

- Hay tres técnicas para almacenar cargas en un capacitor, y de allí derivan las tres grandes familias existentes.
- Recuadro: **Capacitores no polarizados**
- Los capacitores no polarizados consisten de dos placas (ánodo y cátodo) con un material dieléctrico en el medio (cerámica, mica, vidrio, películas plásticas, etc).
- Diagrama: símbolos de capacitor "Non-Polarized Capacitor" (líneas rectas paralelas) y "Polarized Capacitor" (una placa recta, una curva).

---

## Página 3 — Capacitores polarizados: Electrolíticos

- Recuadro: **Capacitores polarizados — Electrolíticos**
- Los capacitores electrolíticos también consisten de dos placas (ánodo y cátodo), pero el dieléctrico (óxido metálico) sólo está en contacto con el ánodo.
- El contacto con el cátodo se realiza a través de un electrolito (sustancia líquida o sólida, con iones libres que permiten conducción por ella; no es un conductor eléctrico sino un conductor iónico donde no hay conducción de electrones, por ejemplo agua con sal).
- Los electrolitos sólidos están formados por una red rígida de iones a través de la cual otros iones pueden migrar. Se los conoce también como conductores superiónicos.
- Diagrama: cuatro símbolos de capacitor electrolítico con distintas variantes de polaridad (+/-).

---

## Página 4 — Capacitores polarizados: Electroquímicos

- Recuadro: **Capacitores polarizados — Electroquímicos**
- Los capacitores electroquímicos o **Supercapacitores**, que también consisten de dos placas (ánodo y cátodo), no poseen el dieléctrico convencional.
- La acumulación de cargas ocurre por un proceso electrostático llamado de **doble capa (Double-Layer)** entre el electrodo y el electrolito, y un proceso electroquímico de **óxido reducción (redox)**.
- Ilustración: personaje caricaturesco "SUPER CAPACITOR" (superhéroe con capacitor cilíndrico como cabeza/torso, capa, símbolo de rayo).

---

## Página 5 — Fixed capacitors, charge storage principles (diagrama comparativo)

Diagrama técnico (en inglés) con tres bloques de construcción interna y sus curvas de tensión U vs distancia d dentro del dieléctrico:

1. **Ceramic-, Film capacitors, etc.** — corte transversal: Electrodo (+) | dieléctrico cerámico/film (relleno naranja, etiquetado "d" = distancia) | Electrodo (−). Rótulo: "Ceramic, Film (dieléctric) — electrostatic storage". Gráfico U vs d: recta descendente lineal desde U máximo en el electrodo positivo hasta 0 en el electrodo negativo (caída de tensión uniforme a través de todo el espesor del dieléctrico).

2. **Electrolytic capacitors** — corte transversal: Rough anode (+) | capa de óxido delgada "d" (dieléctrico, rotulada con flecha) | Electrolyte (Cathode) "a" | Cathode terminal (−). Rótulo: "Oxide layer (dieléctric) — electrostatic storage". Gráfico U vs d: caída de tensión abrupta y muy concentrada en la delgadísima capa de óxido (d), luego prácticamente plana (0) a través del electrolito (a). Nota: "negligible for solid polymer electrolyte" (la caída en el electrolito es despreciable para electrolito de polímero sólido).

3. **Supercapacitors (Electro-chemical capacitors)**, con dos subtipos:
   - **Double-layer capacitors**: Anode electrode (+) | Electrolyte | Cathode electrode (−), con capas "a" en ambos extremos (doble capa de Helmholtz). Rótulo: "Helmholtz layers — electrostatic storage".
   - **Pseudo-capacitors**: Anode electrode (+) | Electrolyte | Cathode electrode (−). Rótulo: "Charge transfer, redox reactions — electrochemical storage".
   - Gráfico U vs d combinado: caída de tensión escalonada en ambos extremos (zonas "a") con una meseta en el medio, algo menor que en el caso de doble capa pura.

Conclusión que debe extraerse: los capacitores cerámicos/película almacenan carga por un mecanismo puramente electrostático con caída de tensión distribuida uniformemente en todo el dieléctrico sólido; los electrolíticos concentran la caída de tensión en una capa de óxido extremadamente fina; los supercapacitores combinan almacenamiento electrostático (doble capa) y electroquímico (redox), con menor caída de tensión por la enorme superficie efectiva del electrolito.

---

## Página 6 — Clasificación: NO POLARIZADOS (árbol)

Diagrama de árbol jerárquico:

```
NO POLARIZADOS
├── CERÁMICOS
│   ├── CLASE 1 → P100, NP0, N150, N220
│   ├── CLASE 2 → X7R, 5ZU, Y5V, X7S, X8R
│   └── CLASE 3 (tachada con X, en rojo — ya no se fabrica/usa)
├── (flecha central hacia abajo) → MICA
└── PELÍCULA
    ├── PELÍCULA METALIZADA
    └── LÁMINA METÁLICA
        └── (ambas ramas convergen en) PAPEL | PP, PET, PEN, PPS, PTFE
```

Nota: PAPEL aparece como opción bajo Película Metalizada; PP/PET/PEN/PPS/PTFE aparecen como materiales comunes a Película Metalizada y Lámina Metálica.

---

## Página 7 — Clasificación: POLARIZADOS (árbol)

Diagrama de árbol jerárquico:

```
POLARIZADOS
├── ELECTROLÍTICOS
│   ├── ALUMINIO → HÚMEDO, POLYMERO HÍBRIDO, POLYMERO SÓLIDO
│   ├── TANTALIO → HÚMEDO, MnO2 SÓLIDO, POLYMERO SÓLIDO
│   └── NIOBIO → POLYMERO SÓLIDO, MnO2 SÓLIDO
└── ELECTROQUÍMICOS
    ├── Doble capa (Double Layer)
    └── Pseudo Capacitor
        └── (ambos convergen en) Supercapacitor Híbrido
```

---

## Página 8 — Participación de cada tipo (gráfico de barras apiladas)

Título: **PARTICIPACIÓN DE CADA TIPO**

- Barra "TOTAL" apilada de abajo hacia arriba: PELÍCULA (delgada, amarilla, en la base) → ELECTROLÍTICO (verde) → CERÁMICO (rosa, el segmento más grande, ocupa más de la mitad de la barra).
- Segunda barra pequeña a la izquierda, apilada: SUPERCAPACITOR (base, muy fina) → OTROS (violeta) → MICA (verde agua) — desglose del segmento "no mostrado explícitamente" del total, señalado con flecha roja.
- Tercera barra a la derecha (desglose de ELECTROLÍTICO), apilada: NIOBIO (base) → TANTALIO (verde agua) → ALUMINIO (beige, el más grande) — señalado con flecha roja desde el segmento Electrolítico.
- Anotaciones de texto junto a la barra Total:
  - ALUMINIO: 90% húmedo, 10% polímero
  - TANTALIO: 10% húmedo, 90% polímero/MnO2
- Conclusión: el cerámico domina el mercado total de capacitores no polarizados/polarizados combinados; dentro de los electrolíticos, el aluminio es mayoritariamente húmedo y el tantalio es mayoritariamente polímero/MnO2 sólido.

---

## Página 9 — Voltage vs Capacitance (mapa de aplicación por familia)

Gráfico log-log: eje Y = **Voltage** (1 V a 100 kV), eje X = **Capacitance** (1 pF a 1 MF). Regiones (áreas cerradas, tipo "burbuja") por familia tecnológica:

- **Ceramic capacitors**: región inferior izquierda, bajas tensiones (aprox. 1 V–100 V) y bajas capacitancias (1 pF–1 µF).
- **Plastic film capacitors**: región grande que cubre tensiones medias-altas (10 V hasta ~50 kV) y capacitancias bajas-medias (1 nF–100 µF aprox), la de mayor extensión vertical (mayor rango de tensión).
- **Power capacitors**: región superior derecha, las tensiones más altas (hasta ~100 kV) con capacitancias medias (1 µF–1 mF).
- **Aluminum electrolytic capacitors**: región central, tensiones bajas-medias (10 V–500 V) y capacitancias medias-altas (1 µF–1 mF).
- **Tantalum capacitors with solid electrolyte**: región pequeña dentro/cerca de la de aluminio electrolítico, señalada con flecha verde, tensiones bajas (~10-100V) capacitancias medias.
- **Double-layer and supercapacitors**: región inferior derecha, tensiones muy bajas (1 V–10 V) pero capacitancias enormes (1 F–1 kF, hasta 1 MF).

Conclusión: los capacitores de película plástica son los que cubren el rango más amplio de tensión (desde decenas de volts hasta decenas de kV) entre todas las familias, sirviendo tanto para aplicaciones de baja tensión como de potencia/alta tensión.

---

## Página 10 — Capacitores de Película Plástica (fotografía 1)

- Título: **Capacitores de Película Plástica**
- Fotografía de una colección de capacitores de película sobre fondo textil beige: cajas rectangulares azules grandes (2, con terminales inferiores), cajas rectangulares amarillas y rojas más pequeñas (radiales, con dos patas), un capacitor montado sobre una pieza de madera/PCB con dos orificios, capacitores pequeños rojos y amarillos (radiales), y un capacitor axial (cilíndrico, con marcas "47n 5%, 63V=KS, 444 Ko").
- Sin texto adicional de cuerpo, es una diapositiva de sólo imagen ilustrativa mostrando la variedad de formatos comerciales.

---

## Página 11 — Capacitores de Película Plástica (fotografía 2)

- Título: **Capacitores de Película Plástica**
- Fotografía superior izquierda: capacitores rojos rectangulares tipo "WIMA Snubber Cap" (15 µF 400-250~, 0,068 µF 1000-600~, 0,47 µF 1000-600~) con terminales tipo lengüeta/faston.
- Fotografía superior derecha: capacitor cilíndrico grande amarillo/rojo "WIMA CTO MKP", 10 µF, 1200 VDC / 500 VAC, ±5% W2, con terminal roscado superior tipo perno.
- Fotografía inferior izquierda: capacitor axial blanco cilíndrico ".1uF ±5%, 630VDC EF".
- Fotografía inferior derecha: cuatro capacitores SMD negros rectangulares con marcas "1.0/63", "0.47µF 63V", "0.47µF 63V", "2.2/63".
- Diapositiva de sólo imagen, sin texto de cuerpo adicional.

---

## Página 12 — Tipos (árbol de clasificación de Película)

Diagrama de árbol:

```
PELÍCULA
├── PELÍCULA METALIZADA
│   └── PAPEL
└── LÁMINA METÁLICA
    └── PP, PET, PEN, PPS, PTFE
```

(Nota: mismo esquema que en la página 6, pero centrado sólo en la rama "Película", como introducción a la sección siguiente.)

---

## Página 13 — De Lámina Metálica (Film/foil o metal foil)

- Cada electrodo es una lámina metálica, de aluminio o zinc, del tipo del papel de aluminio usado para envolver alimentos.
- El dieléctrico es una película plástica extremadamente delgada. El espesor y el tipo de plástico empleado depende de las características que se desean para el capacitor.
- Las láminas metálicas se enrollan con la película plástica entre ellas, formando un rollo cilíndrico que, en algunos casos, se prensa para darle forma oval y que ocupe menos espacio en el circuito impreso.
- Este tipo se caracteriza, particularmente, por una **muy alta resistencia a los picos de corriente** (resaltado en rojo en el original).
- Diagrama: rollo enrollado tipo "jelly roll" mostrando capas alternadas azules (lámina metálica de aluminio o zinc) y amarillas (película plástica o papel), con etiquetas "Lámina metálica (aluminio o zinc)" y "Película plástica o papel".

---

## Página 14 — De Película Metalizada (Metallized film)

- Es enteramente similar al anterior, pero los electrodos son de aluminio depositado en un proceso al vacío, con lo que se obtiene una camada mucho más delgada (~0.03 µm), sobre los mismos tipos de películas plásticas anteriores o sobre papel.
- La deposición metálica puede ser sobre una única cara de la película plástica, o sobre ambas caras.
- Con esta técnica se obtienen capacitores de mayor capacitancia y menor tamaño que con la técnica anterior, aunque resultan menos resistentes a los picos de corriente.
- Sin diagrama en esta página (sólo texto).

---

## Página 15 — Proceso de fabricación (diagrama de flujo de producción)

Diagrama de flujo con 10 etapas ilustradas, en dos filas:

Fila 1 (izquierda a derecha):
1. **Metalizado de la película**: dibujo de "Vacuum deposition system" — un disco metálico (fuente de evaporación) deposita metal sobre "Plastic film" produciendo "Metallized film".
2. **Cortado del rollo en rodajas**: "Metallized mother roll" cilíndrico se corta en "Mother roll slitted for winding" (varios rollos angostos).
3. **Enrollado del capacitor**: "High speed winder" — las tiras se enrollan a alta velocidad para formar los capacitores individuales.

Fila 2 (izquierda a derecha):
4. **Impregnación**: inmersión en "Silicone oil tank" (tanque de aceite de silicona).
5. **1ª Prueba de calidad**: detección de "Defects burned away" (defectos quemados/eliminados mediante descarga).
6. **Contactos laterales**: proceso "Schoopage" (metalizado por rociado/spray de los extremos del rollo para formar los contactos).
7. **Prensado**: aplanado mecánico del rollo cilíndrico.

Fila 3 (izquierda a derecha):
8. **Soldado de los terminales**.
9. **Revestimiento o caja plástica**.
10. **Ensayo final**: equipo de medición mostrando "100% C, tan δ, Z" (se verifica capacitancia, factor de disipación e impedancia en el 100% de las unidades).

---

## Página 16 — Proceso de fabricación (construcción interna / capas)

- Ilustración comparativa de dos "sándwiches" de capas antes del enrollado:
  - **Lámina metálica (gruesa)**: capas alternadas gris oscuro (metal) y amarillo (dieléctrico), metal grueso.
  - **Película plástica metalizada (delgada)**: capas alternadas con metalización mucho más delgada sobre película amarilla.
- Fotografía a la derecha: rollo de capacitor de película terminado, cilíndrico, con dos terminales axiales, visto de perfil (extremos plateados/metalizados, cuerpo enrollado con hilo/refuerzo visible).
- Diagrama de corte transversal (sección) del capacitor completo, de afuera hacia adentro, con etiquetas (flechas rojas) señalando cada capa:
  - **Caja plástica o revestimiento epoxi** (capa exterior gris punteada)
  - **Película protectora**
  - **Lámina metálica o metalización (electrodos)** (franjas amarillas)
  - **Película plástica (dieléctrico)** (franjas negras/oscuras entre las amarillas)
  - **Contacto eléctrico**
  - **Terminal** (patas metálicas que salen por ambos lados)

---

## Página 17 — Proceso de fabricación: contactos de los extremos del rollo

- Los contactos en los extremos del rollo conectan todas las vueltas de un extremo a uno de los terminales, y todas las del otro extremo, al otro terminal.
- Esta conexión, contrariamente a la de los electrolíticos (que se conectan al inicio o fin del rollo), hace que la corriente vaya de un lateral al otro, en un camino mucho más corto, como si fueran muchos capacitores en paralelo.
- Como resultado se obtiene una **muy baja ESR y ESL**, en comparación con electrolíticos de similar valor, y un rango de frecuencias mayor, muy útil para emplearlos en circuitos de eliminación o reducción de picos de tensión o de corriente (**snubbers**) — texto resaltado en rojo.
- Fotografía superior: "Extremos del rollo" — capacitor de película visto de costado mostrando el metalizado plateado en cada extremo, con flecha blanca indicando el sentido/camino de la corriente a través de las vueltas, rotulado "Capacitor de película".
- Fotografía inferior: capacitor electrolítico desarmado mostrando el rollo interno parcialmente desenrollado, con terminales soldados a los extremos de las láminas (inicio/fin del rollo), rotulado "Capacitor electrolítico" — para contraste con la técnica de conexión lateral de los capacitores de película.

---

## Página 18 — Encapsulado SMD

- La técnica para fabricar capacitores de película en el encapsulado SMD consiste en realizar el rollo original del conjunto electrodo-dieléctrico-electrodo con un radio de 1 metro o más, y luego cortar los "ladrillitos" y encapsularlos para montaje superficial.
- Fotografía: cuatro capacitores SMD negros rectangulares sobre fondo amarillo/verde, con marcas "1.0/63", "0.47µF 63V" (x2), "2.2/63" (mismos componentes vistos en la página 11).

---

## Página 19 — Capacidad de "auto-reparación" (Self-healing)

- Los capacitores de película metalizada tienen la capacidad de repararse a sí mismos si hay una falla del dieléctrico o un pico de tensión perfora la película plástica y cortocircuita ambos electrodos.
- Debido a lo delgado de la capa metálica, el arco eléctrico generado vaporiza al metal, pero no así al plástico, por lo que el área de metal faltante es mayor al orificio del plástico, evitando un cortocircuito permanente entre placas.
- La variación de capacitancia es imperceptible, aún en el caso de tener gran cantidad de orificios, usualmente no supera el 1%.
- Diagrama: corte de un rollo mostrando tres capas amarillas horizontales (electrodos metalizados) separadas por bordes grises (los "casquetes" de contacto en cada extremo). En el centro de la capa media hay un punto blanco/circular con una flecha roja curva indicando el área vaporizada del metal (el "hueco" de auto-reparación), rotulado "Capacitor de película".
- Segunda ilustración (rectángulo amarillo abajo): vista superior de la película con un pequeño orificio circular gris señalado por dos flechas rojas, etiquetas "Película plástica" y "Electrodo metálico" apuntando a la zona vaporizada.

---

## Página 20 — Película metalizada de ambas caras

- Una técnica para aumentar su fortaleza ante picos es la deposición del metal sobre ambas caras de la película plástica.
- Esto puede hasta duplicar su capacidad de soportar picos de corriente, por el doble metal que tiene, acercándose a los de lámina metálica, sin perder la capacidad de auto-reparación.
- Además se reduce la inductancia parásita, pues ahora es un par de inductores en paralelo, con lo que responde mejor a picos más rápidos.
- Como la película que soporta ambas caras metalizadas no oficia de dieléctrico, puede ser de un material muy económico, y como ambas caras están al mismo potencial, no corre riesgo de perforarse por tensión, con lo que esa película puede ser muy delgada. Consecuentemente el capacitor resulta de menor tamaño y más barato que uno de igual capacitancia pero metalizado de un solo lado.
- Diagrama de corte transversal (similar al de página 16) con capas etiquetadas: **Película protectora**, **Película plástica metalizada sobre ambas caras** (franjas grises finas a ambos lados de una franja amarilla), **Dieléctrico**, **Contacto del extremo**, **Terminal**.

---

## Página 21 — Incremento del voltaje nominal (introducción)

- Mediante la división interna de los electrodos, en una configuración que permita simular capacitores en serie, como muestra la figura de abajo, es posible incrementar la tensión de trabajo.
- Cuatro diagramas apilados verticalmente, cada uno mostrando un capacitor cortado en secciones (con flechas rojas indicando las divisiones internas de electrodos) y su símbolo equivalente + rango de tensión asociado:
  1. Sin divisiones (electrodo continuo): **160 – 630 Vdc**
  2. Una división (2 segmentos, flechas cruzadas): **650 – 2000 Vdc**
  3. Más divisiones (3 segmentos): **2500 – 3000 Vdc**
  4. Máximas divisiones (4+ segmentos): **≥ 3000 Vdc**
- Conclusión: a mayor cantidad de segmentos/divisiones internas (más capacitores "en serie" simulados dentro de la misma unidad física), mayor la tensión nominal soportada.

---

## Página 22 — Incremento del voltaje nominal — configuración de película metalizada de ambas caras (dos capacitores en serie)

- Diagrama de corte transversal detallado (similar a página 20 pero con una división interna) con capas etiquetadas: **Película protectora**, **Película plástica metalizada sobre ambas caras**, **Película plástica metalizada sobre una cara**, **Contacto del extremo**, **Dieléctrico**, **Terminal**.
- La división central del electrodo metalizado crea, en efecto, **dos capacitores en serie** dentro del mismo encapsulado (subtítulo debajo del diagrama).

---

## Página 23 — Incremento del voltaje nominal — configuración de película metalizada de ambas caras (cuatro capacitores en serie)

- Mismo tipo de diagrama de corte transversal que la página 22, pero con más divisiones internas del electrodo (etiquetas idénticas: Película protectora, Película plástica metalizada sobre ambas caras / sobre una cara, Contacto del extremo, Dieléctrico, Terminal).
- Subtítulo: **Cuatro capacitores en serie** — mayor cantidad de segmentos internos para lograr mayor tensión de trabajo que la configuración de página 22.

---

## Página 24 — Robustecimiento de los extremos

- En los capacitores de película metalizada la deposición metálica es extremadamente delgada (de 0.02 µm a 0.05 µm), en contraste con los entre 4 µm y 25 µm de los de lámina metálica.
- La unión entre los electrodos y el contacto de los extremos se torna un punto débil para soportar corriente. Para mejorar este problema, la deposición metálica en esta parte de la película se hace más gruesa.
- De esta manera se incrementa la corriente soportada, manteniendo aún la tan útil propiedad de auto-reparación en el resto de la película, donde la deposición metálica continúa siendo muy delgada.
- Diagrama (en inglés) "Shape optimized metallized layer": corte de un extremo de rollo mostrando "Plastic film" (amarillo) con una capa metálica cuyo espesor aumenta gradualmente (forma de cuña/óptima) hacia el borde de contacto ("Contact layer", gris rayado en el extremo derecho).

---

## Página 25 — Clasificación según capacidad de soportar picos de tensión o corriente

Tres variantes ilustradas con diagramas de corte transversal (franjas amarillas/negras alternadas) y su evaluación:

1. **Película metálica depositada sobre una sola cara**: si bien son buenos para soportar pulsos, los otros dos tipos son mejores (espesor de 0.02 µm a 0.05 µm).
2. **Película metálica depositada sobre ambas caras**: puede soportar pulsos de gran magnitud (espesor de 0.02 µm a 0.05 µm).
3. **Lámina metálica**: es el que mayores pulsos resiste, superior a los otros dos tipos ya que tienen un espesor de metal de entre 4 µm y 25 µm. Lamentablemente no disponen de la propiedad de auto-reparación, y son los más caros, aunque son también los más robustos.

---

## Página 26 — Tipos de película plástica (introducción y participación de mercado)

- Hay una gran variedad de películas plásticas empleadas en la fabricación de este tipo de capacitores, apareciendo permanentemente nuevos tipos, y dejando de usarse otros.
- Sin embargo, por lejos los más usados son los de **polipropileno**, siguiendo los de **poliéster**. Entre ambos suman más del 90% del mercado.
- El 90% son de orificio (through-hole), el 5% son SMD, y el 5% de montaje en chasis.
- Gráfico de torta (pie chart) de participación de mercado por tipo de película:
  - **PP**: la porción mayor, aproximadamente dos tercios del total.
  - **PET**: segunda porción en tamaño, aprox. un cuarto del total.
  - **PEN** y **PPS**: porciones muy pequeñas, casi imperceptibles, junto a PET.
  - **Otros** (representado como sector separado con su propio mini-gráfico): incluye **Papel** como sub-porción visible dentro de "otros".

---

## Página 27 — Tipos de película plástica: tabla comparativa completa

Tabla completa reproducida:

| Nombre químico | Abreviación | Nombre comercial | Nombre dado en los capacitores — de lámina metálica | Nombre dado en los capacitores — de película metalizada | % de mercado |
|---|---|---|---|---|---|
| Polipropileno | PP | Treofan | (F)KP | MKP | 67 |
| Poliéster | PET | Mylar | (F)KT | MKT; MKS | 27 |
| Polietileno Naftalate | PEN | Kaladex | (F)KN | MKN | 2 |
| Polifenilene Sulfide | PPS | Torelina | (F)KI | MKI | 2 |
| Papel | — | — | — | MP | 0,5 |
| Otros | | | | | 1,5 |

- Fotografía de un capacitor azul (WIMA) con marcado "0,01 / 1600~ / 650~" y código "FKP" resaltado con un círculo rojo, con flecha señalando la columna "de lámina metálica" (código (F)KP) en la tabla — ejemplo real de nomenclatura comercial correspondiente a un capacitor de polipropileno de lámina metálica.

---

## Página 28 — El capacitor de polipropileno (PP)

Título: **El capacitor de polipropileno (PP) (casi 70% del mercado)**

- Se destaca por la baja variación de sus parámetros con la temperatura y con la frecuencia.
- Su capacitancia varía linealmente con la temperatura, en un rango de sólo ±2,5%, resultando, en esto, equivalentes a los Clase 1 de cerámica.
- Absorben menos humedad que los de poliéster, pero su rango térmico (hasta 105°C) es menor.
- Son los de menor absorción dieléctrica (elevación del voltaje luego de ser llevados a cero), por lo que se utilizan en circuitos de muestreo, VCO, etc.
- Tienen el menor factor de disipación (tan δ), y muy estable, en un rango grande de temperaturas y frecuencias.
- Son muy buenos para soportar pulsos (en circuitos snubbers, motores, etc.), y para filtrado de interferencia electromagnética (EMI), especialmente en la versión de laminado plástico.
- Son también los de mayor rigidez dieléctrica (650 V/µm).

---

## Página 29 — Tipos de película plástica: clases IEC del polipropileno

- La IEC determina tres clases de capacitores de polipropileno, según el coeficiente de temperatura, la tolerancia de dicho coeficiente, y el valor máximo que adquiere su capacitancia cuando el capacitor está en el límite máximo de su rango térmico especificado.
- Fotografía: capacitor azul WIMA con código "FKP 1" (el número de clase estabilidad "1" resaltado con círculo rojo).

Tabla — **Stability classes of polypropylene film/foil capacitors referring to IEC/EN 60384-13**:

| Stability class | Temperature coefficient (α) and tolerance (10⁻⁶/K) −80 | −100 | −125 | −160 | −250 | Permissible change of capacitance — Upper category temperature 85 °C | 100 °C |
|---|---|---|---|---|---|---|---|
| 1 | ±40 | ±50 | ±60 | ±80 | ±120 | ±(0.5 %+0.5 pF) | ±(1 %+0.5 pF) |
| 2 | — | ±100 | ±125 | ±160 | ±250 | ±(1 %+1 pF) | ±(1 %+1 pF) |
| 3 | — | — | — | ±160 | ±250 | ±(2 %+2 pF) | ±(5 %+2 pF) |

(La columna "−80" sólo tiene valor para la clase 1; las clases 2 y 3 no tienen coeficiente definido en esa columna, indicado con guion.)

---

## Página 30 — El capacitor de poliéster (PET o Mylar)

- Se utiliza para propósitos generales, o cuando es necesario llegar a los 125°C.
- Dentro de los de película, son de dimensiones relativamente pequeñas, en valores relativamente altos de capacitancia.
- Son de bajo costo debido al bajo costo del poliéster.
- La variación de la capacitancia con la temperatura es de ±5%, en comparación con los ±2,5% de los de PP (polipropileno).

---

## Página 31 — El polietileno (PEN)

- Sólo se fabrica en película metálica (lámina metálica, no metalizada).
- Son similares a los PET, pero se prefieren para trabajos permanentemente por encima de los 100°C o 125°C.
- Se utiliza para propósitos generales, donde la dependencia con la temperatura no sea un problema.

---

## Página 32 — El capacitor de polifenilene Sulfide (PPS)

- Sólo se produce en película metálica.
- Tiene muy baja dependencia con la temperatura (±1,5%) y con la frecuencia, por lo que se utilizan en circuitos con frecuencias relativamente altas.
- Tienen una excelente absorción dieléctrica, y son resistentes a temperaturas de 150°C.
- Son, generalmente, de mayor costo que los de PP (polipropileno).

---

## Página 33 — Film characteristics: tabla comparativa completa PET/PEN/PPS/PP

Tabla técnica completa (verificada a 300dpi para exactitud), comparando las cuatro películas dieléctricas más usadas:

| Film characteristics | PET | PEN | PPS | PP |
|---|---|---|---|---|
| Relative permittivity at 1 kHz | 3.3 | 3.0 | 3.0 | 2.2 |
| Minimum film thickness (µm) | 0.7…0.9 | 0.9…1.4 | 1.2 | 1.9…3.0 |
| Moisture absorption (%) [humedad] | low | 0.4 | 0.05 | <0.1 |
| Dielectric strength (V/µm) [rigidez dieléctrica] | ~580 | ~500 | ~470 | ~650 |
| Commercial realized voltage proof (V/µm) [ensayo para la especificación] | 280 | 300 | 220 | 400 |
| DC voltage range (V) | 50—1000 | 16—250 | 16—100 | 40—2000 |
| Capacitance range | 100 pF—22 µF | 100 pF—1 µF | 100 pF—0.47 µF | 100 pF—10 µF |
| Application temperature range (°C) | −55 — +125/+150 | −55 — +150 | −55 — +150 | −55 — +105 |
| ΔC/C versus temperature range (%) | ±5 | ±5 | ±1.5 | ±2.5 |
| Dissipation factor (·10⁻⁴) [tan δ] at 1 kHz | 50—200 | 42—80 | 2—15 | 0.5—5 |
| Dissipation factor (·10⁻⁴) at 10 kHz | 110—150 | 54—150 | 2.5—25 | 2—8 |
| Dissipation factor (·10⁻⁴) at 100 kHz | 170—300 | 120—300 | 12—60 | 2—25 |
| Dissipation factor (·10⁻⁴) at 1 MHz | 200—350 | — | 18—70 | 4—40 |
| [resistencia de aislación] Time constant R_ISO·C (s) at 25 °C | ≥10000 | ≥10000 | ≥10000 | ≥100000 |
| Time constant R_ISO·C (s) at 85 °C | 1.000 | 1.000 | 1.000 | 10.000 |
| Dielectric absorption (%) [memoria] | 0.2—0.5 | 1—1.2 | 0.05—0.1 | 0.01—0.1 |
| Specific capacitance (nF·V/mm³) | 400 | 250 | 140 | 50 |

Fila final [comparación de tamaño]: valores de "Specific capacitance" más altos (PET=400) implican **menor tamaño** físico para igual capacitancia×tensión; valores más bajos (PP=50) implican **mayor tamaño**. Flechas en el original: "menor tamaño ←←" apuntando hacia PET, "→→ mayor tamaño" apuntando hacia PP.

Nota de confianza: tabla densa, verificada a 300dpi — valores confirmados exactos.

---

## Página 34 — Capacitancia vs temperatura

Gráfico: eje Y = **ΔC/C (%)**, de +2 (arriba) a −4 (abajo, escala no lineal con marcas en 0, −2, −4); eje X = **T_Amb (°C)**, de −60 a 140. Frecuencia de medición: f = 1 kHz. Cuatro curvas, una por dieléctrico:

- **PP** (línea): parte en +2% a −60°C, desciende linealmente hasta aproximadamente −2% a +100°C (pendiente negativa suave y constante).
- **PPS** (línea): parte cerca de +0.5% a −60°C, desciende suavemente hasta aprox. −1% a +100°C (pendiente negativa muy leve, la más plana de las cuatro).
- **PET** (curva): comportamiento no lineal en "U" — parte baja (~−4% o menos) a −60°C, sube pasando por 0% cerca de +20°C, continúa subiendo hasta un pico de aprox. +3% a +100°C.
- **PEN** (curva): similar a PET, parte muy baja a −60°C (~−2 a −3%), cruza 0% cerca de +20°C, sube hasta el valor más alto de todas las curvas en +100°C (~+3.5-4%).

Conclusión: PP y PPS tienen variación lineal y de menor magnitud con la temperatura (más estables); PET y PEN tienen variación no lineal en forma de curva ascendente pronunciada a altas temperaturas.

Subtítulo: "Ejemplos de variación con la temperatura para diferentes dieléctricos".

---

## Página 35 — Capacitancia vs temperatura — Comparación (Película vs Cerámico)

Tres gráficos lado a lado para comparar familias dieléctricas:

1. **Película** (gráfico pequeño, réplica del de la página 34): mismas 4 curvas PP/PPS/PET/PEN, ΔC/C (%) vs T_Amb, rango ±2 a 4%, f=1kHz.
2. **Cerámico Clase 1**: gráfico ΔC/C₀ (%) vs Temperature (°C), rango −50 a 150°C, eje Y de −10% a +7,5%. Curvas: **P100** (pendiente positiva suave, cruza cerca de 0), **NP0** (prácticamente plana en 0%, la más estable), **N470** (pendiente negativa moderada), **N750** (pendiente negativa pronunciada, cae hasta cerca de −10% a 150°C).
3. **Cerámico Clase 2**: gráfico ΔC/C₀ (%) vs Temperature (°C), rango −50 a 150°C, eje Y de −80% a +20% (escala mucho más amplia que Clase 1). Curvas: **NP0** (banda plana cerca de 0%, con zona sombreada amarilla), **X7R** (forma de campana invertida suave, sube y luego baja, zona sombreada verde, cae a valores negativos moderados), **Z5U** (curva descendente pronunciada, zona sombreada violeta, cae fuertemente a valores muy negativos), **Y5V** (la de mayor caída, hasta cerca de −80% en los extremos de temperatura).

Conclusión clave: los capacitores de película (PP, PPS especialmente) tienen variación de capacitancia con la temperatura mucho menor y más lineal/predecible que los cerámicos Clase 2 (Z5U, Y5V), acercándose más al comportamiento estable de los cerámicos Clase 1 (NP0).

---

## Página 36 — Capacitancia vs frecuencia

Gráfico: eje Y = **ΔC/C (%)**, de +1 (arriba) a −3 (abajo); eje X = **f (kHz)**, escala logarítmica de 0,1 a 100 kHz. Cuatro curvas:

- **PP** (línea verde): prácticamente plana, ligera pendiente negativa, se mantiene cerca de 0% en todo el rango — la más estable con la frecuencia.
- **PPS** (línea roja): también casi plana, ligeramente por debajo de PP, estable en todo el rango.
- **PEN** (curva amarilla): comienza cerca de 0% a baja frecuencia, cae progresivamente a partir de ~1 kHz, llegando a aprox. −2% a 100 kHz.
- **PET** (curva azul oscura): comportamiento similar a PEN pero con caída más pronunciada, llega a aprox. −2.5% a −3% a 100 kHz — la de mayor variación negativa a alta frecuencia.

Subtítulo: "Ejemplos de variación con la frecuencia para diferentes dieléctricos".

---

## Página 37 — Capacitancia vs frecuencia — Comparación (Película vs Cerámico Clase 1/2)

Dos gráficos lado a lado:

1. **Película** (réplica del gráfico de la página 36): ΔC/C (%) vs f (kHz), curvas PP, PPS, PEN, PET, rango −3% a +1%.
2. **Cerámico Clase 1 / Clase 2**: gráfico ΔC/C₀ (%) vs Frequency (kHz), escala logarítmica 1 a 1000 kHz, eje Y de −15% a 0%. Curvas: **NP0** (prácticamente plana en 0%, sin variación — cerámico Clase 1), **X7R** (leve caída, hasta aprox. −5% a 1000 kHz — cerámico Clase 2), **Y5V** (caída fuerte y temprana, empezando desde frecuencias bajas, llega a aprox. −15% — cerámico Clase 2, el peor comportamiento).

Subtítulo: "Comparación de la variación de la capacitancia con la frecuencia entre capacitores de película con cerámicos Clase 1 y Clase 2".

Conclusión: los capacitores de película (PP, PPS) tienen estabilidad de capacitancia con la frecuencia comparable a los cerámicos Clase 1 (NP0), muy superior a los cerámicos Clase 2 (X7R, Y5V).

---

## Página 38 — Máxima tensión continua con ripple (descripción)

- A partir de los 85°C para el PP y el PET, y de los 105°C para el PEN y el PPS, la máxima tensión permanentemente aplicada (valor pico), de continua superpuesta con alterna (ripple) debe ser reducida según la curva mostrada, donde **U_R** indica el máximo voltaje DC especificado para el capacitor.
- El máximo se refiere a no alcanzar el valor de ruptura del dieléctrico.
- Además de variar con la temperatura, el máximo ripple admitido también varía con la frecuencia.
- Se muestra un cuadro con la frecuencia del voltaje AC superpuesto al DC, y el correspondiente porcentaje del valor pico de la AC relativo a la tensión nominal, para diferentes frecuencias.

---

## Página 39 — Máxima tensión continua con ripple (gráfico, tabla y ejemplo)

Gráfico: eje Y = tensión normalizada respecto a U_R (marcas: 1,0 U_R; 0,8 U_R; 0,7 U_R; 0,5 U_R), eje X = temperatura en °C (de −55/−40 hasta 155, con marcas en −25, 0, 25, 50, 85, 100, 125, 155). Cuatro curvas (una por dieléctrico), todas planas en 1,0 U_R hasta cierta temperatura de codo y luego descendentes:

- **PP** (verde): plana en 1,0 U_R hasta 85°C, luego cae con pendiente pronunciada, llegando aprox. a 0,7 U_R cerca de 100-105°C (el codo más temprano).
- **PET** (azul): similar a PP, plana hasta 85°C, cae más rápido, llegando a 0,5 U_R cerca de 125°C.
- **PEN** (amarilla): plana hasta 100°C (o 105°C), cae con pendiente moderada hasta 0,5 U_R cerca de 125-130°C.
- **PPS** (roja): plana hasta 105°C, la que se extiende más (mayor temperatura de codo), cae más gradualmente, llegando a 0,5 U_R recién cerca de 155°C — el mejor comportamiento térmico.

Tabla — Reducción de ripple admitido según frecuencia del AC superpuesto:

| Frecuencia | % del valor pico de AC (relativo a tensión nominal) |
|---|---|
| 50 Hz | 20% |
| 100 Hz | 15% |
| 1 kHz | 3% |
| 10 kHz | 1% |

**Ejemplo resuelto** (texto completo del original):
> PP trabajando a 105°C y máximo Vdc especificado de 400 Vdc:
> - Vdc máx sin ripple = 280 Vdc (0,7 × U_R)
> - Máximo ripple a 50 Hz = 20% de 400 V = 80 V, pero Vdc máx. debe ser 200 V, pues 200+80=280 V (a 105°C)
> - A 1 kHz daría 3% de 400 = 12 V, con Vdc max = 268 V pues 268+12=280 (a 105°C)

---

## Página 40 — Máxima tensión alterna (descripción y tabla)

- Es muy común utilizar capacitores de película con corrientes importantes de alterna. La máxima tensión alterna está especificada con su valor RMS, lógicamente siempre menor al correspondiente valor de continua.
- El máximo lo determina el valor de ESR, donde ocurren las pérdidas del dieléctrico al circular la corriente alterna que esa tensión de alterna genera.

Tabla de valores usuales de VDC máxima vs VAC_RMS máxima:

| V_DC máxima | 50 V | 63 V | 100 V | 250 V | 400 V | 630 V | 1000 V | 1600 V | 2000 V |
|---|---|---|---|---|---|---|---|---|---|
| V_AC_RMS máxima | 30 V | 40 V | 63 V | 160 V | 220 V | 250 V | 350 V | 550 V | 700 V |

---

## Página 41 — Máxima tensión alterna (gráfico VAC vs frecuencia)

- Texto: la V_AC_RMS máxima depende de la frecuencia.
- Gráfico log-log: eje Y = **U_AC (V_eff)**, de 1 a 100 V; eje X = **f (kHz)**, de 0,01 a 100 kHz. Cuatro rectas paralelas descendentes (pendiente negativa, en escala log-log, típico de una curva de potencia constante o límite térmico), una por cada valor de capacitancia:
  - **47 nF**: recta más alta (mayor tensión admisible a igual frecuencia) — comienza plana (~100 V) hasta ~0,3 kHz, luego desciende.
  - **100 nF**: recta intermedia-alta, por debajo de la de 47 nF.
  - **220 nF**: recta intermedia-baja.
  - **1000 nF**: recta más baja (menor tensión admisible) — a mayor capacitancia, menor la tensión AC RMS máxima admitida a una frecuencia dada.
- Conclusión: cuanto mayor la capacitancia y mayor la frecuencia, menor la tensión AC RMS máxima admisible (para no exceder la corriente/disipación límite en el ESR).

---

## Página 42 — Impedancia vs frecuencia

Gráfico log-log: eje Y = **|Z| (Ω)**, de 0,01 a 10; eje X = **f/MHz**, de 1 a 1000. Múltiples curvas en forma de "V" (típico de un capacitor real con ESL, cada una para un valor distinto de capacitancia, etiquetadas de mayor a menor capacitancia): **0,47 µF**, **0,22 µF**, **0,1 µF**, **0,047 µF**, **0,022 µF**, **0,01 µF**, **4700 pF**, **2200 pF**, **1000 pF**.

- Cada curva desciende (comportamiento capacitivo, |Z| ∝ 1/(ωC)) hasta un mínimo (la frecuencia de resonancia serie, donde domina la ESR), y luego asciende (comportamiento inductivo, dominado por la ESL).
- Las curvas de mayor capacitancia (0,47 µF) tienen su mínimo a frecuencias más bajas; las de menor capacitancia (1000 pF) tienen su mínimo a frecuencias más altas.
- Subtítulo: "Curvas típicas de impedancia vs frecuencia, para diferentes valores de capacitancia".

---

## Página 43 — Factor de Disipación vs temperatura

- En las hojas de datos se informa el Factor de Disipación (equivalente, para capacitores, al factor de calidad Q de las bobinas) en vez del ESR.
- El F.D. coincide con la tan δ (delta). Una tan δ alta significa una ESR elevada, y consecuentemente una mayor disipación, o sea un capacitor de peor calidad.
- Diagrama fasorial pequeño (esquina superior): circuito equivalente serie ESL-ESR-C, con diagrama de impedancia en el plano complejo (eje Im = jωESL arriba, eje Re = ESR, vector 1/(jωC) hacia abajo, ángulo φ entre el eje real y el vector Z, ángulo δ = 90°−φ es el ángulo de pérdidas).
- Gráfico: eje Y = **tan δ (10⁻⁴)**, escala logarítmica 0,1 a 1000+; eje X = **T_Amb (°C)**, de −60 a 140. Frecuencia de medición f = 1 kHz. Cuatro curvas:
  - **PET** (curva azul oscura): la más alta en general, con forma de "U" — parte en ~100 a −60°C, sube a un pico cercano a 150-200 en −20°C, luego baja a un mínimo (~15-20) cerca de +60°C, y vuelve a subir fuertemente hasta >100 en +140°C.
  - **PEN** (curva amarilla): relativamente plana en ~60-80 en todo el rango, con leve forma de U poco pronunciada.
  - **PPS** (línea roja): baja y estable, ~5-10 en casi todo el rango, sube levemente sólo cerca de +140°C.
  - **PP** (línea verde): la más baja y estable de todas, prácticamente constante en ~1-2 en todo el rango de temperatura.
- Conclusión explícita del original: "Vemos que el PP y el PPS presentan mejor F.D. que el PET y el PEN."

---

## Página 44 — Factor de Disipación vs frecuencia

- En el gráfico se muestra el Factor de Disipación (tan δ) en función de la frecuencia. Se verifica nuevamente, como en el cuadro anterior, el mejor comportamiento del PP y del PPS en comparación con el PET y el PEN.
- Gráfico log-log: eje Y = **tan δ (10⁻⁴)**, de 1 a 1000; eje X = **f (kHz)**, de 0,1 a 100. Cuatro curvas ascendentes:
  - **PET** (curva azul oscura): la más alta, sube desde ~100 hasta más de 1000 a 100 kHz.
  - **PEN** (curva amarilla): sube desde ~20 hasta ~300 a 100 kHz.
  - **PPS** (línea roja): sube muy levemente desde ~5 hasta ~15 a 100 kHz.
  - **PP** (línea verde): la más baja y plana, desde ~2 hasta ~5 a 100 kHz.

---

## Página 45 — Resistencia de aislación vs temperatura

- Un capacitor se descarga, con el tiempo, a través de su propia resistencia de aislación R_aisl.
- El producto R_aisl × C es una constante de tiempo, que se denomina "Constante de Tiempo de Auto Descarga" τ_aisl, medida en segundos, que da idea de la calidad del dieléctrico en relación a sus propiedades aislantes.
- Es importante en circuitos de determinación de tiempo, como por ejemplo en circuitos de retardo, en integradores, etc.
- Gráfico: eje Y = **R_Isol (MΩ·µF)** [equivalente en segundos, s], escala logarítmica de 10³ a 10⁶; eje X = **T_Amb (°C)**, de −50 a 125. Cuatro curvas descendentes (mayor temperatura → menor resistencia de aislación):
  - **PP** (verde): la más alta en todo el rango, se mantiene cerca de 10⁶ hasta ~+50°C, luego cae suavemente.
  - **PPS** (roja/naranja): ligeramente por debajo de PP, comportamiento similar.
  - **PEN** (amarilla): intermedia, comienza algo más baja (~10⁵·⁵) y cae de forma más pronunciada a partir de +25°C.
  - **PET** (azul): la más baja de las cuatro, cae fuertemente desde el inicio, llegando a valores cercanos a 10³ a 125°C.
- Conclusión explícita del original: "El mejor resultado es con PP y PPS, comparado con PET y PEN."

---

## Página 46 — Absorción dieléctrica (soakage)

- Es el efecto por el cual un capacitor que ha sido totalmente descargado a 0 volt, retoma carga espontáneamente.
- Por este motivo los grandes capacitores, particularmente los supercapacitores de muchos faradios, cuando se entregan de fábrica o están fuera de uso, se mantienen cortocircuitados con un alambre conductor, pues un eventual cortocircuito entre bornes puede generar altísimas corrientes, causando, por ejemplo, un incendio.
- Este parámetro es importante en circuitos integradores, circuitos de muestreo, etc. El PP y el PPS son los de mejor desempeño.
- Fotografías: dos supercapacitores cilíndricos grandes (negro/plateado, con bornes tipo perno en la tapa) vistos desde ángulos distintos — ejemplo de los dispositivos que se entregan cortocircuitados.

Tabla — Dielectric absorption por material:

| Material | Absorción dieléctrica (%) |
|---|---|
| Polyester (PET) | 0.2 to 0.5% |
| Polypropylene (PP) | 0.01 to 0.1% |
| Polyethylene naphthalate (PEN) | 1.0 to 1.2% |
| Polyphenylene sulfide (PPS) | 0.05 to 0.1% |

(Esta tabla confirma numéricamente lo indicado en la tabla comparativa de la página 33: PP y PPS tienen la menor absorción dieléctrica.)

---

## Página 47 — Envejecimiento

- Los capacitores de película tienen un muy buen comportamiento en relación a la variación de su capacitancia con el tiempo (envejecimiento).
- El principal motivo de envejecimiento es la posible contracción de la película dieléctrica, especialmente si trabaja a altas temperaturas, o el ingreso de humedad.
- Sin gráficos ni tablas en esta página (sólo texto).

---

## Página 48 — Encapsulados R-C para snubbers

- Los capacitores diseñados para ser empleados en snubbers tienen que soportar grandes picos de corriente, generados por picos de tensión durante la apertura de interruptores mecánicos o semiconductores (ejemplo, IGBT, MOSFET o tiristores), con altas di/dt.
- Este tipo de capacitor debe tener una ESL y una ESR sumamente reducidas.
- Deben ser muy confiables ya que si fallan usualmente se destruye el semiconductor.
- Los capacitores de película son particularmente aptos para esta aplicación, en especial los de PP de lámina metálica o de doble película metálica.
- Se ofrecen en el mercado el conjunto resistencia–capacitor ya soldados en un único encapsulado.
- Fotografía: capacitor axial azul cilíndrico grande ("F&T ... F+50Ω, 50V~, 565 S2") y tres encapsulados R-C rectangulares negros más pequeños con cables, marcados: "CR-CFS .1+120Ω 125AC 6803", "0,033µF+120Ω AC125V ECQ-JC", "GPF-X2-MPET 0.1µF-120Ω" (símbolo de resistencia en zigzag visible en la marca).
- Pie de foto: "Se ofrecen en el mercado el conjunto resistencia–capacitor ya soldados en un único encapsulado."

---

## Página 49 — Efecto piezoeléctrico — Comparación con capacitores de cerámica o de tantalio

- Título: **Efecto piezoeléctrico — Comparación con capacitores de cerámica o de tantalio**
- Diagrama de circuito: una señal de audio ("Sound Signal", representada como fuente circular) alimenta un amplificador operacional, cuya salida pasa por un capacitor "FCA" (Film Capacitor Audio, marcado con círculo rojo, etiquetado "Capacitor de película") acoplado a un segundo amplificador operacional que alimenta un parlante.
- Gráfico de barras "Total Harmonic Distortion" (Distorsión Armónica Total, eje Y de 0 a 0,08%): tres barras para capacitores de 0,47 µF de distintas tecnologías — **FCA 0,47µF** (barra más baja, resaltada con círculo rojo, distorsión mínima ~0,005%), **MCLL 0,47µF** (barra intermedia, ~0,03%), **Tantalum 0,47µF** (barra más alta, ~0,035%).
- Gráfico "ESR vs. Frequency Comparison" (log-log, eje Y = E.S.R. en Ohms de 0,01 a 100, eje X = Frequency en kHz de 1 a 10000): tres curvas — **Aluminum Electrolytic 0.1µF @ 16 Vdc** (la más alta, ESR decrece con la frecuencia desde ~30Ω), **Tantalum 0.1µF @ 16 Vdc** (intermedia), **FCA (capacitor de película) 0.1µF @ 16 Vdc** (la más baja en todo el rango, ESR muy bajo y estable).
- Texto al pie (en inglés, cita técnica): "Using FCA capacitors in audio circuits can result in lower sound distortion. The low e.s.r., the absence of piezoelectric effects, and the non polar nature of the capacitor will eliminate sources of distortion in your audio circuits."
- Conclusión: los capacitores de película, al no tener efecto piezoeléctrico (a diferencia de los cerámicos) y tener menor ESR que los electrolíticos/tantalio, son preferidos en circuitos de audio de alta fidelidad por su menor distorsión armónica.

---

## Página 50 — Capacitores de potencia (fotografía 1)

- Título: **Capacitores de potencia**
- Fotografía izquierda: capacitor de potencia cilíndrico metálico grande marca SIEMENS, con dos bornes/aisladores cerámicos en la parte superior, etiqueta "B25834-S2216-K004, MKV 31µF ±10%, U=1200V, U_r=1700V, HICOM GERMANY, Non PCB, 12.89".
- Fotografía derecha: banco/rack de múltiples capacitores cilíndricos metálicos montados en una estructura con barras verdes y cableado, vistos desde abajo — instalación industrial de potencia.
- Pie de foto: "Capacitores de potencia usados como snubbers para la protección de un conjunto de tiristores."

---

## Página 51 — Capacitores de potencia (fotografía 2)

- Título: **Capacitores de potencia**
- Fotografía izquierda: conjunto de grandes tanques/cajas metálicas rectangulares verde claro en instalación exterior (patio de una planta), con conexiones eléctricas visibles.
- Fotografía derecha: estructura de alta tensión con múltiples aisladores de porcelana blancos apilados formando torres, en instalación de exterior con cielo despejado.
- Pies de foto:
  - Izquierda: "Capacitores de potencia usados para almacenar energía para la generación de altos campos magnéticos en el HERA (Hadron-Electron Ring Accelerator), en Hamburgo."
  - Derecha: "Banco de capacitores de película usados para corrección del factor de potencia de una línea de transmisión de 150 kV."

---

## Página 52 — Supresión de RFI/EMI (introducción)

- Los capacitores de película también son muy apropiados para la supresión de la interferencia electromagnética generada por máquinas o equipos conectados a las líneas de alimentación de potencia.
- Además de cumplir con la función de filtros de línea AC, también deben dar seguridad a los operadores, ya que están directamente conectados entre el vivo de la línea y el gabinete metálico.
- Son capacitores especialmente diseñados para cumplir con las especificaciones definidas en las normas de seguridad eléctrica, y como tales tienen una identificación particular en el encapsulado. Entre otras cualidades, deben tener un tipo de falla que garantice que no se pongan en cortocircuito (deben quedar abiertos), y deben ser no inflamables. Deben operar en estas condiciones durante 20 años o más, soportando posibles sobrevoltajes y transitorios.
- Las normas establecen dos denominaciones: los tipo **"X"**, que son los conectados entre fase y neutro, para reducción del ruido diferencial; y los tipo **"Y"**, entre fase y tierra (o gabinete), para reducción del ruido en modo común.
- Sin diagramas en esta página (sólo texto).

---

## Página 53 — Supresión de RFI/EMI: Clase I y Clase II

- En Seguridad Eléctrica, para equipos conectados a la red de potencia, se definen equipos Clase I y Clase II.

**Clase I** (diagrama superior): esquema de un equipo con gabinete metálico. Componentes: capacitores **C_Y** (dos unidades, uno entre Línea y Gabinete metálico, otro entre Neutro y Gabinete metálico/Tierra) y capacitor **C_X** (entre Línea y Neutro, resaltado en rojo con flecha "X"). Etiquetas: Gabinete metálico, Línea, Neutro, Tierra. Un operador (figura humana) tocando el gabinete está conectado a tierra a través del sistema.
- Texto: "Con gabinete metálico accesible al operador. La alimentación debe tener cable de tierra y el gabinete metálico debe estar conectado a ella (enchufe de tres patas)."

**Clase II** (diagrama inferior): esquema similar pero el gabinete es **no conductor** (plástico). Mismos capacitores C_Y (x2) y C_X, pero etiquetado "Gabinete no conductor" en vez de gabinete metálico conectado a tierra.
- Texto: "Con gabinete metálico no accesible al operador o sin gabinete metálico (en general con gabinete plástico). No es obligación el cable de tierra (enchufe de dos patas)."

---

## Página 54 — Supresión de RFI/EMI: componentes reales y esquema de cableado

- Título: **Supresión de RFI/EMI** (continuación)
- Fotografía superior izquierda: capacitor rectangular amarillo/dorado "WIMA MP3-X2, 0,22/250~, 40/110/56/C" con dos terminales axiales sobre papel cuadriculado — ejemplo de capacitor tipo X.
- Fotografía superior derecha: capacitor amarillo rectangular montado en una PCB, marcado "MEX-X2 MKP, 0.22µF K, -40/85/21 28C/-, EN132400" con certificaciones (símbolos VDE, ENEC, UL) visibles impresos.
- Fotografía inferior izquierda: capacitor axial gris/plateado con tres cables saliendo (uno negro, uno amarillo/verde de tierra, otro negro), marcado "F1740-325-3818, 0,025 µF X + 2×2500 pF Y, 250V~, 560-7HPF" — ejemplo físico de un capacitor combinado X+Y con conexión a tierra.
- Diagrama inferior derecho: esquema de conexión de tres cables — **Cable negro** (arriba), **Cable amarillo/verde** (medio, tierra), **Cable negro** (abajo) — con dos símbolos de capacitor conectados entre el cable central (tierra/amarillo-verde) y cada uno de los cables negros exteriores, representando la disposición física de los capacitores Y de un filtro de línea real dentro de su encapsulado de tres terminales.

---

## Notas de confianza de transcripción

- Todas las 54 páginas fueron revisadas visualmente mediante 14 hojas de contacto (2×2, 150dpi) más una verificación adicional a 300dpi de la página 33 (tabla "Film characteristics", la más densa en datos numéricos del documento) — valores confirmados exactos.
- Ninguna página presentó problemas de legibilidad severos; todos los gráficos, tablas y diagramas fueron legibles a 150dpi salvo la tabla de la página 33, que se verificó a mayor resolución por precaución dada su densidad.
- **Recomendación de doble verificación humana** (confianza media, no baja): páginas 34-37 y 43-44 y 45 (gráficos de curvas superpuestas ΔC/C, tan δ y R_Isol vs temperatura/frecuencia) — los valores numéricos exactos de cada curva en puntos intermedios fueron estimados visualmente a partir de la forma de la curva y los ejes, ya que no hay tabla de datos subyacente en el PDF; las tendencias generales y los valores en los extremos son confiables, pero puntos intermedios exactos deberían cotejarse contra el PDF original si se requiere precisión numérica fina.
- Página 9 (gráfico Voltage vs Capacitance) y página 42 (Impedancia vs frecuencia): los contornos de las regiones/curvas son aproximados visualmente; confiables para la conclusión cualitativa pero no para lectura de valores puntuales exactos.

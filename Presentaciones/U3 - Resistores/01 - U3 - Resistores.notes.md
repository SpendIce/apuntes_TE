# U3 — Resistores: apuntes accesibles por página

Fuente: `01 - U3 - Resistores.pdf` (54 páginas, 2026). Estos apuntes combinan extracción de texto y revisión visual de todas las láminas; explicitan diagramas, gráficos, tablas, fotos y relaciones espaciales que no quedan bien representadas en el texto extraído.

## Página 1 — Portada

Presentación de Tecnología Electrónica (098R), Facultad de Ingeniería del Ejército, titulada **Resistores**. Docentes: Prof. Ing. Juan M. Dominici y J.T.P. Ing. Fernanda J. Zapata. Año 2026.

## Página 2 — Cinco técnicas de fabricación

El 99 % de los resistores se fabrica mediante cinco familias: **alambre bobinado**, **elemento metálico**, **hoja metálica**, **composición** y **película**. Las fotos muestran que una técnica puede aparecer en encapsulados muy distintos: axiales, radiales, SMD, de potencia con carcasa de aluminio, redes impresas o componentes de montaje en panel.

## Página 3 — Taxonomía y consumo relativo

El diagrama separa composición en carbón y cerámica, y película en carbón, óxido metálico, película gruesa, película delgada y película metálica; alambre, hoja metálica y elemento metálico quedan como familias independientes. Las barras de consumo son cualitativas, sin escala numérica: el mercado SMD está fuertemente dominado por películas, mientras que en through-hole predomina película metálica y luego aparecen alambre y otras tecnologías en proporciones menores.

## Página 4 — Alambre bobinado: campo de uso

Se aplica en potencias medias y altas (>2 W) y corrientes elevadas. Ventajas: buena precisión, baja variación térmica, costo bajo, operación hasta unos 450 °C y, con alojamiento de aluminio, disipaciones muy superiores a 100 W. Desventaja central: alta inductancia, problemática en alta frecuencia.

## Página 5 — Bobinados de baja inductancia

El flujo concatenado y la capacitancia parásita pueden reducirse modificando la geometría. Se comparan: (1) bobinado normal; (2) bifilar, con tramos próximos que cancelan flujo; (3) bobinado normal sobre molde delgado; y (4) Ayrton-Perry, con secciones cruzadas/opuestas para minimizar inductancia y capacitancia.

## Página 6 — Construcción del resistor bobinado

Se enrolla alambre de aleación níquel-cromo sobre un tubo cerámico, plástico o de fibra de vidrio y se protege con esmalte vítreo o cemento. Las fotos trazan la correspondencia construcción→producto: núcleo bobinado a resistor axial, tubo bobinado a bloque cementado y bobina de potencia a carcasa de aluminio aleteada.

## Página 7 — Resistores de composición

Hay dos clases: composición de carbón y composición de cerámica o **cermet**. En ambas, un aglutinado sólido incorpora los terminales y luego recibe una cubierta aislante; la ilustración seccionada deja ver que el material resistivo ocupa el cuerpo, no una película superficial.

## Página 8 — Composición de carbón: prestaciones

Se usa cuando importan las sobrecargas de potencia y los picos de tensión: es poco inductivo y resiste pulsos mejor que alternativas del mismo tamaño. Sus desventajas son baja estabilidad temporal y térmica, ruido, alta capacitancia y uso normalmente por debajo de 1 MHz. Un sobrevoltaje grande puede cambiar permanentemente su resistencia.

## Página 9 — Composición de carbón: material y formatos

Se fabrica con polvo fino de carbón, normalmente mezclado con cerámica aislante y resina aglutinante. Las imágenes muestran tanto un chip J-lead de 100 Ω, ±10 %, 1 W, apto para pulsos, como un axial through-hole de 470 Ω, ±5 %, 0,5 W; la tecnología no determina por sí sola el encapsulado.

## Página 10 — Composición cerámica: uso anti-pulso

El cermet conserva baja inductancia y capacidad de absorber picos breves, pero mejora estabilidad, energía admisible y rango resistivo respecto del carbón. Es habitual en protección contra picos; hay productos especificados para 10 kV, 15 kV y 20 kV.

## Página 11 — Ejemplo de especificación cermet

Extracto de la serie Tyco/CGS CCR, construida en cerámica sólida:

| Parámetro | 0,5 W | 1 W | 2 W |
|---|---:|---:|---:|
| Potencia a 70 °C | 0,5 W | 1 W | 2 W |
| Derating | a 0 W a 200 °C | a 0 W a 200 °C | a 0 W a 200 °C |
| Rango de resistencia | 10 Ω–100 kΩ | 3,3 Ω–390 kΩ | 3,3 Ω–390 kΩ |
| Tolerancia | 10 %, serie E12 | 10 %, serie E12 | 10 %, serie E12 |
| TCR | <100 Ω: −900 a ±300 ppm/°C; >100 Ω: −1300 a ±300 ppm/°C (la tabla presenta estos límites como comunes a la serie) |
| Tensión máxima de trabajo | 200 V | 300 V | 400 V |
| Sobrecarga máxima | 400 V | 600 V | 800 V |
| Rigidez dieléctrica | 500 V | 600 V | 700 V |
| Tensión impulsiva soportada | **10 kV** | **14 kV** | **20 kV** |

La conclusión es que el componente debe elegirse por energía/tensión de pulso, no sólo por resistencia y potencia continua.

## Página 12 — Composición cerámica: construcción

El material es polvo metálico fino mezclado con cerámica aislante. La sección dibujada es análoga a la de composición de carbón y las fotos muestran varios axiales: el cuerpo completo forma el elemento resistivo aglutinado.

## Página 13 — Resistor convencional frente a anti-surge

El producto convencional conduce por un trayecto corto y recto; el anti-surge usa un camino serpenteante más largo entre electrodos. En el gráfico tensión versus distancia, el convencional concentra una caída abrupta, mientras el anti-surge distribuye el gradiente en mayor longitud. Conclusión: suavizar el gradiente reduce daño localizado del chip durante un pulso.

## Página 14 — Hoja metálica: precisión

Uso principal: sensado de corriente y resistores de precisión. Puede alcanzar tolerancias de 0,001 %, TCR de ±0,2 ppm/°C, potencias de decenas de watts y temperaturas de 300–400 °C; supera ampliamente los valores habituales de otras familias (≈1 % y ±100 a ±300 ppm/°C).

## Página 15 — Hoja metálica: fabricación y costo

Una lámina de níquel-cromo de pocos micrones se adhiere a cerámica y se talla con láser para fijar la resistencia. El ejemplo radial es de 3,3 kΩ, ±0,001 %, 0,3 W, TCR 0,2 ppm/°C y −55 a 125 °C; se muestra un precio de referencia de US$50,93, ilustrando el costo de la extrema precisión.

## Página 16 — Ejemplo comercial de TCR cero

Ficha Vishay HZ Series (Z-Foil): destaca **TCR de ±0,2 ppm/°C**, tolerancia de ±0,001 % y estabilidad de carga de ±0,002 %; se presenta como patrón secundario de alta precisión sellado herméticamente. La imagen refuerza que la hoja metálica se usa donde deriva y estabilidad son críticas.

## Página 17 — Deriva térmica en hoja metálica

Gráfico de deriva de resistencia (ppm) versus temperatura ambiente (−75 a 175 °C) para URG2012-1 kΩ. Las curvas reales permanecen aproximadamente dentro de ±200 ppm entre −50 y 150 °C; se comparan envolventes de ±2 y ±5 ppm/°C referidas a 25 °C. La lámina concluye ±2 ppm/°C, pero rotula también “±2 µΩ/°C” y “±0,000002 Ω/°C”: esas conversiones no son coherentes para un resistor de 1 kΩ (2 ppm equivalen a 2 mΩ por °C), por lo que deben tratarse como posible error de unidad.

## Página 18 — Conexión Kelvin y encapsulados

El patrón de hoja forma una pista larga y dispone terminales Kelvin separados para corriente y medición. La conexión de cuatro hilos elimina de la lectura la resistencia de las patas/contactos. Se muestran versiones SMD multicapa y axiales.

## Página 19 — Compensación mecánica

La sección del encapsulado muestra la hoja resistiva unida a un elemento/soporte; flechas opuestas indican esfuerzos mecánicos internos compensados. La foto rotulada “hoja metálica aún sin grabar los surcos” muestra la etapa previa al ajuste del valor.

## Página 20 — Elemento metálico: rango y uso

Destinado a sensado de corriente. Alcanza resistencias de 0,0001 Ω (100 µΩ), frente a mínimos típicos de 1 mΩ o 10 mΩ en otras familias. Puede ofrecer TCR de ±20 ppm/°C (en general <±100 ppm/°C) y trabajar hasta 350 °C.

## Página 21 — Ejemplo de shunt metálico

Ficha Vishay WSLP3921/WSLP5931: tira metálica de potencia, hasta 15 W, valores hasta 0,0001 Ω y muy baja inductancia, indicada como 0,5–5 nH. La geometría es una lámina maciza con extremos anchos para soldadura, adecuada para medir grandes corrientes con poca caída.

## Página 22 — Construcción del elemento metálico

Se emplea una aleación resistiva cobre-níquel o níquel-cromo, elegida según el valor deseado, con posible protección siliconada. Las fotos muestran formas de puente, lámina plegada y encapsulados diversos: la resistencia la determina la geometría del metal macizo.

## Página 23 — Cinco clases de película

Película gruesa y delgada se asocian principalmente con SMD; película metálica, óxido metálico y carbón, con through-hole. Las tres primeras categorías listadas —gruesa, delgada y metálica— reúnen casi el 80 % de los resistores usados.

## Página 24 — Principio común de fabricación

Todos depositan material resistivo sobre una base aislante y lo tallan para ajustar el valor. Se diferencian por composición, espesor, método de deposición y técnica de tallado.

## Página 25 — Película sobre cuerpo cilíndrico

En axiales y MELF, la película recubre un núcleo cerámico y se talla en espiral. El corte esquemático identifica terminal, extremo metálico, película resistiva, pista helicoidal, código de colores y cubierta protectora; una foto transparente confirma la hélice real.

## Página 26 — Parásitos del tallado helicoidal

Composición, ancho, espesor y número de vueltas determinan R. A igual cuerpo, mayor R exige más espiras, aumentando inductancia y capacitancia parásitas y empeorando la alta frecuencia. El dibujo ubica capacitancia entre vueltas y una inductancia distribuida a lo largo de la hélice.

## Página 27 — Producción SMD sobre sustrato

Se parte de alúmina tipo wafer; película gruesa se deposita por serigrafía y las demás por vacío, con ajuste final por láser. La foto indica un sustrato de 10×10 cm con unos 7000 resistores, mostrando fabricación masiva en panel.

## Página 28 — Secuencia de fabricación SMD

Flujo visual: terminales de cobre → película resistiva → primera cubierta → tallado → retiro del material expuesto y segunda cubierta → cubierta externa → código → corte en tiras → posicionamiento → separación de cada resistor. El proceso ocurre simultáneamente en todo el sustrato.

## Página 29 — Película gruesa

Uso general SMD y opción más económica. Se serigrafía una mezcla de polvo metálico/óxidos y vidrio sobre cerámica y se funde; hasta 25 µm de espesor permite un rango enorme, incluso 500 GΩ. Valores típicos: ±1 a ±5 %, TCR ±25 a ±300 ppm/°C; algo ruidosa, poco recomendable para audio y menos sensible a humedad.

## Página 30 — Película delgada

Depósito al vacío de 0,005–0,1 µm de CrNi o Ta₂N sobre cerámica. Es más precisa, menos ruidosa y mejor en alta frecuencia que película gruesa; tolerancias usuales 0,1–2 % y TCR ±50 a ±100 ppm/°C. A cambio, tiene rango menor, mayor sensibilidad a humedad/pulsos y mayor costo.

## Página 31 — Película metálica

Equivalente through-hole de película delgada: 0,05–0,25 µm de CrNi al vacío sobre cerámica y cerca del 90 % del mercado de orificio. Tolerancias usuales 0,1–2 %, TCR ±50 a ±100 ppm/°C, bajo ruido y buena estabilidad; resiste peor los picos que alambre, composición de carbón o cermet.

## Página 32 — Película de óxido metálico

Óxido de estaño dopado con antimonio sobre cilindro cerámico. Soporta sobrecarga, picos y hasta ≈450 °C; puede llegar a 30 GΩ. Sus compromisos son deriva temporal, tolerancia modesta, ruido y TCR típico cercano a ±300 ppm/°C.

## Página 33 — Película de carbón

Película de carbón puro sobre cerámica, hoy desplazada por óxido metálico. Uso típico: alta tensión (picos del orden de 15 kV) y alta temperatura (≈300 °C); bajo ruido, tolerancia 2–10 %, TCR aproximado +250 a −800 ppm/°C, hasta ≈50 MΩ y 3 W.

## Página 34 — Resistores variables

Cinco tipos: pista de carbón; pista cermet; plástico conductor (sensores/servos por mejor resolución); alambre o reóstato (alta corriente); y potenciómetro digital. Los digipots se controlan por SPI/I²C, pueden tener hasta 10 bits/1024 posiciones, memoria y ley lineal o logarítmica; ejemplos: AD5272 y DS3930.

## Página 35 — Formatos de resistores variables

Mosaico de potenciómetros rotativos, deslizables, multivueltas, trimmers, reóstatos de potencia, redes y digipots integrados. La imagen muestra que la función variable no fija mecanismo, tamaño ni interfaz.

## Página 36 — Derating térmico

Gráfico de potencia admisible (% nominal) versus temperatura ambiente. Mantiene 100 % hasta ≈70 °C; desde allí decrece casi linealmente hasta 0 % a 125 °C. Por encima del punto de quiebre no puede usarse la potencia nominal.

## Página 37 — Derating por agrupamiento

La potencia por unidad disminuye al aumentar el número de resistores próximos. Para 12 unidades queda aproximadamente 70 % con 2″ (50,8 mm), 63 % con 1″ (25,4 mm) y 58 % con 0,5″ (12,7 mm); menor separación implica peor refrigeración y mayor reducción.

## Página 38 — Límite por altitud de un instrumento

Ejemplo del Tektronix TPS2024: operación 0–50 °C y altitud máxima de **3000 m**; no operación hasta 15 000 m. La tabla ilustra que el derating y los límites ambientales no se restringen a componentes: deben leerse en la especificación del equipo.

## Página 39 — Derating por altitud

Potencia admisible permanece en 100 % hasta 5000 pies (≈1524 m), cae a ≈80 % cerca de 25 000 pies y se estabiliza alrededor de 68 % desde ≈70 000 pies. Eje X: miles de pies; eje Y: porcentaje de watts nominales.

## Página 40 — Refrigeración forzada

La circulación de aire permite superar la potencia nominal en aire quieto: ≈100 % a 0 ft/min, ≈210 % a 500 ft/min, ≈300 % a 1000 ft/min y ≈350 % a 1500 ft/min. La curva es creciente, con pendiente algo menor a gran velocidad.

## Página 41 — Modelo resistivo, capacitivo e inductivo

Para un thin-film de 500 Ω, |Z| es aproximadamente resistivo a baja frecuencia; luego cae por capacitancia parásita, alcanza un mínimo resonante alrededor de decenas de GHz y vuelve a crecer por inductancia. Ambos ejes son logarítmicos: 10⁶–10¹² Hz y 10⁻³–10³ Ω.

## Página 42 — Metal-film y valor nominal

Gráfico |Z|/Rdc (%) versus frecuencia (1–1000 MHz) para resistores metal-film del mismo cuerpo:

- **1 MΩ:** empieza a caer cerca de 10 MHz, ≈45 % a 100 MHz y <10 % hacia 300 MHz.
- **100 kΩ:** caída desde decenas de MHz, ≈78 % a 100 MHz y ≈25 % hacia 350 MHz.
- **10 kΩ:** casi 100 % hasta ≈100 MHz y ≈60 % hacia 500 MHz.
- **1 kΩ:** cerca de 100 % hasta cientos de MHz y ≈82 % hacia 500 MHz.
- **100 Ω:** prácticamente 100 % en todo el tramo mostrado.
- **5 Ω:** muestra comportamiento inductivo/resonante: sube hasta ≈110 % alrededor de 250–300 MHz y vuelve a ≈100 %.

Conclusión: a igual geometría, los valores altos quedan dominados antes por capacitancia parásita; los muy bajos pueden elevar su impedancia por inductancia.

## Página 43 — Thin-film 0402 en GHz

Gráfico |Zin|/R versus 0,1–≈40 GHz para thin-film 0402, con C=0,0262 pF y L=0,00189 nH. Todas las curvas parten de ≈1:

- **50 Ω:** se vuelve inductivo por encima de varios GHz y llega a ≈1,65.
- **75 Ω:** permanece casi plana y termina cerca de ≈1,1.
- **100 Ω:** cae moderadamente hasta ≈0,65.
- **250 Ω:** cae hasta ≈0,30.
- **500 Ω:** cae hasta ≈0,17.
- **1000 Ω:** es la primera en desviarse, cerca de 1 GHz, y termina alrededor de ≈0,1.

La capacitancia domina antes cuanto mayor es R; la inductancia domina los valores bajos.

## Página 44 — Comparación de tecnologías en frecuencia

Gráfico Z/Rdc (%) de 100 kHz a >10 GHz. Las 12 curvas son:

1. Composición de carbón through-hole, **1 MΩ, ¼ W**: caída capacitiva más temprana, ya desde cientos de kHz.
2. Composición de carbón through-hole, **100 kΩ, ¼ W**: caída posterior a la 1, pero ya fuerte antes de 100 MHz.
3. Película gruesa SMD, **100 kΩ, 0603**: ≈100 % hasta decenas de MHz y luego caída capacitiva.
4. Película metálica SMD, **100 kΩ, cuerpo 0207, C=0,4 pF**: cae alrededor de 100 MHz.
5. Película metálica MELF, **10 kΩ, cuerpo 0204**: caída en centenas de MHz.
6. Hoja metálica SMD, **10 kΩ, 1210**: conserva 100 % más que las anteriores y cae hacia 1 GHz.
7. Película gruesa SMD, **1 kΩ, 0603, C=0,05 pF, L=0,4 nH**: casi plana hasta GHz y luego cae.
8. Película metálica MELF RF, **10 Ω, 0102, C=0,035 pF, L=0,8 nH**: diseño de alta frecuencia; se mantiene próximo a 100 % hasta >10 GHz y luego cae.
9. Película metálica MELF, **10 Ω, 0204**: presenta pico inductivo por encima de 120 % en centenas de MHz.
10. Película gruesa SMD, **10 Ω, 0603**: pico inductivo por encima de 120 % en varios GHz.
11. Película delgada SMD, **100 Ω, 0603, C=0,035 pF, L=1,2 nH**: sube inductivamente hacia ≈115–120 % cerca de 10 GHz.
12. Película gruesa SMD, **100 Ω, 0603**: desvío leve, alrededor de 100–105 % cerca de 10 GHz.

Conclusión visual: mayor R y cuerpos tradicionales favorecen caída capacitiva temprana; R baja y geometrías pequeñas extienden la zona resistiva, aunque aparece inductancia/resonancia.

## Página 45 — Código de colores through-hole

Cuatro bandas: dos dígitos, multiplicador, tolerancia (ejemplo 22×10¹=220 Ω, ±5 %). Cinco: tres dígitos, multiplicador, tolerancia (465×10³=465 kΩ, ±1 %). Seis agrega TCR (ejemplo 276 Ω, ±1 %). Dígitos negro→blanco = 0→9; multiplicadores 10⁰→10⁹, dorado 10⁻¹ y plateado 10⁻²; tolerancias: marrón 1 %, rojo 2 %, verde 0,5 %, azul 0,25 %, violeta 0,1 %, gris 0,05 %, dorado 5 %, plateado 10 %.

## Página 46 — Código de valores SMD

Con dos cifras significativas, el último dígito es exponente: 334=330 kΩ, 222=2,2 kΩ, 473=47 kΩ y 105=1 MΩ. Con tres cifras: 1001=1,00 kΩ, 4992=49,9 kΩ y 1000=100 Ω. `R` representa el punto decimal: 4R7=4,7 Ω, R300=0,30 Ω, 0R22=0,22 Ω, 0R01=0,01 Ω; `0` o `000` indican puente de 0 Ω.

## Página 47 — Códigos de dimensiones SMD

IEC métrico expresa largo×ancho en mm; EIA imperial, en pulgadas:

| IEC | Dimensiones (mm) | EIA | Dimensiones (in) |
|---:|---:|---:|---:|
| 0402 | 0,4×0,2 | 01005 | 0,0157×0,0079 |
| 0603 | 0,6×0,3 | 0201 | 0,024×0,012 |
| 1005 | 1,0×0,5 | 0402 | 0,039×0,020 |
| 1608 | 1,6×0,8 | 0603 | 0,063×0,031 |
| 2012 | 2,0×1,25 | 0805 | 0,079×0,049 |
| 2520 | 2,5×2,0 | 1008 | 0,098×0,079 |
| 3216 | 3,2×1,6 | 1206 | 0,126×0,063 |
| 3225 | 3,2×2,5 | 1210 | 0,126×0,098 |
| 4516 | 4,5×1,6 | 1806 | 0,177×0,063 |
| 4532 | 4,5×3,2 | 1812 | 0,18×0,13 |
| 5025 | 5,0×2,5 | 2010 | 0,197×0,098 |
| 6332 | 6,4×3,2 | 2512 | 0,25×0,13 |
| 7451 | 7,4×5,1 | 2920 | 0,29×0,2 |

**Un mismo código numérico puede significar otra medida según IEC/EIA.**

## Página 48 — Comparación física de tamaños

Equivalencias visuales sobre un dedo: imperial 01005→métrico 0402; 0201→0603; 0402→1005; 0603→1608; 0805→2012; 1008→2520; 1206→3216; 1210→3225; 1806→4516; 1812→4532; 2010→5025; 2512→6332. El dibujo no está a escala, pero conserva relaciones relativas.

## Página 49 — Redes y encapsulados múltiples

Versiones through-hole y SMD integran varios resistores en un único cuerpo. Los cortes identifican elemento resistivo, terminal interno común o separado, cubierta epoxi/protectora y sustrato cerámico; sirven para ahorrar área y aparear valores.

## Página 50 — Comparativa de resistores de película

| Tipo | Montaje | R | Tolerancia | Potencia | TCR (ppm/°C) | Temperatura | Frecuencia | Aplicación |
|---|---|---:|---:|---:|---:|---:|---|---|
| Película gruesa | ORIF | 5 mΩ–500 GΩ | ±0,01–±5 % | 0,063–150 W | ±5–±1000 | −65 a +220 °C | media/alta | uso general SMD |
| Película gruesa | SMD | 0,5 mΩ–500 GΩ | ±0,1–±5 % | 0,01–250 W | ±25–±1500 | −65 a +300 °C | media/alta | uso general SMD |
| Película delgada | ORIF | 10 mΩ–10 MΩ | ±0,02–±5 % | 0,125–100 W | ±5–±350 | −55 a +155 °C | media/alta | uso general SMD |
| Película delgada | SMD | 1 mΩ–240 MΩ | ±0,01–±5 % | 0,02–40 W | ±5–±500 | −65 a +250 °C | media/alta | uso general SMD |
| Película metálica | ORIF | 10 mΩ–10 GΩ | ±0,01–±5 % | 0,05–20 W | ±2–±350 | −65 a +275 °C | media/alta | uso general de orificio |
| Película metálica | SMD | 0,25 mΩ–10 MΩ | ±0,05–±5 % | 0,063–9 W | ±5–±1000 | −80 a +280 °C | media/alta | uso general de orificio |
| Óxido metálico | ORIF | 100 mΩ–30 GΩ | ±0,5–±5 % | 0,25–40 W | ±50–±400 | −65 a +275 °C | baja/media | uso general de orificio |
| Óxido metálico | SMD | no indicado | no indicado | no indicado | no indicado | no indicado | baja/media | uso general de orificio |
| Película de carbón | ORIF | 100 mΩ–50 MΩ | ±1–±5 % | 0,125–3 W | ±350–±1000 | −55 a +155 °C | baja/media | uso general de orificio |
| Película de carbón | SMD | 2,2 Ω–1,5 MΩ | ±2–±5 % | 0,25–1 W | 0–±500 | no indicado | baja/media | uso general de orificio |

Los extremos son máximos de catálogo y dependen del encapsulado; no describen un componente típico.

## Página 51 — Comparativa de alambre, composición, foil y elemento

| Tipo | Montaje | R | Tolerancia | Potencia | TCR (ppm/°C) | Temperatura | Frecuencia | Aplicación |
|---|---|---:|---:|---:|---:|---:|---|---|
| Alambre | ORIF | 2,7 mΩ–100 MΩ | ±0,01–±5 % | 0,175–40 W | ±3–±1800 | −65 a +355 °C | baja | potencia, orificio |
| Alambre | SMD | 4,7 mΩ–270 kΩ | ±0,1–±5 % | 0,5–5 W | ±20–±400 | −80 a +280 °C | baja | potencia, orificio |
| Composición de carbón | ORIF | 18 mΩ–22 MΩ | ±5–±10 % | 0,25–1 W | −700 a +400 | −55 a +125 °C | baja | pulsos/snubber, orificio |
| Composición de carbón | SMD | 2,7 mΩ–100 kΩ | ±5–±10 % | 0,25–1 W | ±400–±1300 | no indicado | baja | pulsos/snubber, orificio |
| Composición cerámica | ORIF | 27 mΩ–10 MΩ | ±5–±10 % | 0,5–11 W | ±300–±1300 | −55 a +220 °C | baja | pulsos/snubber, orificio |
| Composición cerámica | SMD | no indicado | no indicado | no indicado | no indicado | no indicado | baja | pulsos/snubber, orificio |
| Hoja metálica | ORIF | 1 mΩ–600 MΩ | ±0,001–±5 % | 0,125–40 W | ±0,2–±1000 | −65 a +350 °C | media/alta | sensado, pulsos, alta precisión, no inductivo |
| Hoja metálica | SMD | 0,5 mΩ–150 kΩ | ±0,01–±5 % | 0,0125–15 W | ±0,2–±1000 | −65 a +225 °C | media/alta | sensado, pulsos, alta precisión, no inductivo |
| Elemento metálico | ORIF | 1 mΩ–1 Ω | ±0,5–±5 % | 0,1–7 W | ±20–±100 | −65 a +325 °C | no indicado | sensado de corriente |
| Elemento metálico | SMD | 0,1 mΩ–1 Ω | ±0,1–±5 % | 0,05–15 W | ±20–±750 | −65 a +275 °C | no indicado | sensado de corriente SMD |

## Página 52 — Matriz cualitativa de selección

Leyenda: verde=por encima del promedio, rojo=por debajo, gris=alrededor. La matriz compara valor, tolerancia, potencia, TCR, temperatura, ruido, pulsos, estabilidad, frecuencia y costo. No existe una tecnología ganadora universal: foil destaca en precisión/TCR/estabilidad pero penaliza costo; alambre en potencia pero no frecuencia; composición/cermet en pulsos; películas gruesa/delgada/metálica equilibran uso general.

## Página 53 — Guía práctica de elección

Primera opción general SMD: película gruesa para costo o pull-up no crítico. Segunda: película delgada SMD o película metálica through-hole para puntos exigentes. Corriente alta: alambre sin requisitos finos, foil con precisión; precisión: alambre o foil; sensado: elemento metálico o foil. Para picos/sobrecarga: 1.º óxido metálico/cermet, 2.º película de carbón, 3.º composición de carbón.

## Página 54 — Lámina en blanco

La página no contiene texto, figuras ni datos técnicos visibles; funciona como cierre de la presentación.

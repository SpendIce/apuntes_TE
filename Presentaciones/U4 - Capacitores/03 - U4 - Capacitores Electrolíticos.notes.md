# Capacitores electrolíticos — notas completas de la presentación

Fuente: `03 - U4 - Capacitores Electrolíticos.pdf` — Facultad de Ingeniería del Ejército “Gral. Div. Manuel N. Savio”, Tecnología Electrónica (098R), Prof. Ing. Juan M. Dominici, J.T.P. Ing. Fernanda J. Zapata, 2026. 63 páginas.

---

## Página 1 — Portada

**CAPACITORES — Electrolíticos.** Portada institucional de la FIE, curso 2026.

---

## Página 2 — Capacitores no polarizados

Una de las tres técnicas de almacenamiento de carga: dos placas (ánodo y cátodo) y un dieléctrico intermedio, por ejemplo cerámica, mica, vidrio o película plástica. La lámina contrasta los símbolos: no polarizado (dos placas rectas) y polarizado (una placa recta y otra curva).

---

## Página 3 — Capacitores polarizados electrolíticos

También tienen ánodo y cátodo, pero el dieléctrico —un óxido metálico— sólo está en contacto con el ánodo; el contacto con el cátodo se hace mediante un electrolito. El electrolito conduce **iones**, no electrones: puede ser líquido o sólido; en el sólido, iones móviles migran por una red rígida (conductor superiónico). Se muestran cuatro convenciones de símbolo polarizado, con signo `+` o placa diferenciada.

---

## Página 4 — Capacitores electroquímicos

Los supercapacitores no poseen dieléctrico convencional. Almacenan carga por dos mecanismos: doble capa electrostática entre electrodo y electrolito y reacción electroquímica redox. La ilustración del “Super Capacitor” es mnemotécnica.

---

## Página 5 — Comparación visual de los mecanismos de almacenamiento

Diagrama “Fixed capacitors, charge storage principles”:

- Cerámicos/película: dos electrodos separados por dieléctrico de espesor `d`; almacenamiento electrostático y caída de potencial aproximadamente lineal en el dieléctrico.
- Electrolíticos: el óxido muy fino de espesor `d` está sobre el ánodo; el electrolito completa el contacto catódico. La caída se concentra en el óxido; en polímeros sólidos la caída en el electrolito es despreciable.
- Supercapacitor de doble capa: en cada electrodo/electrolito se forma una capa de Helmholtz de separación `a`; almacenamiento electrostático.
- Pseudocapacitor: transferencia de carga y reacciones redox; almacenamiento electroquímico.

La relación espacial importante es que un espesor efectivo extremadamente pequeño (`d` o `a`) eleva la capacitancia.

---

## Página 6 — Árbol de capacitores no polarizados

- **Cerámicos:** Clase 1 (`P100`, `NP0`, `N150`, `N220`), Clase 2 (`X7R`, `5ZU`, `Y5V`, `X7S`, `X8R`); Clase 3 aparece tachada.
- **Película:** película metalizada o lámina metálica; materiales: papel, `PP`, `PET`, `PEN`, `PPS`, `PTFE`.
- **Mica:** rama propia.

---

## Página 7 — Árbol de capacitores polarizados

- **Electrolíticos:** aluminio (húmedo, polímero híbrido y polímero sólido), tantalio (húmedo, MnO₂ sólido y polímero sólido), niobio (polímero sólido o MnO₂ sólido).
- **Electroquímicos:** doble capa y pseudocapacitor; ambos mecanismos pueden combinarse en un supercapacitor híbrido.

---

## Página 8 — Participación de cada tipo

Barra apilada del mercado total: cerámicos dominan; electrolíticos son la segunda fracción; película es menor. El desglose minoritario reúne mica, otros y supercapacitores. Dentro de electrolíticos: aluminio domina, luego tantalio y finalmente niobio. Composición indicada:

- aluminio: **90 % húmedo / 10 % polímero**;
- tantalio: **10 % húmedo / 90 % polímero o MnO₂**.

---

## Página 9 — Rango tensión–capacitancia por tecnología

Gráfico log-log: eje `x`, capacitancia de `1 pF` a `1 MF`; eje `y`, tensión de `1 V` a `100 kV`.

- Cerámicos: desde pF, amplia tensión, hasta decenas de kV.
- Película plástica: nF–µF y tensiones altas.
- Capacitores de potencia: µF–mF y máximas tensiones, hasta ~`100 kV`.
- Tantalio sólido: µF, tensión baja/media.
- Aluminio electrolítico: µF–F, tensión baja/media.
- Doble capa/supercapacitores: F–kF/MF, pero sólo pocos volts.

Conclusión: aumentar órdenes de magnitud de capacitancia implica sacrificar tensión de trabajo.

---

## Página 10 — Aspecto de las familias de aluminio y tantalio

Fotografía comparativa de encapsulados: tantalio (gota radial y chips SMD muy pequeños) frente a aluminio (cilíndricos SMD, radiales y unidades grandes). Muestra que ambos cubren múltiples escalas físicas, pero tantalio permite alta densidad volumétrica en SMD.

---

## Página 11 — Construcción y uso

Dos láminas metálicas rugosas (ánodo/cátodo) se separan con papel embebido en electrolito líquido; el óxido muy fino sobre el ánodo es el dieléctrico. En `C = ε·A/d`, la rugosidad aumenta `A` y el óxido reduce `d`, obteniendo alta capacitancia en poco volumen. Uso limitado a bajas frecuencias —hasta algunas decenas de kHz—; aplicaciones: bypass de baja frecuencia y almacenamiento de energía.

---

## Página 12 — Familias según el electrodo

- **Aluminio:** lámina de alta pureza y `Al₂O₃`; más económico y de mayor capacitancia.
- **Tantalio:** polvo sinterizado y `Ta₂O₅`; más pequeño y confiable.
- **Niobio:** polvo sinterizado y `Nb₂O₅`; parecido a tantalio y más barato, pero de mínima participación.

El árbol lateral confirma los electrolitos disponibles por familia.

---

## Página 13 — Familias según electrolito y conductividad

Tipos: húmedo, MnO₂, polímero sólido y polímero híbrido. Gráfico logarítmico de conductividad (`S/cm`):

- grafito: del orden de `10³ S/cm`;
- polímero conductor PEDOT: ~`10² S/cm`;
- polipirrol conductor: decenas de `S/cm`;
- sal TCNQ: ~`1 S/cm`;
- MnO₂ y ácido sulfúrico: ~`0,05–0,1 S/cm`;
- electrolito líquido acuoso: ~`0,01 S/cm`;
- electrolito líquido con solvente orgánico: unos milésimos de `S/cm`.

Los polímeros sólidos conducen varios órdenes más que los electrolitos húmedos, fundamento de su menor ESR.

---

## Página 14 — Participación por familia y electrolito

Dos tortas relacionadas:

- por **familia**, aluminio es claramente mayoritario, tantalio ocupa una fracción menor y niobio una cuña mínima;
- por **tipo de electrolito**, en aluminio domina el húmedo y quedan pequeñas fracciones de polímero e híbrido; en tantalio domina MnO₂, seguido por polímero, con húmedo mínimo.

Es la misma relación cuantificada en página 8.

---

## Página 15 — Inicio de fabricación del aluminio

Se parte de rollos de aluminio. Un ataque electroquímico genera una superficie microscópicamente porosa, aumentando el área efectiva. La foto SEM muestra cavidades/canales distribuidos sobre la lámina.

---

## Página 16 — Rugosidad según tensión

Micrografías `×500`: la lámina de **bajo voltaje** tiene porosidad fina, densa y ramificada; la de **alto voltaje** muestra canales/columnas más grandes y separados. La geometría del ataque se ajusta a la tensión que debe soportar el óxido.

---

## Página 17 — Flujo de fabricación del electrolítico húmedo de aluminio

Secuencia visual:

1. corte del rollo (`foil slitting`);
2. soldadura de terminales a láminas de ánodo/cátodo;
3. bobinado con separadores de papel;
4. corte de la sección bobinada;
5. impregnación con electrolito, con baja presión de aire;
6. montaje en carcasa con sello de goma;
7. sellado;
8. aislamiento exterior;
9. reformado eléctrico (`post-forming`);
10. prueba del 100 % y marcado.

---

## Página 18 — Sección del aluminio húmedo

El sándwich enrollado alterna ánodo rugoso cubierto por `Al₂O₃`, papel con electrolito y lámina catódica rugosa. El electrolito contacta iónicamente el óxido del ánodo y la rugosidad del cátodo. La fotografía inferior identifica las tres tiras antes del bobinado: ánodo, cátodo y papel húmedo.

---

## Página 19 — Despiece de un capacitor de aluminio húmedo

Vista explotada: aislante de goma y terminales, rollo activo con hoja de ánodo, papel electrolítico, cinta y hoja de cátodo, cápsula de aluminio y funda termocontraíble. La foto del componente abierto confirma el rollo real.

---

## Página 20 — Encapsulado SMD y de orificio

Cortes constructivos de ambos formatos: carcasa de aluminio, venteo de seguridad, rollo ánodo/papel/cátodo impregnado, goma de sellado, terminales y manga aislante. El SMD agrega placa terminal/base; el radial lleva dos patas.

---

## Página 21 — Cuatro encapsulados de aluminio húmedo

Radial (dos patas en una cara), axial (una pata por extremo), montaje superficial `SMD V-Chip` y montaje mecánico grande con bornes roscados. Las fotos muestran la progresión desde PCB compacta hasta almacenamiento de potencia.

---

## Página 22 — Aluminio bobinado con polímero sólido

Disponible de orificio y SMD. En el corte, el separador y la lámina anódica con `Al₂O₃` quedan impregnados/contactados por polímero conductor; capas de grafito/plata forman el cátodo externo. A diferencia del húmedo, no depende de un líquido volátil.

---

## Página 23 — Aluminio chip apilado con polímero

En vez de rollo, apila láminas anódicas grabadas y oxidadas. Polímero conductor cubre el óxido; grafito y plata conectan al leadframe catódico, mientras la lámina de aluminio se une al leadframe anódico por `stitching`. Todo queda moldeado en resina. El apilado reduce recorridos y ESR.

---

## Página 24 — Aluminio de polímero híbrido

Formato SMD bobinado. Combina polímero conductor y electrolito no sólido alrededor del separador, con `Al₂O₃` como dieléctrico. Busca menor ESR que el húmedo manteniendo ventajas de autorreparación/robustez del líquido.

---

## Página 25 — Fabricación del tantalio

Flujo: polvo de Ta → prensado alrededor del alambre anódico → sinterizado poroso → formado/oxidación (`Ta₂O₅`) → impregnación/pirolisis con Mn(NO₃)₂ para formar MnO₂ → contacto de grafito/plata → terminal catódico → moldeo → ensayo/selección y marcado. El “pellet” poroso aporta enorme área.

---

## Página 26 — Ánodo sinterizado de tantalio con MnO₂

El alambre de Ta entra al pellet sinterizado. Cada grano interconectado queda recubierto por `Ta₂O₅` dieléctrico; los poros se llenan con MnO₂ catódico, luego grafito y plata. La micrografía confirma la red porosa: el capacitor efectivo está distribuido en toda esa superficie interna.

---

## Página 27 — Chip SMD de tantalio con MnO₂

Corte: pellet sinterizado/oxidado unido por alambre al leadframe anódico `+`; sucesivas capas externas de MnO₂, carbono y plata se sueldan al leadframe catódico `−`; carcasa epoxi moldeada. La foto muestra encapsulado amarillo/negro.

---

## Página 28 — Despiece de chip SMD de tantalio

La banda y el bisel marcan el **ánodo positivo**. Despiece: carcasa epoxi, leadframe catódico con adhesivo de plata, pellet, arandela y alambre de tantalio soldado al leadframe anódico. Corte detallado: Ta (núcleo), `Ta₂O₅` (1.ª capa), MnO₂ (2.ª), carbono (3.ª), pintura de plata (4.ª).

---

## Página 29 — Tantalio radial con MnO₂

Encapsulado gota de resina amarilla. Corte: pellet de Ta y alambre; capas radiales `Ta₂O₅` → MnO₂ → carbono → plata. Un terminal conecta el alambre (`+`) y otro la plata (`−`).

---

## Página 30 — Tantalio axial con MnO₂

Pellet cilíndrico en epoxi, alambre de Ta en el extremo positivo, adhesivo/plata para el terminal negativo. El detalle conserva las cuatro capas funcionales alrededor del tantalio: óxido, MnO₂, carbono y plata.

---

## Página 31 — Tantalio axial MIL hermético

Carcasa de latón, tubos/terminales axiales, soldaduras y sellos herméticos de vidrio con mangas aislantes. En el interior: pellet, alambre, `Ta₂O₅`, MnO₂, carbono y plata. La construcción metálica hermética está orientada a confiabilidad militar.

---

## Página 32 — Tantalio con polímero sólido: pellet

Misma geometría porosa del tantalio, pero el cátodo interno es **polímero conductor** sobre `Ta₂O₅`, seguido por grafito y plata. La mayor conductividad del polímero explica ESR menor que MnO₂.

---

## Página 33 — Tantalio SMD con polímero

Pellet sinterizado/oxidado con capas de polímero, carbono y plata; alambre soldado al terminal anódico, plata al terminal catódico y carcasa moldeada. Externamente se parece al tantalio MnO₂; cambia el electrolito interno.

---

## Página 34 — Tantalio con electrolito húmedo

Corte de lata metálica: pellet sinterizado/formado (ánodo), electrolito líquido, cátodo/carcasa de tantalio, aislante de teflón y header; el alambre anódico sale aislado y la carcasa sirve de contacto catódico. Se muestra una unidad Vishay hermética real.

---

## Página 35 — Chips múltiples en paralelo

Vista lateral y superior de varios pellets/celdas dentro de un mismo encapsulado, todos conectados en paralelo entre leadframes comunes. La capacitancia suma y la ESR equivalente disminuye aproximadamente con el número de elementos iguales.

---

## Página 36 — Electrolítico de niobio

Equivalente constructivo al tantalio; niobio es más abundante y barato, pero tiene baja cuota de mercado. Se presenta como chip SMD. Ánodo: polvo de niobio sinterizado; dieléctrico: `Nb₂O₅` anodizado; electrolito más común: MnO₂.

---

## Página 37 — Ánodo de niobio con MnO₂

Pellet poroso con alambre. Cada grano de óxido de niobio sinterizado está cubierto por `Nb₂O₅`; poros con MnO₂ o polímero conductor, luego grafito y plata. Es la analogía directa del pellet de tantalio.

---

## Página 38 — Chip SMD de niobio con MnO₂

Sección: alambre de niobio soldado al leadframe `+`, pellet sinterizado/oxidado, capas MnO₂–carbono–plata soldadas al leadframe `−`, carcasa moldeada. Misma topología de tantalio SMD, cambiando el metal/óxido.

---

## Página 39 — Envejecimiento del electrolito húmedo

Aluminio y tantalio húmedos poseen una limitación única: el líquido se evapora con el tiempo. La evaporación acelera cerca de la temperatura máxima; por eso vida útil y temperatura de carcasa son criterios centrales de diseño.

---

## Página 40 — Vida útil según temperatura: método Panasonic

Eje vertical: temperatura de carcasa `40–125 °C`; eje horizontal logarítmico: horas, con escalas equivalentes para operación `24 h/día` y `8 h/día`. Familias base: (1) `105 °C/1000 h`, (2) `105 °C/2000 h`, (3) `105 °C/5000 h`, (4) `125 °C/2000 h`. Todas las rectas descienden: reducir ~`10 °C` duplica aproximadamente la vida. Ejemplo visual: una pieza `105 °C/2000 h` alcanza decenas de miles de horas a 60–70 °C.

---

## Página 41 — Curva de fallas a lo largo de la vida

Curva tipo bañera: tasa alta inicial (**mortalidad infantil**), zona baja aproximadamente constante (**fallas aleatorias/vida útil**) y aumento pronunciado final (**desgaste/degradación**). Las líneas verticales delimitan las tres etapas; para electrolíticos de aluminio el fin de vida es degradación, no un instante sin antecedentes.

---

## Página 42 — Fórmula de vida útil

Regla de los 10 °C:

`L = L₀ · 2^((T₀ − T)/10)`

`L`: vida esperada; `L₀`: vida de hoja de datos a temperatura máxima; `T₀`: temperatura máxima especificada; `T`: máxima temperatura real de carcasa. Ejemplo: `2000 h @ 105 °C`, carcasa a `65 °C`:

`L = 2000·2^((105−65)/10) = 2000·2⁴ = 32 000 h`

Equivale a `3,6 años` a 24 h/día o `11 años` a 8 h/día. Si ripple < `1/3` del máximo se asume `Tcarcasa ≈ Tambiente`; si no, medir elevación térmica en gabinete cerrado. La ambiente no debe superar `65 °C` menos esa elevación.

---

## Página 43 — Parámetros que degradan con el tiempo

Cuatro gráficos hasta `2000 h` para una pieza `2000 h @ 105 °C`; rojo = límites de hoja de datos:

- capacitancia relativa: desciende de ~1,0 hasta el límite inferior ~0,8;
- `tan δ` o ESR: aumenta desde ~0,1 hasta ~0,5–0,6;
- impedancia: aumenta desde ~0,3 hasta ~1,0 relativa;
- fuga: en esta curva disminuye, desde ~`10⁰` hacia `10⁻¹ µA`.

El criterio de fin de vida se alcanza cuando algún parámetro cruza su límite, no sólo por circuito abierto.

---

## Página 44 — Ejemplo Vishay 097 RLP 7

La hoja de datos de un aluminio radial bajo de 7 mm declara **Useful life: 1500 h at 85 °C**. Presenta carcasa cilíndrica azul, terminales radiales y especificaciones de la serie; esa vida base se combina con el gráfico del fabricante, no necesariamente con la regla simplificada de página 42.

---

## Página 45 — Valores de la serie Vishay usados para ripple

| `U_R` (V) | `C_R` a 120 Hz (µF) | carcasa ØD×L (mm) | `I_R` 120 Hz, 85 °C (mA) | `I_L2` a 2 min (µA) | `tan δ` 120 Hz | `Z` 100 kHz (Ω) |
|---:|---:|---:|---:|---:|---:|---:|
| 6,3 | 22 | 4×7 | 31 | 3 | 0,24 | 8,4 |
| 6,3 | 47 | 5×7 | 47 | 3 | 0,24 | 4,6 |
| 6,3 | 220 | 6,3×7 | 90 | 14 | 0,24 | 1,8 |
| 10 | 33 | 5×7 | 43 | 4 | 0,20 | 3,7 |
| 10 | 100 | 6,3×7 | 80 | 10 | 0,20 | 2,2 |

La columna destacada es `I_R`, necesaria para calcular `I_A/I_R`.

---

## Página 46 — Multiplicador de vida por ripple y temperatura

Eje `x`: temperatura ambiente `40–100 °C`; eje `y`: `I_A/I_R` hasta ~3,3; diagonales: multiplicador de vida (`1`, `1,5`, `2`, `3`, `4`, `6`, `10`, `15`, `20`, `30`, `40`, `60`, `100`, etc.). `I_A` es ripple real a 120 Hz; `I_R`, máximo de hoja a 120 Hz y 85 °C.

Ejemplo marcado: con `I_A/I_R = 1,4`, a `60 °C` el multiplicador es `4`, por lo que `1500 h → 6000 h`; a `80 °C`, multiplicador `1`, quedan `1500 h`. No se puede operar a 85 °C con esa relación porque el ripple real excede el admisible a esa temperatura.

---

## Página 47 — Comparación de dieléctricos sólidos

| Ánodo | Dieléctrico | Estructura | permitividad relativa | ruptura (V/µm) | espesor (nm/V) |
|---|---|---|---:|---:|---:|
| Al | `Al₂O₃` | amorfa | 9,6 | 710 | 1,4 |
| Al | `Al₂O₃` | cristalina | 11,6–14,2 | 800–1000 | 1,25–1,0 |
| Ta | `Ta₂O₅` | amorfa | 27 | 625 | 1,6 |
| Nb/óxido de Nb | `Nb₂O₅` | amorfa | 41 | 400 | 2,5 |

Niobio tiene mayor permitividad, pero menor campo de ruptura y exige más espesor por volt.

---

## Página 48 — Rangos de electrolíticos

| Familia | Electrolito | C (µF) | V máx. | T máx. (°C) |
|---|---|---:|---:|---:|
| Al, lámina atacada | no sólido orgánico (GBL/DMF/DMA) | 0,1–1 000 000 | 550 | 105/125/150 |
| Al, lámina atacada | no sólido (bórax/glicol) | 0,1–2 700 000 | 630 | 85/105 |
| Al, lámina atacada | no sólido acuoso | 1–18 000 | 100 | 85/105 |
| Al, lámina atacada | polímero sólido | 10–1500 | 25 | 105 |
| Al, lámina atacada | híbrido polímero + líquido | 6,8–1000 | 125 | 105/125 |
| Ta, ánodo sinterizado | no sólido, ácido sulfúrico | 0,1–18 000 | 630 | 125/200 |
| Ta, ánodo sinterizado | MnO₂ sólido | 0,1–3300 | 125 | 125/150 |
| Ta, ánodo sinterizado | polímero sólido | 10–1500 | 25 | 105 |
| Óxido de Nb, ánodo sinterizado | MnO₂ sólido | 1–1500 | 10 | 105 |
| Óxido de Nb, ánodo sinterizado | polímero sólido | 4,7–470 | 16 | 105 |

---

## Página 49 — ESR, ripple y fuga: aluminio

Comparación a tamaño similar; ESR a `100 kHz, 20 °C`, ripple a `85/105 °C`, fuga tras 2 min:

| Tecnología / tipo | dimensiones (mm) | ESR máx. (mΩ) | ripple máx. (mA) | fuga máx. (µA) |
|---|---:|---:|---:|---:|
| polímero, Panasonic SP-UE 180/6,3 | 7,3×4,3×4,2 | 7 | 3700 | 40 (`0,04CV`) |
| polímero, Kemet A700 220/6,3 | 7,3×4,3×4,3 | 10 | 4700 | 40 (`0,04CV`) |
| polímero, Panasonic SVP 120/6,3 | 6,3×6 | 17 | 2780 | 200 (`0,2CV`) |
| híbrido, Panasonic ZA 100/25 | 6,3×7,7 | 30 | 2000 | 10 (`0,01CV`) |
| húmedo SMD glicol/bórax, NIC NACY 220/10 | 6,3×8 | 300 | 300 | 10 (`0,01CV`) |
| húmedo SMD acuoso, NIC NAZJ 220/16 | 6,3×8 | 160 | 600 | 10 (`0,01CV`) |

La fuga se infiere por `dV/dt` dos minutos después de retirar tensión, sin carga; `CV = C·V`. Los polímeros ofrecen ESR muy baja y gran ripple, a costa de mayor fuga.

---

## Página 50 — ESR, ripple y fuga: tantalio/niobio

| Familia / tipo | dimensiones (mm) | ESR máx. (mΩ) | ripple máx. (mA) | fuga máx. (µA) |
|---|---:|---:|---:|---:|
| Ta MnO₂, Kemet T494 330/10 | 7,3×4,3×4,0 | 100 | 1285 | 10 (`0,01CV`) |
| Ta multiánodo MnO₂, T510 330/10 | 7,3×4,3×4,0 | 35 | 2500 | 10 (`0,01CV`) |
| Ta polímero, T543 330/10 | 7,3×4,3×4,0 | 10 | 4900 | 100 (`0,1CV`) |
| Ta multiánodo polímero, T530 150/10 | 7,3×4,3×4,0 | 5 | 4970 | 100 (`0,1CV`) |
| Nb MnO₂, AVX NOS 220/6,3 | 7,3×4,3×4,1 | 80 | 1461 | 20 (`0,02CV`) |
| Nb multiánodo MnO₂, AVX NBM 220/6,3 | 7,3×4,3×4,1 | 40 | 2561 | 20 (`0,02CV`) |
| Nb polímero, NEC NMC 100/10 | 7,3×4,3×2,8 | no indicado | no indicado | 20 (`0,02CV`) |

Multiánodo y polímero reducen ESR y elevan ripple; el polímero aumenta fuga.

---

## Página 51 — Absorción dieléctrica

Tabla: tantalio con electrolito sólido, **2–3 %** (otras referencias citadas llegan a `10 %`); aluminio con electrolito no sólido, **10–15 %**. La tensión puede “reaparecer” tras descarga por relajación dieléctrica, más en aluminio húmedo.

---

## Página 52 — `|Z|` y ESR de cinco capacitores de 100 µF

Ejes logarítmicos: frecuencia `0,1–10 000 kHz`, impedancia/ESR `0,001–100 Ω`; líneas continuas=`|Z|`, punteadas=ESR.

1. Al húmedo V-chip (azul): mayor Z/ESR; resonancia amplia ~centenas de kHz.
2. Ta MnO₂ SMD (amarillo): mejora intermedia.
3. Al polímero SMD (rojo): ESR ~`0,01 Ω` y mínimo de Z bajo.
4. Ta polímero SMD (verde): ESR ~`0,03–0,1 Ω`.
5. MLCC (negro): menor ESR y resonancia más profunda (~`0,001–0,01 Ω`), pero sube inductivamente después.

Todas las Z caen capacitivamente, alcanzan un mínimo resonante y vuelven a subir por ESL.

---

## Página 53 — Tantalio MnO₂ vs polímero, ambos 150 µF

Modelos Kemet T495D (MnO₂) y T520D (polímero), `100 Hz–10 MHz`. Ambos parten cerca de `10 Ω` y bajan. MnO₂ estabiliza ESR cerca de `0,1 Ω`; polímero cerca de `0,03 Ω`. El mínimo de Z del polímero es menor y se mantiene bajo en un rango más ancho; ambos suben a MHz por inductancia.

---

## Página 54 — Aluminio húmedo vs MLCC

Gráfico `10¹–10⁸ Hz`, `0,001–100 Ω`. Series:

- aluminio: `1000 µF`, `100 µF`, `10 µF`, `1 µF` (líneas continuas);
- MLCC: `10 µF`, `1 µF`, `100 nF` (líneas punteadas).

Cada curva es en “V”: descenso capacitivo, mínimo resonante, ascenso inductivo. Los aluminios alcanzan mínimos más altos (~`0,03–1 Ω`) y a menor frecuencia; los MLCC llegan a milésimos/centésimos de ohm a frecuencias más altas. Un banco desacoplador combina valores para cubrir bandas.

---

## Página 55 — Capacidad del aluminio húmedo vs frecuencia

`C/C₀` contra `10 Hz–100 kHz`; curvas de `25 V`, `160 V` y `450 V`. Todas valen ~1 cerca de **120 Hz** (frecuencia de especificación) y disminuyen al subir frecuencia. La de 25 V cae antes y más; 160/450 V conservan mejor capacidad hasta kHz, pero también terminan en ~0,5–0,7 a 100 kHz.

---

## Página 56 — Aluminio húmedo vs híbrido en frecuencia

Ejes log: `C = 0,1–1000 µF`, `f = 100 Hz–10 MHz`. E-Cap húmedo ~`100 µF` cae desde pocos kHz; híbrido ~`10 µF` permanece casi plano hasta cientos de kHz/≈1 MHz y recién después cae. Aunque de menor valor nominal, el híbrido retiene su capacidad a frecuencia mucho mayor.

---

## Página 57 — Capacidad de aluminio vs temperatura

`C/C₀` entre `−40` y `105 °C`:

- 25 V húmedo (verde): ~0,7 a −40 °C, cruza 1 cerca de 20 °C y llega ~1,2 a 105 °C;
- 450 V húmedo (azul): ~0,9 a −40 °C y ~1,08 a 105 °C;
- 25 V polímero (rojo): ~0,94 a −40 °C y ~1,1 a 105 °C.

El polímero y el húmedo de alta tensión son más estables en frío que el húmedo de 25 V.

---

## Página 58 — Tantalio 150 µF: capacidad vs frecuencia

T495D MnO₂ y T520D polímero. Ambos mantienen ~`150 µF` a baja frecuencia. MnO₂ empieza a caer antes (decenas de kHz); polímero conserva el valor hasta más cerca de `100 kHz` y su transición queda desplazada a la derecha. Ambos tienden a pocos µF en varios MHz.

---

## Página 59 — ESR vs temperatura: húmedo e híbrido

ESR a `100 kHz`, `−60–120 °C`. El aluminio húmedo (`E-Cap`) crece fuertemente en frío: varios ohmios a `−55 °C`, ~`0,1 Ω` a 20 °C y ~`0,03 Ω` hacia 120 °C. El híbrido permanece alrededor de `0,03–0,05 Ω` en casi todo el rango. El electrolito líquido pierde conductividad en frío; el polímero evita esa penalización.

---

## Página 60 — Polímero vs MLCC X5R con temperatura

Ambos nominalmente `6,3 V/47 µF`; eje `ΔC/C (%)`, `−55–105 °C`.

- polímero (azul): variación suave, ~`−3 %` a −55 °C a `+4 %` a 105 °C;
- MLCC X5R (rojo): ~`−14 %` a −55 °C, cerca de cero a 25–40 °C y cae hasta ~`−23 %` a 105 °C.

El polímero es mucho más estable térmicamente.

---

## Página 61 — Polímero vs MLCC X5R con bias DC

Mismos `6,3 V/47 µF`. Eje `DC bias 0–6,3 V`; polímero (azul) permanece cerca de `0 %` de cambio. MLCC (rojo) pierde aproximadamente `−20 %` a 1,3 V, `−50 %` a 2,6 V y `−80 %` cerca de tensión nominal. La capacitancia nominal de un X5R no representa su capacidad efectiva bajo bias.

---

## Página 62 — Ejemplo Panasonic EEHZA1H220P

Aluminio híbrido `22 µF/50 V`, `Ø6,3×5,8 mm`, `−55…105 °C`, tolerancia `±20 %`, `tanδ ≤ 0,10` a 120 Hz, fuga `≤11 µA (0,01CV)` tras 2 min, ESR `≤80 mΩ` a 100 kHz, ripple `≤1100 mArms` a 100 kHz/105 °C, vida `10 000 h @ 105 °C`.

Dimensiones: `D=6,3`, `L=5,8±0,3`, `A,B=6,6`, `H≤7,8`, `I=2,6`, `W=0,65±0,10`, `P=1,8`, `K=0,35+0,15/−0,20 mm`. El dibujo marca polaridad, lote y código de serie/capacidad.

---

## Página 63 — Curvas del EEHZA1H220P

Cuatro gráficos:

1. **Frecuencia–`|Z|`, ESR, ESL** (`100 Hz–10 MHz`, excitación 0,5 Vrms): `|Z|` cae de decenas de Ω hasta mínimo ~`0,02 Ω` cerca de 1 MHz y luego sube; ESR cae de ~1 Ω a ~`0,02–0,03 Ω`; ESL emerge cerca de 1 MHz y se estabiliza en pocos nH.
2. **Frecuencia–C y `tanδ`:** C permanece ~22 µF hasta decenas/cientos de kHz y cae hacia 10 MHz; `tanδ` crece y tiene un pico resonante pronunciado cerca de 1 MHz.
3. **Temperatura–C y `tanδ`** (1 Vrms): C cambia aproximadamente de `−10 %` a −55 °C a `+6 %` a 105 °C; `tanδ` se mantiene bajo (~0,02–0,05), algo mayor en frío.
4. **ESR–frecuencia por temperatura:** siete series `−55`, `−45`, `−25`, `0`, `20`, `85`, `105 °C`. Todas disminuyen con frecuencia y convergen cerca de `0,03 Ω` a 1 MHz; cuanto menor la temperatura, mayor ESR, especialmente a baja frecuencia.


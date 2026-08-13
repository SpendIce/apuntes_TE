# 0002 · Ranking de pulso/sobrecarga: manda el MATERIAL, no la geometría (U3·50-51-53)

- **Fecha:** 2026-07-02
- **Lección:** `lessons/0003-resistencias.html` §5 (fila "picos/sobrecargas")
- **Fuente:** U3 Resistores, diapos 50, 51 y 53

## Insight

El ranking de pulso de la diapo 53 (1.º óxido metálico/composición cerámica,
2.º película de carbón, 3.º composición de carbón) **NO** se explica por
"película se quema / másico aguanta".

Prueba dura: el **óxido metálico es película** y va **1.º**, arriba de la
composición de carbón que es **másica**. Y película de carbón (2.º) le gana a
composición de carbón (3.º), ambos carbón, uno película y otro másico.

Lo que decide es la **robustez del material**: techo de temperatura + potencia +
estabilidad tras el golpe. El ranking sigue casi exacto la temp. máxima:

```
+275 (óxido met.) ≈ +220 (cermet) > +155 (peli. carbón) > +125 (comp. carbón)
```

Datos (págs. 50-51):
- Óxido metálico: +275 °C / 40 W
- Composición cerámica (cermet): +220 °C / 11 W
- Película de carbón: +155 °C / 3 W
- Composición de carbón: +125 °C / 1 W (además deriva mucho tras el pulso → último recurso)

## Corrección aplicada

La justificación previa de la fila de pulsos decía "másico absorbe, película se
quema" — falso y autocontradictorio con el propio ranking. El usuario lo detectó.
Reescrita con el criterio de temperatura/potencia/estabilidad del material.

## Patrón

Segundo caso (tras `learning-records/0001`) donde una regla geométrica simple
("bulk vs film") distorsiona la fuente. Verificar SIEMPRE contra las tablas de
parámetros (págs. 50-51) antes de dar un "porqué" en las guías de memorización.

# 0001 · "Requerimientos técnicos" ≠ precisión (guía selección resistores, U3·53)

- **Fecha:** 2026-07-02
- **Lección:** `lessons/0003-resistencias.html` §5
- **Fuente:** U3 Resistores, diapositiva 53 (texto literal del PDF)

## Insight

En la guía de selección de resistores, **"requerimientos técnicos"** es el eje
organizador de TODA la diapo, NO un sinónimo de "precisión". Abarca el paquete de
calidad completo: tolerancia, TCR, estabilidad/envejecimiento, ruido, comportamiento
no inductivo/frecuencia.

Prueba: la diapo lista "Para resistores de precisión" como categoría **aparte**, y
adentro vuelve a subdividir en sin/con requerimientos técnicos. Si fueran lo mismo
sería "precisión con precisión" (circular). Precisión ⊂ requerimientos técnicos.

Alambre vs foil aparece idéntico en "corriente alta" y "precisión" por la misma
razón: ambos bancan potencia y tolerancia, pero el foil suma TCR ±0,2 ppm/°C, no
inductivo y estabilidad → entra cuando hay requerimientos técnicos. Alambre =
versión barata, inductiva, cuando la calidad no importa.

## Corrección aplicada

La versión previa de §5 reducía mal "requerimientos técnicos" a "precisión fina"
en el caso de corriente alta. El usuario lo detectó. Reescrita §5 con tabla
situación→elección→porqué, box conceptual y 4.º ítem de quiz. Regla mnemotécnica:
foil = respuesta segura cuando la situación pide calidad.

## Preferencia observada

El usuario quiere **justificaciones de las decisiones** para memorizar, no listas
secas. Aplicar este patrón (el "por qué" al lado de cada dato) en futuras guías de
memorización.

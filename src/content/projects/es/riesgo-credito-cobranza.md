---
title: Riesgo de crédito y prioridad de cobranza
question: Con el mismo equipo de cobranza, ¿a quién conviene llamar primero?
summary: A quien más pérdida esperada tiene, no al más atrasado. Llamando al 10% de la cartera, ordenar por probabilidad de impago por deuda cubre el 61% del monto en riesgo, frente al 45% de la regla habitual.
tags: [Riesgo de crédito, Cobranza, Machine Learning]
date: 2026-12-12
kpi: "61% vs. 45%"
kpiText: "del monto en riesgo cubierto llamando al 10% de los clientes"
lang: es
slug: riesgo-credito-cobranza
ref: riesgo-credito
image: /img/riesgo-credito-dashboard.png
thumb: /img/riesgo-credito-thumb.webp
repo: https://github.com/rdulanto/riesgo-credito-cobranza
pipeline:
  - { k: Datos, t: UCI (CC BY 4.0), d: "30,000 clientes de tarjeta, 6 meses de historia de pago" }
  - { k: Calidad, t: Limpieza documentada, d: "Códigos fuera de diccionario y variables solo del pasado" }
  - { k: Modelo, t: Regla vs. logística vs. LightGBM, d: "Sin sexo, edad ni estado civil; calibración y sesgo" }
  - { k: Decisión, t: Corte por costo y cola de cobranza, d: "Pérdida esperada con capacidad de 5%, 10% y 20%" }
stack: [Python, pandas, scikit-learn, LightGBM, matplotlib]
---

## La pregunta de negocio

Un área de cobranza no puede llamar a todos. Cada mañana decide a quién contactar con la gente que tiene, y lo habitual es empezar por los más atrasados. La pregunta es si un modelo de riesgo cambia esa decisión y cuánto vale el cambio. **Respuesta corta:** sí. Con la misma capacidad, ordenar por pérdida esperada (probabilidad de impago por deuda) cubre el 61% del monto en riesgo, frente al 45% de llamar primero a los más atrasados.

## Paso a paso

### 1. Datos y fuente

*Default of Credit Card Clients* del repositorio UCI (licencia CC BY 4.0): 30,000 clientes de tarjeta de crédito de Taiwán en 2005, con su línea, seis meses de estado de pago, facturación y pagos, y si cayeron en impago el mes siguiente. La tasa de impago es 22.1%. Es un dato público y antiguo: sirve para mostrar el método, no para calibrar una cartera actual.

### 2. Limpieza y calidad

- No hay IDs duplicados.
- 345 registros de educación y 54 de estado civil traen códigos que no están en el diccionario. Se agrupan en "otros" y queda documentado.
- Todas las variables derivadas usan solo meses anteriores al que se predice: meses con atraso, atraso máximo, uso de la línea y pago sobre deuda.

### 3. Método

- **Partición:** 60% entrenamiento, 20% validación y 20% prueba, estratificada. La prueba (6,000 clientes) no se toca hasta el final.
- **Tres alternativas:** la regla de negocio "atrasado este mes", una regresión logística y LightGBM con un ajuste simple en validación.
- **Variables protegidas fuera:** el modelo no usa sexo, edad ni estado civil. Agregarlas solo sube el AUC en 0.0008, así que no hay razón para usarlas.
- **Punto de corte por costo:** se elige el umbral que minimiza el costo en validación, suponiendo que no anticipar un impago cuesta 3, 5 o 10 veces más que una acción preventiva innecesaria.
- **Cola de cobranza:** con capacidad para llamar al 5%, 10% o 20% de los clientes, se comparan cuatro órdenes: más atrasados, mayor deuda, mayor probabilidad y mayor pérdida esperada.

### 4. Validación

- **Discriminación** en prueba: AUC y KS.
- **Calibración:** probabilidad promedio frente a impago real por decil.
- **Sesgo:** con el corte de costo 5, se compara por sexo y por edad cuántos clientes se marcan, cuántos impagos se capturan y cuántas falsas alarmas hay.

## Resultados

| Pregunta | Respuesta |
| --- | --- |
| ¿El modelo ordena mejor que la regla? | Sí. AUC de 0.78 con LightGBM, 0.74 con la logística y 0.68 con la regla "atrasado este mes". |
| ¿Cuánto ahorra frente a la regla? | Si no anticipar un impago cuesta 5 veces más, el costo del error baja 14%. Si cuesta 10 veces más, baja 42%. |
| ¿A quién llamar primero? | Al 10% de capacidad, la pérdida esperada cubre el 61% del monto en riesgo, frente a 48% por mayor deuda, 45% por más atrasados y 43% por mayor probabilidad. |
| ¿Las probabilidades son creíbles? | Sí. En el decil más riesgoso el modelo dice 71% y el impago real es 70%. En el menos riesgoso, 3.6% y 3.7%. |
| ¿Trata distinto a hombres y mujeres? | Poco. Captura 75% de los impagos en ambos grupos; las falsas alarmas son 39% y 37%. |
| ¿Y por edad? | Captura entre 73% y 78% de los impagos en todos los tramos. El grupo de 50 años a más tiene algo más de falsas alarmas (42%). |

Un hallazgo que no esperaba: ordenar solo por probabilidad de impago cubre **menos** monto que la regla habitual (43% frente a 45%). El modelo acierta a quién no pagará, pero muchos de esos clientes deben poco. Lo que cambia la decisión es combinar la probabilidad con la deuda.

## Ficha del modelo

| Campo | Detalle |
| --- | --- |
| Uso previsto | Ordenar la cola diaria de cobranza preventiva y elegir a quién contactar con capacidad limitada. |
| Uso no previsto | Aprobar o rechazar créditos, fijar tasas o límites, o cualquier decisión individual sin revisión humana. |
| Datos | UCI Default of Credit Card Clients, 30,000 clientes, Taiwán, 2005. |
| Variables | Línea, educación, 6 meses de estado de pago, facturación y pagos, y 4 derivadas. Sin sexo, edad ni estado civil. |
| Métricas en prueba | AUC 0.78, KS 0.42, Brier 0.135. |
| Revisión de sesgo | Por sexo y por edad: captura y falsas alarmas similares. Vigilar el grupo de 50 años a más. |
| Monitoreo sugerido | AUC y calibración mensual por decil, estabilidad de las variables de atraso y tasa de contacto efectivo. |

## Límites

- Los datos son de 2005 y de otro país: el método se traslada, las cifras no.
- El "monto en riesgo" usa la última facturación como aproximación de la deuda; no hay saldo real ni recupero observado.
- No se sabe si llamar cambia el resultado. Para medir el efecto real de la cobranza hace falta un experimento con grupo de control.
- El costo del error (3, 5 o 10 veces) es un supuesto; en una cartera real se estima con datos de recupero.

## Cómo reproducirlo

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python src/descargar.py     # descarga los datos de UCI
python src/analisis.py      # métricas, corte por costo, sesgo y cobranza
python src/figuras.py es    # imagen del resumen
```

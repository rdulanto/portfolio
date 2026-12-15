---
title: Asignación óptima de solicitudes de crédito MYPE
question: ¿Qué asesor debe evaluar cada solicitud de crédito para que el lote cueste menos?
summary: Un modelo de optimización con restricciones reparte 12 solicitudes de crédito MYPE entre 5 asesores de negocio respetando plazos, especialidad, conflictos de interés y controles de riesgo. Cuesta 8.8% menos que el reparto manual, sin horas extra ni postergaciones.
tags: [Optimización, Microfinanzas, Programación con restricciones]
date: 2026-12-15
kpi: "−8.8%"
kpiText: "de costo frente al reparto manual: S/ 984 por lote"
lang: es
slug: asignacion-creditos-mype
ref: asignacion-creditos
image: /img/mype/mype-12.jpg
thumb: /img/mype/thumb.webp
repo: https://github.com/rdulanto/asignacion-creditos-mype
pipeline:
  - { k: Modelo, t: 12 solicitudes, 5 asesores, 2 días, d: "Reglas unarias, binarias y globales; costo en soles con pérdida esperada" }
  - { k: Propagación, t: Consistencia de nodo y AC-3, d: "De 244 M a 2.56 M combinaciones (−98.95%)" }
  - { k: Búsqueda, t: Branch & Bound propio y CP-SAT, d: "FC, MRV y LCV: 78.7% menos nodos; mismo óptimo" }
  - { k: Decisión, t: Escenarios y plan robusto, d: "Asesor enfermo, ráfaga, gerente, El Niño; 0% de SLA incumplido" }
stack: [Python, OR-Tools CP-SAT, pandas, matplotlib]
---

## La pregunta de negocio

En una agencia de microfinanzas, cada solicitud de crédito de una micro o pequeña empresa (MYPE) la evalúa un asesor de negocio. Quién evalúa qué no da igual: los seniors son más rápidos y tienen menos mora, pero cobran más; cada producto tiene un plazo de atención (SLA); hay casos que solo puede ver un senior, conflictos de interés y un tope de horas. Hoy el jefe de agencia reparte a mano y, si falta un asesor, tiene minutos para rehacerlo todo.

**Respuesta corta:** el mejor reparto posible cuesta S/ 10,173 por lote, 8.8% menos que el manual (S/ 11,157), sin horas extra ni postergaciones. Y por S/ 27 más hay un plan que no incumple el SLA aunque los tiempos reales varíen.

> Trabajo final del curso *Constraint Solving and Optimization* de la Maestría en Inteligencia Artificial de la UPC, hecho en equipo con César Carrasco Hermoza y Marco Jurado Breña. Mi parte fue la propagación, la búsqueda, la solución, el análisis de costos y el código. Los datos son simulados, con órdenes de magnitud de una microfinanciera peruana.

## Paso a paso

### 1. Las reglas del negocio

![Reglas del negocio: unarias, binarias y globales](/img/mype/mype-04.webp)

- **Variable de decisión:** qué asesor (A1 a A5) evalúa cada solicitud (S1 a S12) en un horizonte de 2 días.
- **Unarias:** el SLA de cada producto; los créditos agropecuarios y de activo fijo solo con seniors; conflicto de interés (S12 no va con A2).
- **Binarias:** S9 amplía el crédito de S4, así que van con el mismo asesor; los dos casos más grandes no van juntos, para no concentrar riesgo.
- **Globales:** S2, S7 y S11 son del mismo grupo económico y van con asesores distintos (AllDifferent); tope de casos por asesor y nadie ocioso; 16 horas por asesor más 4 extra como máximo.

### 2. Qué se minimiza

![Función objetivo: costo operativo, espera, pérdida esperada, horas extra y postergación](/img/mype/mype-05.webp)

Z = costo operativo + espera del cliente + pérdida esperada por mora + horas extra + postergación.

La pérdida esperada es monto × probabilidad de impago × pérdida dado el impago (45%) × un factor del asesor (0.80 para un senior, 1.25 para la junior). Los términos se pelean: la mora empuja los casos hacia los seniors; el costo y las horas extra, hacia los juniors. La probabilidad de impago entra como dato; en la vida real saldría de un modelo de Machine Learning de riesgo. **El ML predice; la optimización decide.**

### 3. Propagación antes de buscar

![Propagación: de 244 millones a 2.56 millones de combinaciones](/img/mype/mype-08.webp)

Antes de probar asignaciones se tachan los asesores imposibles. La consistencia de nodo aplica las reglas de una sola solicitud (244 M → 6.4 M). AC-3 revisa las de a pares: como S9 debe ir con el asesor de S4, pierde tres valores (6.4 M → 2.56 M). El buscador empieza con el 1% del problema.

### 4. Búsqueda

![Búsqueda: mismo óptimo con menos nodos](/img/mype/mype-09.webp)

- **Branch & Bound propio:** recorre las opciones y corta toda rama que ya no puede mejorar el costo. Con *forward checking* (FC), empezar por la solicitud con menos opciones (MRV) y probar primero el asesor más barato (LCV), baja de 61,772 a 13,145 nodos (−78.7%).
- **CP-SAT** (Google OR-Tools) resuelve el mismo modelo y confirma el óptimo en 308 ramas y unos 6 ms. La diferencia entre ambos métodos es S/ 0.00.

## Resultados

| Pregunta | Respuesta |
| --- | --- |
| ¿Cuánto cuesta el plan óptimo? | S/ 10,173.08 por lote: 23% operativo, 6% espera y 71% mora esperada. Sin horas extra ni postergaciones. |
| ¿Cuánto ahorra frente al reparto manual? | S/ 984 por lote (−8.8%). Si el lote se repite unas 120 veces al año, son unos S/ 118 mil por agencia. |
| ¿Cómo reparte? | Los créditos grandes y riesgosos van a los seniors, que es donde más mora se ahorra. Los Express, a los semi-senior. |
| ¿Cuánto cuestan los controles de riesgo? | Casi nada: mantener las reglas de grupo económico y concentración cuesta S/ 34 por lote. |
| ¿Conviene pagar horas extra? | Solo si la hora extra costara menos de S/ 11. Cuesta cerca de S/ 60, así que mejor guardarlas para imprevistos. |

### Lo que no esperaba

![Reto a la solución: plan robusto](/img/mype/mype-17.webp)

El óptimo en papel tenía un riesgo escondido. Simulando 5,000 lotes con tiempos reales entre −20% y +30% del estándar, incumple el SLA Express en el 32.6% de los casos: un asesor tarda 7 horas en un producto de 8. Moviendo dos casos, el plan robusto cuesta S/ 27 más y no incumple en ninguna simulación. Por eso recomendamos el robusto, no el óptimo.

## Escenarios

![Imprevisto: un asesor se enferma a media mañana](/img/mype/mype-14.webp)

| Escenario | Qué hace el modelo | Costo |
| --- | --- | --- |
| A2 se enferma a media mañana | Con las reglas de hoy no hay solución. Postergar el activo fijo de S/ 80 mil cuesta S/ 12,008; dejar que una semi-senior supervisada vea activo fijo y postergar un Express de S/ 5 mil, S/ 11,139. | Flexibilizar esa regla vale S/ 868.50 |
| Llegan 3 Express más | Los absorbe moviendo un solo caso. | ≈ S/ 630 por caso nuevo |
| El gerente fija un caso con la junior | Cambian 4 asignaciones. | +S/ 286 por lote |
| El Niño: mora agro ×2 y un caso agrícola nuevo | Se absorbe sin postergar. | +S/ 4,120, casi todo mora |

Cada escenario se resuelve en menos de un segundo: sirve para el día a día, no solo para planificar.

## Límites

- Los datos son simulados: costos, mora y tiempos tienen órdenes de magnitud reales, pero no son de una agencia real.
- Cada asesor tiene un tiempo promedio, igual para un Express que para un agropecuario. Lo siguiente sería estimarlo por producto y asesor con ML.
- No ordena las visitas del día ni los traslados entre negocios.
- El plan robusto se probó por simulación, no dentro del modelo; el siguiente paso es optimización robusta o estocástica.
- El ahorro anual supone 120 lotes parecidos al año.

[Ver la presentación completa (PDF)](/docs/asignacion-creditos-mype-presentacion.pdf)

## Cómo reproducirlo

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter nbconvert --to notebook --execute asignacion_creditos_mype.ipynb
```

La última celda vuelve a comprobar todo (11 verificaciones) y se detiene si algo falla.

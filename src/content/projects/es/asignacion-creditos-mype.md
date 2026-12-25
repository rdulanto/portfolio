---
title: Asignación óptima de solicitudes de crédito MYPE
question: ¿Y si un modelo decidiera qué asesor evalúa cada crédito?
summary: Lo probé con 12 solicitudes de crédito para pequeños negocios y 5 asesores. El modelo arma el reparto en segundos, cumple todas las reglas de la agencia y cuesta 8.8% menos que hacerlo a mano.
tags: [Optimización, Microfinanzas]
date: 2026-12-15
kpi: "−8.8%"
kpiText: "de costo frente al reparto a mano: S/ 984 menos por lote"
lang: es
slug: asignacion-creditos-mype
ref: asignacion-creditos
image: /img/mype/mype-12.jpg
thumb: /img/mype/thumb.webp
repo: https://github.com/rdulanto/asignacion-creditos-mype
pipeline:
  - { k: Reglas, t: Lo que no se puede romper, d: "Plazos, casos solo para seniors, conflictos de interés y horas" }
  - { k: Costo, t: Lo que se quiere bajar, d: "Horas pagadas, espera del cliente y riesgo de mora" }
  - { k: Búsqueda, t: El mejor reparto, d: "Descarta el 99% de opciones antes de buscar" }
  - { k: Decisión, t: "¿Qué pasa si algo cambia?", d: "Un asesor falta, llegan más casos o sube el riesgo" }
stack: [Python, OR-Tools, pandas]
---

## El problema

En una agencia de microfinanzas, cada solicitud de crédito la evalúa un asesor. No da igual quién: los asesores con más experiencia cobran más, pero sus clientes caen menos en mora. Además, cada producto tiene un plazo de respuesta, algunos créditos solo los puede ver un senior y nadie puede evaluar a un cliente con el que tiene un conflicto de interés.

Hoy el jefe de agencia arma ese reparto a mano. Y si un asesor falta, tiene minutos para rehacerlo.

![Las reglas de la agencia que el modelo debe respetar](/img/mype/mype-04.webp)

## ¿Cómo lo resolví?

Le di al modelo las reglas y una sola cuenta en soles: lo que se paga al asesor, lo que espera el cliente y la pérdida que se espera por mora según quién evalúe. El modelo busca el reparto que cumple todas las reglas y deja esa cuenta lo más baja posible.

Con 12 solicitudes y 5 asesores hay 244 millones de repartos posibles. Antes de buscar, el modelo descarta los que rompen alguna regla y se queda con el 1%. Luego programé mi propia búsqueda y la comparé con OR-Tools, la librería de optimización de Google: las dos llegan al mismo resultado.

## ¿Qué encontré?

| Pregunta | Respuesta |
| --- | --- |
| ¿Cuánto ahorra? | S/ 984 por lote, 8.8% menos que el reparto a mano. Si el lote se repite 120 veces al año, son unos S/ 118 mil por agencia. |
| ¿Qué pesa más en el costo? | La mora: es el 71%. Por eso el modelo manda los créditos grandes y riesgosos a los seniors. |
| ¿Necesita horas extra? | No. Tampoco deja solicitudes para el día siguiente. |
| ¿Cuánto cuestan los controles de riesgo? | Casi nada: S/ 34 por lote. |

## Lo que no esperaba

El reparto más barato tenía un riesgo escondido. Cuando simulé tiempos reales, que nunca son exactos, incumplía el plazo de los créditos Express en uno de cada tres casos: un asesor tardaba 7 horas en un producto que debía responderse en 8.

Moviendo solo dos solicitudes, por S/ 27 más, el plan no falló ni una vez. Es el que recomendaría llevar a la operación.

![Reto a la solución: el plan con colchón cuesta S/ 27 más y no incumple](/img/mype/mype-17.webp)

## Si algo cambia

- **Un asesor se enferma:** con las reglas de hoy no alcanza la gente. Postergar el crédito de activo fijo de S/ 80 mil cuesta S/ 868 más que dejar que una semi-senior supervisada lo evalúe y postergar solo un Express de S/ 5 mil.
- **El gerente quiere asignar un caso él mismo:** se puede, y el modelo le dice cuánto cuesta: S/ 286 más.
- **El Fenómeno El Niño sube el riesgo agrícola:** el modelo reacomoda sin postergar a nadie.

Cada cambio se resuelve en menos de un segundo.

## Límites

- Los datos son simulados, con cifras parecidas a las de una microfinanciera peruana.
- El riesgo de mora de cada solicitud es un dato de entrada. En una entidad real vendría de un modelo de riesgo.
- No organiza las visitas del día ni los traslados.

Es el trabajo final del curso *Constraint Solving and Optimization* de la Maestría en IA de la UPC, hecho con César Carrasco Hermoza y Marco Jurado Breña. Yo me encargué de la búsqueda, la solución, los costos y el código. [Ver la presentación completa (PDF)](/docs/asignacion-creditos-mype-presentacion.pdf).

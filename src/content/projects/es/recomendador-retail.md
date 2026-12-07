---
title: Sistema de recomendación para una tienda en línea
question: ¿Qué producto nuevo le ofrezco a cada cliente para que vuelva a comprar?
summary: Probé tres formas de recomendar sobre dos años de ventas reales. La factorización de matrices le acertó a 45 de cada 100 clientes con al menos un producto que nunca había comprado. Recomendar lo más vendido llegó a 30.
tags: [Sistemas de recomendación, Machine learning, Estadística]
date: 2026-12-07
kpi: "30% → 45%"
kpiText: "de clientes que compró un producto recomendado: lo más vendido frente al modelo"
lang: es
slug: recomendador-retail
ref: recomendador
repo: https://github.com/rdulanto/recomendador-retail
dashboard: recomendador
thumb: /img/recomendador-thumb.webp
pipeline:
  - { k: Datos, t: Online Retail II (UCI), d: "1.07 millones de líneas de factura, 2009-2011" }
  - { k: Calidad, t: Limpieza y estadística, d: "Reglas documentadas, IQR y ANOVA" }
  - { k: Modelo, t: Popularidad, ítem-ítem y ALS, d: "78 combinaciones de hiperparámetros" }
  - { k: Producto, t: Dashboard estático, d: "Recomendaciones por cliente en esta página" }
stack: [Python, pandas, SciPy, statsmodels, implicit, NumPy, pytest, Astro]
---

## La pregunta de negocio

Una tienda que ya tiene clientes gana más vendiéndoles un producto adicional que buscando clientes nuevos. El problema es elegir qué ofrecer: si recomiendas lo que todos compran, el cliente ya lo conoce. Quería saber cuánto mejora un modelo que aprende de las compras de cada cliente frente a esa regla simple.

## Paso a paso

### 1. Ingesta

Usé Online Retail II, del repositorio de la Universidad de California en Irvine (licencia CC BY 4.0). Son las facturas reales de una tienda en línea del Reino Unido que vende artículos de regalo, muchas veces a mayoristas, entre diciembre de 2009 y diciembre de 2011. `src/ingest.py` lo descarga de la fuente oficial y revisa que lleguen las 1,067,371 filas.

### 2. Limpieza

Cada regla queda registrada con cuántas filas quita, para poder defenderla:

- 243,007 líneas no tienen código de cliente. Sin cliente no hay a quién recomendarle, así que salen.
- 18,744 son facturas anuladas (empiezan con C).
- 2,917 no son productos: envíos, comisiones bancarias y ajustes contables.
- 26,055 son duplicados exactos.

Quedan 776,577 líneas, 5,852 clientes y 4,619 productos.

### 3. Análisis exploratorio

Noviembre es el pico de ventas en los dos años, como era de esperar en una tienda de regalos. El 84% de las ventas son del Reino Unido.

### 4. Estadística: atípicos y ANOVA

Con la regla de 1.5 × IQR, todo pedido sobre £947 es atípico. Son el 7.8% de los pedidos, pero el 39.5% de las ventas. No los borré: son compras mayoristas reales, y borrarlas habría escondido a los mejores clientes.

Después quise saber si el ticket cambia según el país. El ANOVA sobre el logaritmo del valor del pedido da p < 0.001, pero el país solo explica el 2% de la variación. Con 36 mil pedidos, cualquier diferencia pequeña sale significativa. La pregunta útil es cuánto pesa la diferencia, y aquí pesa poco.

### 5. Modelos

- **Popularidad reciente:** lo que más clientes compraron en los últimos 90 días. Es la base a superar.
- **Filtrado colaborativo ítem-ítem:** "quienes compraron esto también compraron aquello".
- **Factorización de matrices (ALS):** aprende gustos ocultos de cada cliente a partir de todo el historial.

### 6. Validación y ajuste de hiperparámetros

Entrené solo con compras hasta agosto de 2011 y evalué con septiembre a diciembre, que ningún modelo vio. Conté solo los aciertos en productos que el cliente compraba por primera vez, porque recomendarle lo que ya compra no aporta nada.

Los hiperparámetros los elegí con otra ventana, de junio a agosto, para no ajustarlos mirando la prueba: 6 valores de vecinos para el ítem-ítem y 72 combinaciones de factores, regularización, alpha e iteraciones para ALS.

## Resultados

| Modelo | Hit@10 | NDCG@10 |
| --- | --- | --- |
| Popularidad reciente | 30.5% | 0.053 |
| Filtrado colaborativo ítem-ítem | 41.0% | 0.084 |
| Factorización de matrices (ALS) | 44.7% | 0.089 |

ALS le acertó a 45 de cada 100 clientes con al menos un producto nuevo entre los 10 recomendados. Recomendar lo más vendido llegó a 30. El ítem-ítem quedó muy cerca y, en la validación, incluso salió primero. Por eso no lo descartaría: es más simple de explicar y recomienda una parte más grande del catálogo (36% contra 20%).

## Qué haría distinto con datos de una empresa

- Medir el impacto con una prueba A/B real, no solo con datos históricos.
- Quitar productos sin stock y agregar margen, para recomendar lo que conviene vender y no solo lo que es probable.
- Resolver aparte a los clientes nuevos, que no tienen historial. Para ellos, la popularidad sigue siendo la mejor opción.

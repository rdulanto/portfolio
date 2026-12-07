---
title: "Lo que aprendí construyendo un sistema de recomendación"
summary: "Armé un recomendador con dos años de ventas reales de una tienda en línea. El modelo le ganó a recomendar lo más vendido, pero las lecciones que me llevo están en la limpieza, en un p-valor engañoso y en cómo se mide el acierto."
date: 2026-12-07
lang: es
slug: lo-que-aprendi-construyendo-un-recomendador
ref: recomendador-aprendizajes
tags: [Sistemas de recomendación, Machine learning, Estadística]
category: investigacion
---

Hace poco terminé un [sistema de recomendación](/proyectos/recomendador-retail/) con datos públicos: dos años de facturas de una tienda en línea del Reino Unido que vende artículos de regalo. La pregunta era simple. ¿Qué producto nuevo le ofrezco a cada cliente para que vuelva a comprar?

El resultado principal se cuenta rápido. Un modelo de factorización de matrices le acertó a 45 de cada 100 clientes con al menos un producto que nunca había comprado. Recomendar lo más vendido de los últimos tres meses llegó a 30. Pero lo que más me enseñó el proyecto pasó antes y después del modelo.

## Casi una cuarta parte de los datos no servía

El archivo trae 1.07 millones de líneas de factura. 243 mil no tienen código de cliente. Para un recomendador esas filas no sirven, porque no hay a quién recomendarle. A eso se suman facturas anuladas, cobros de envío, comisiones bancarias y 26 mil duplicados exactos.

En los proyectos de ML que me tocó llevar a producción, la limpieza siempre fue la parte más larga y la menos vista. Aquí dejé cada regla registrada con cuántas filas quita. No por prolijidad: si alguien pregunta por qué el modelo ignora a una cuarta parte de las ventas, la respuesta tiene que estar a mano.

## Un atípico no es un error

Con la regla clásica de 1.5 veces el rango intercuartílico, todo pedido sobre £947 queda marcado como atípico. Son el 7.8% de los pedidos. Lo tentador era borrarlos y seguir.

Antes de hacerlo, miré cuánto venden: el 39.5% del total. Son mayoristas que compran cientos de unidades por pedido. Borrarlos habría limpiado el gráfico y también sacado del análisis a los mejores clientes. El IQR sirve para encontrar lo raro. Qué hacer con eso es una decisión de negocio, no de estadística.

## Un p-valor bajísimo, para casi nada

Quise saber si el valor del pedido cambia según el país. Hice un ANOVA sobre el logaritmo del ticket y salió un p-valor de 10⁻¹⁶⁰. Revisé con Welch y con Kruskal-Wallis, por si fallaban los supuestos, y dieron lo mismo.

Pero el país explica solo el 2% de la variación del ticket. Con 36 mil pedidos, cualquier diferencia mínima sale significativa. Es una lección clásica y aquí la vi con números: el p-valor te dice si hay diferencia, no si importa. Para eso está el tamaño del efecto.

## Cómo mides cambia qué modelo gana

Probé tres enfoques: popularidad, filtrado colaborativo ítem-ítem ("quienes compraron esto también compraron aquello") y factorización de matrices con ALS. Dos decisiones de evaluación pesaron más que el algoritmo:

- **Corte en el tiempo.** Entrené con compras hasta agosto de 2011 y evalué con septiembre a diciembre. Mezclar fechas al azar le habría dado al modelo información del futuro.
- **Solo productos nuevos.** Si cuentas como acierto recomendar lo que el cliente ya compra siempre, cualquier modelo se ve brillante. Pero eso no genera una venta adicional.

Los hiperparámetros los ajusté con otra ventana, de junio a agosto. En esa validación ganó el ítem-ítem, y en la prueba final ganó ALS por poco. Me quedo con los dos: ALS acierta un poco más, y el ítem-ítem se explica en una frase y recomienda una parte más grande del catálogo.

## Lo que haría en una empresa

Un resultado sobre datos históricos es una hipótesis, no una venta. El siguiente paso sería una prueba A/B, quitar productos sin stock y ponderar por margen, para recomendar lo que conviene vender y no solo lo que es probable. Los clientes nuevos, sin historial, van aparte: para ellos la popularidad sigue siendo la mejor opción.

El código y los datos están en el [repositorio](https://github.com/rdulanto/recomendador-retail), y el dashboard con las recomendaciones por cliente está en la [página del proyecto](/proyectos/recomendador-retail/). Si estás pensando en algo parecido para tu negocio, [conversemos 20 minutos](https://calendar.app.google/LpuvurdHaRBMeS2X9).

// Cómo trabaja Ricardo, en palabras del negocio (Inicio). `refs` son los proyectos que se enlazan: así no se repiten en "Más casos".
export const methodRefs = ['riesgo-credito', 'asignacion-creditos'];
export const method = {
  es: {
    k: '¿Cómo trabajo?', t: 'Comienzo por la necesidad y sigo hasta que la solución se usa',
    steps: [
      { t: 'Entiendo la necesidad', d: 'Converso con el área y juntos definimos los requerimientos. Así sabemos qué decisión queremos mejorar.' },
      { t: 'Diseño la solución', d: 'Divido la problemática en partes, reviso qué datos hacen falta y defino la arquitectura.' },
      { t: 'La construyo', d: 'Ordeno los datos y aplico gobierno de datos: reglas de calidad y responsables claros. Luego pruebo varias alternativas.' },
      { t: 'La mido y la ajusto', d: 'Comparo cada alternativa con lo que el negocio hace hoy. La ajusto y me quedo con la que mejor responde.' },
      { t: 'La traduzco al negocio', d: 'La llevo a un dashboard que cualquiera del área pueda leer: qué pasa, cuánto impacta y qué conviene hacer.' },
      { t: 'Acompaño a quienes la usan', d: 'Capacito a las personas que la van a usar y hago seguimiento. Con lo que aprendemos en el camino, la seguimos mejorando.' },
    ],
    twoT: 'Con esa solución respondo dos preguntas',
    two: [
      { k: 'Predecir', t: '¿Qué podría pasar?', d: 'Por ejemplo, qué clientes podrían dejar de pagar. Con datos públicos, llamar al 10% que indica el modelo cubre el 61% del monto en riesgo. Con la regla habitual se cubre el 45%.', cta: 'Ver el caso de cobranza' },
      { k: 'Decidir', t: '¿Qué conviene hacer?', d: 'A veces hay muchas alternativas y varias reglas que cumplir. En un trabajo de la maestría, con datos simulados de una agencia, el modelo encontró un reparto de créditos que cumple todas y cuesta 8.8% menos que hacerlo a mano.', cta: 'Ver el caso de créditos' },
    ],
  },
  en: {
    k: 'How I work', t: 'I start with the need and stay until the solution is used',
    steps: [
      { t: 'I understand the need', d: 'I talk with the team and together we define the requirements. That way we know which decision we want to improve.' },
      { t: 'I design the solution', d: 'I divide the problem into parts, check which data we need and define the architecture.' },
      { t: 'I build it', d: 'I put the data in order and apply data governance: quality rules and clear owners. Then I try several options.' },
      { t: 'I measure and adjust it', d: 'I compare each option with what the business does today. I adjust it and keep the one that works best.' },
      { t: 'I translate it for the business', d: 'I take it to a dashboard that anyone in the area can read: what is happening, how much it matters and what to do.' },
      { t: 'I stay close to the people who use it', d: 'I train the people who will use it and I follow up. With what we learn along the way, we keep improving it.' },
    ],
    twoT: 'With that solution I answer two questions',
    two: [
      { k: 'Predict', t: 'What could happen?', d: 'For example, which customers could stop paying. With public data, calling the 10% the model points to covers 61% of the money at risk. The usual rule covers 45%.', cta: 'See the collections case' },
      { k: 'Decide', t: 'What should we do?', d: 'Sometimes there are many options and several rules to follow. In a project for my master’s degree, with simulated data from a branch, the model found a loan assignment that follows them all and costs 8.8% less than doing it by hand.', cta: 'See the loans case' },
    ],
  },
};

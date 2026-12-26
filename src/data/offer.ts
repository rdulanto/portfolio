// Oferta del sitio: consultorías, cursos y roles, en español e inglés.
// Mismo orden y mismo `id` en ambos idiomas: así se enlazan las versiones ES y EN.
import type { Lang } from '../i18n';

export interface Service {
  id: string; slug: string; n: string; cat: string; title: string; purpose: string;
  forWhom: string[]; deliverables: { t: string; d: string }[]; steps: { t: string; d: string }[];
  duration: string; format: string; related?: string; faq: { q: string; a: string }[];
}
export interface Course {
  id: string; title: string; who: string; outcome: string; modules: string[];
  hours: string; format: string; sample?: string;
}
export interface Role { id: string; title: string; what: string; proof: string[] }

const NB = 'https://github.com/rdulanto/material-docente-ia/blob/main/notebooks/';

export const services: Record<Lang, Service[]> = {
  es: [
    {
      id: 'gov', slug: 'diagnostico-datos-gobierno', n: '01', cat: 'Diagnóstico',
      title: 'Diagnóstico de datos y gobierno',
      purpose: 'Antes de invertir en IA conviene saber qué datos tienes y quién responde por ellos. Con ese análisis decidimos qué arreglar primero.',
      forWhom: [
        'Tienes varias ideas de IA o analítica y no sabes si tus datos las soportan.',
        'Los reportes no cuadran entre áreas y nadie es dueño del dato.',
        'Un regulador, auditor o directorio te pide orden en datos personales o calidad.',
      ],
      deliverables: [
        { t: 'Mapa de madurez', d: 'Tu nivel en gobierno, calidad, arquitectura y seguridad de datos, con evidencia por dimensión.' },
        { t: 'Registro de riesgos y calidad', d: 'Los problemas de datos que más cuestan, con su impacto, dueño propuesto y esfuerzo para resolverlos.' },
        { t: 'Hoja de ruta de 90 días', d: 'Las acciones en orden, con un responsable y la forma de medir el avance. La implementación la vemos aparte.' },
      ],
      steps: [
        { t: 'Entender', d: 'Converso con negocio y con TI, y reviso las fuentes, los reportes y las políticas que ya tienen.' },
        { t: 'Medir', d: 'Pruebo la calidad con tus datos reales y veo en qué nivel está cada parte.' },
        { t: 'Priorizar', d: 'Nos sentamos con los responsables y acordamos qué va primero y quién se encarga.' },
      ],
      duration: '2 a 3 semanas', format: 'Remoto o en Lima', related: 'morosidad',
      faq: [
        { q: '¿Necesito tener una estrategia de datos escrita?', a: 'No. El diagnóstico justamente te ayuda a escribirla.' },
        { q: '¿Incluye implementar las mejoras?', a: 'No. Te entrego el plan y, si lo necesitas, la implementación la vemos aparte.' },
        { q: '¿Cubre la Ley de Protección de Datos Personales?', a: 'Sí. Reviso cómo se tratan los datos personales, porque es una de las dimensiones de riesgo.' },
      ],
    },
    {
      id: 'ml', slug: 'machine-learning-mlops-azure', n: '02', cat: 'Construir',
      title: 'Machine Learning y MLOps en Azure',
      purpose: 'Construyo el modelo y lo pongo a funcionar contigo. También dejo alertas, porque los datos cambian y con el tiempo el modelo se desajusta.',
      forWhom: [
        'Tienes un caso claro (riesgo, cobranza, abandono, demanda) y datos históricos.',
        'Hay modelos en notebooks que nadie llegó a usar.',
        'Los modelos en uso fallan sin aviso cuando cambian los datos.',
      ],
      deliverables: [
        { t: 'Arquitectura y modelo', d: 'Diseño en Azure (Data Factory, Databricks o Azure ML) y un modelo validado con métricas de negocio.' },
        { t: 'Pipeline con validación de datos', d: 'Entrenamiento y scoring automatizados, con pruebas de calidad antes de cada ejecución.' },
        { t: 'Monitoreo y traspaso', d: 'Alertas de deriva y desempeño, documentación y capacitación del equipo que lo operará.' },
      ],
      steps: [
        { t: 'Acotar', d: 'Definimos qué decisión queremos mejorar, cómo sabremos si funcionó y qué datos hay.' },
        { t: 'Construir', d: 'Preparo los datos, entreno el modelo, lo pruebo con datos que no vio y reviso si tiene sesgos.' },
        { t: 'Operar', d: 'Lo pongo en marcha, lo monitoreo y se lo entrego a tu equipo. Los acompaño un tiempo mientras se acostumbran.' },
      ],
      duration: '6 a 10 semanas por caso', format: 'Remoto con sesiones en Lima', related: 'riesgo-credito',
      faq: [
        { q: '¿Trabajas solo con Azure?', a: 'Es donde tengo más experiencia, pero el enfoque aplica a otras nubes.' },
        { q: '¿Quién mantiene el modelo después?', a: 'Tu equipo. Por eso el traspaso y la documentación son parte del servicio.' },
        { q: '¿Qué pasa si los datos no alcanzan?', a: 'Te lo digo en las dos primeras semanas, junto con los datos que convendría conseguir.' },
      ],
    },
    {
      id: 'genai', slug: 'adopcion-ia-generativa', n: '03', cat: 'Adopción',
      title: 'Adopción de IA generativa',
      purpose: 'Comenzamos con una necesidad, la probamos en pequeño y medimos. Si funciona, definimos las reglas para que la use más gente.',
      forWhom: [
        'El equipo ya usa ChatGPT o Copilot por su cuenta, sin reglas ni medición.',
        'Quieres un asistente sobre tus documentos, normas o procesos internos.',
        'Necesitas demostrar valor antes de comprar licencias o plataformas.',
      ],
      deliverables: [
        { t: 'Matriz de casos de uso', d: 'Casos priorizados por valor, riesgo y datos disponibles, con el costo estimado de cada uno.' },
        { t: 'Piloto evaluado', d: 'Un asistente o flujo con LLM probado contra un conjunto de preguntas reales y métricas de acierto.' },
        { t: 'Política de uso responsable', d: 'Los datos que se pueden usar, lo que siempre revisa una persona y la forma de cumplir la Ley 31814 y su reglamento.' },
      ],
      steps: [
        { t: 'Descubrir', d: 'Me reúno con las áreas para ver qué tareas se repiten y qué documentos usan.' },
        { t: 'Pilotear', d: 'Armo un piloto pequeño y lo evaluamos desde el primer día.' },
        { t: 'Escalar', d: 'Vemos los resultados y lo que costó de verdad. Con eso decides si conviene llevarlo a más áreas.' },
      ],
      duration: '4 a 6 semanas', format: 'Remoto o en Lima', related: 'rag-ley-datos',
      faq: [
        { q: '¿Mis datos salen de la empresa?', a: 'Eso lo definimos al inicio. Hay opciones con modelos en tu propia nube o con datos anonimizados.' },
        { q: '¿Qué modelo de IA usas?', a: 'El que mejor resuelva el caso a un costo razonable. En el piloto comparo más de uno.' },
        { q: '¿Cómo se mide el resultado?', a: 'Con un conjunto de preguntas o tareas reales y su tasa de acierto, antes y después.' },
      ],
    },
    {
      id: 'lead', slug: 'liderazgo-datos-ia', n: '04', cat: 'Liderazgo',
      title: 'Liderazgo de datos e IA a tiempo parcial',
      purpose: 'Trabajo con tu equipo de datos de uno a tres días por semana, mientras creces o contratas.',
      forWhom: [
        'Tu equipo de datos crece y no tiene un líder con experiencia.',
        'Necesitas ordenar un portafolio de proyectos de IA y decidir cuáles seguir.',
        'Buscas cubrir una posición de liderazgo mientras contratas.',
      ],
      deliverables: [
        { t: 'Plan trimestral', d: 'Objetivos, proyectos priorizados y métricas de avance acordadas con la gerencia.' },
        { t: 'Gobierno del portafolio de IA', d: 'Criterios para aprobar, medir y cerrar iniciativas, con revisión mensual.' },
        { t: 'Desarrollo del equipo', d: 'Acompañamiento técnico, revisiones de diseño y plan de capacitación.' },
      ],
      steps: [
        { t: 'Diagnóstico corto', d: 'Me tomo dos semanas para conocer al equipo, los proyectos y lo que esperas.' },
        { t: 'Plan', d: 'Preparo un plan para el trimestre y lo aprobamos con la gerencia.' },
        { t: 'Ejecución', d: 'Trabajo con ustedes los días acordados y cada mes te muestro cómo vamos.' },
      ],
      duration: 'De 1 a 3 días por semana, desde 3 meses', format: 'Híbrido en Lima o remoto',
      faq: [
        { q: '¿Es lo mismo que un consultor?', a: 'No. Respondo por el equipo y por los resultados, como alguien de la casa que trabaja a tiempo parcial.' },
        { q: '¿Puede convertirse en un puesto a tiempo completo?', a: 'Sí, lo podemos conversar si a los dos nos parece conveniente.' },
        { q: '¿Qué pasa al terminar?', a: 'Te dejo un plan y, si lo necesitas, te apoyo a seleccionar a quien asuma el rol.' },
      ],
    },
  ],
  en: [
    {
      id: 'gov', slug: 'data-governance-assessment', n: '01', cat: 'Assess',
      title: 'Data & governance assessment',
      purpose: 'Before investing in AI, it helps to know what data you have and who answers for it. That analysis decides what to fix first.',
      forWhom: [
        'You have several AI or analytics ideas and don’t know whether your data can support them.',
        'Reports don’t match across teams and nobody owns the data.',
        'A regulator, auditor or board is asking for order in personal data or data quality.',
      ],
      deliverables: [
        { t: 'Maturity map', d: 'Where you stand on data governance, quality, architecture and security, with evidence per dimension.' },
        { t: 'Risk and quality register', d: 'The costliest data problems, with impact, proposed owner and effort to fix.' },
        { t: '90-day roadmap', d: 'What to do first, who does it and how to measure progress. Implementation is scoped separately.' },
      ],
      steps: [
        { t: 'Understand', d: 'I talk with business and IT, and I review the sources, reports and policies you already have.' },
        { t: 'Measure', d: 'I test quality on your real data and see what level each part is at.' },
        { t: 'Prioritize', d: 'We sit down with the people in charge and agree on what goes first and who takes it.' },
      ],
      duration: '2 to 3 weeks', format: 'Remote or in Lima', related: 'morosidad',
      faq: [
        { q: 'Do I need a written data strategy?', a: 'No. The assessment helps you write it.' },
        { q: 'Does it include implementing the fixes?', a: 'No. I give you the plan and, if you need it, we look at the implementation separately.' },
        { q: 'Does it cover Peru’s Personal Data Protection Law?', a: 'Yes. I review how personal data is handled, because it is one of the risk dimensions.' },
      ],
    },
    {
      id: 'ml', slug: 'machine-learning-mlops-azure', n: '02', cat: 'Build',
      title: 'Machine Learning & MLOps on Azure',
      purpose: 'I build the model and put it to work with you. I also set up alerts, because data changes and over time the model drifts.',
      forWhom: [
        'You have a clear case (risk, collections, churn, demand) and historical data.',
        'There are models in notebooks that nobody ever used.',
        'Models in use fail silently when the data changes.',
      ],
      deliverables: [
        { t: 'Architecture and model', d: 'An Azure design (Data Factory, Databricks or Azure ML) and a model validated on business metrics.' },
        { t: 'Pipeline with data validation', d: 'Automated training and scoring, with quality tests before every run.' },
        { t: 'Monitoring and handover', d: 'Drift and performance alerts, documentation and training for the team that will run it.' },
      ],
      steps: [
        { t: 'Scope', d: 'We define which decision we want to improve, how we will know it worked and what data there is.' },
        { t: 'Build', d: 'I prepare the data, train the model, test it on data it has not seen and check it for bias.' },
        { t: 'Operate', d: 'I put it to work, monitor it and hand it over to your team. I stay with them for a while as they get used to it.' },
      ],
      duration: '6 to 10 weeks per use case', format: 'Remote with sessions in Lima', related: 'riesgo-credito',
      faq: [
        { q: 'Do you only work with Azure?', a: 'It is where I have the most experience, but the approach applies to other clouds.' },
        { q: 'Who maintains the model afterwards?', a: 'Your team. That is why handover and documentation are part of the service.' },
        { q: 'What if the data is not enough?', a: 'I tell you within the first two weeks, along with the data worth getting.' },
      ],
    },
    {
      id: 'genai', slug: 'generative-ai-adoption', n: '03', cat: 'Adopt',
      title: 'Generative AI adoption',
      purpose: 'We start with one need, test it small and measure. If it works, we define the rules so more people can use it.',
      forWhom: [
        'Your team already uses ChatGPT or Copilot on its own, with no rules or measurement.',
        'You want an assistant over your documents, regulations or internal processes.',
        'You need to prove value before buying licenses or platforms.',
      ],
      deliverables: [
        { t: 'Use-case matrix', d: 'Use cases ranked by value, risk and available data, with the estimated cost of each.' },
        { t: 'Evaluated pilot', d: 'An LLM assistant or workflow tested against a set of real questions and accuracy metrics.' },
        { t: 'Responsible-use policy', d: 'Which data can be used, what a person reviews and how to comply with Peru’s AI law (Law 31814).' },
      ],
      steps: [
        { t: 'Discover', d: 'I meet with each area to see which tasks repeat and which documents they use.' },
        { t: 'Pilot', d: 'I build a small pilot and we evaluate it from day one.' },
        { t: 'Scale', d: 'We look at the results and what it really cost. With that you decide whether to take it to more areas.' },
      ],
      duration: '4 to 6 weeks', format: 'Remote or in Lima', related: 'rag-ley-datos',
      faq: [
        { q: 'Does my data leave the company?', a: 'We decide that at the start. There are options with models in your own cloud or with anonymized data.' },
        { q: 'Which AI model do you use?', a: 'Whichever solves the case best at a reasonable cost. In the pilot I compare more than one.' },
        { q: 'How is the result measured?', a: 'With a set of real questions or tasks and their accuracy rate, before and after.' },
      ],
    },
    {
      id: 'lead', slug: 'fractional-data-ai-leadership', n: '04', cat: 'Lead',
      title: 'Fractional Data & AI leadership',
      purpose: 'I work with your data team one to three days a week, while you grow or hire.',
      forWhom: [
        'Your data team is growing and lacks an experienced leader.',
        'You need to sort out a portfolio of AI projects and decide which to keep.',
        'You need to cover a leadership role while you hire.',
      ],
      deliverables: [
        { t: 'Quarterly plan', d: 'Goals, prioritized projects and progress metrics agreed with management.' },
        { t: 'AI portfolio governance', d: 'Criteria to approve, measure and close initiatives, with a monthly review.' },
        { t: 'Team development', d: 'Technical coaching, design reviews and a training plan.' },
      ],
      steps: [
        { t: 'Short assessment', d: 'I take two weeks to get to know the team, the projects and what you expect.' },
        { t: 'Plan', d: 'I prepare a plan for the quarter and we approve it with management.' },
        { t: 'Execution', d: 'I work with you on the agreed days, and every month I show you how we are doing.' },
      ],
      duration: '1 to 3 days a week, from 3 months', format: 'Hybrid in Lima or remote',
      faq: [
        { q: 'Is this the same as a consultant?', a: 'No. I answer for the team and the results, like someone from the company who works part time.' },
        { q: 'Can it become a full-time role?', a: 'Yes, we can talk about it if it makes sense for both of us.' },
        { q: 'What happens at the end?', a: 'I leave you a plan and, if you need it, I help you choose the person who takes over.' },
      ],
    },
  ],
};

export const courses: Record<Lang, Course[]> = {
  es: [
    { id: 'py', title: 'Python para análisis de datos', who: 'Analistas y profesionales que hoy trabajan en Excel.', outcome: 'Limpiar, analizar y visualizar datos reales con pandas, y automatizar reportes repetitivos.', modules: ['Python y notebooks sin miedo', 'pandas: limpiar y combinar datos', 'Visualización para decidir', 'Automatizar un reporte de punta a punta'], hours: '16 h', format: 'In company · en vivo online' },
    { id: 'ml', title: 'Machine Learning aplicado al negocio', who: 'Analistas con base de Python y líderes que deciden proyectos de ML.', outcome: 'Plantear un problema como modelo, entrenarlo, validarlo y explicar su valor en soles.', modules: ['De la pregunta de negocio al modelo', 'Clasificación: abandono y riesgo', 'Clustering: segmentar sin etiquetas', 'Validar, explicar y evitar la fuga de información'], hours: '20 h', format: 'In company · en vivo online', sample: NB + '01_churn_telco.ipynb' },
    { id: 'genai', title: 'IA generativa para equipos', who: 'Equipos de cualquier área que ya usan o van a usar asistentes de IA.', outcome: 'Usar asistentes con criterio: buenas instrucciones, verificación de resultados y datos que no deben compartirse.', modules: ['¿Qué hace bien y qué hace mal un LLM?', 'Instrucciones que funcionan', 'Verificar antes de confiar', 'Reglas de uso responsable y la Ley 31814'], hours: '8 h', format: 'In company · taller presencial u online' },
    { id: 'gov', title: 'Gobierno y calidad de datos', who: 'Dueños de datos, analistas, auditoría y TI.', outcome: 'Definir roles, políticas e indicadores de calidad, y armar un primer plan de gobierno.', modules: ['Roles: dueños, custodios y usuarios', 'Calidad: reglas, pruebas e indicadores', 'Datos personales y cumplimiento', 'Gobierno de datos para IA'], hours: '12 h', format: 'In company · en vivo online', sample: NB + '02_calidad_datos_secado.ipynb' },
    { id: 'mlops', title: 'MLOps en Azure', who: 'Ingenieros y científicos de datos que quieren que sus modelos se usen.', outcome: 'Construir un pipeline de entrenamiento y scoring con validación de datos y monitoreo.', modules: ['Arquitectura de datos en Azure', 'Pipelines con Data Factory y Databricks', 'Validación automática de datos', 'Despliegue y monitoreo de modelos'], hours: '16 h', format: 'In company · en vivo online' },
    { id: 'ti', title: 'Tecnologías de la información para la gestión', who: 'Gerentes y profesionales no técnicos.', outcome: 'Entender cómo la tecnología, los datos y la IA crean valor, y cómo evaluar proyectos de TI.', modules: ['Estrategia y TI', 'Datos y analítica para decidir', 'IA en la empresa: casos y riesgos', 'Evaluar y priorizar proyectos'], hours: '12 h', format: 'In company · formato universitario o ejecutivo' },
  ],
  en: [
    { id: 'py', title: 'Python for data analysis', who: 'Analysts and professionals who work in Excel today.', outcome: 'Clean, analyze and visualize real data with pandas, and automate repetitive reports.', modules: ['Python and notebooks without fear', 'pandas: cleaning and joining data', 'Visualization for decisions', 'Automating a report end to end'], hours: '16 h', format: 'In company · live online' },
    { id: 'ml', title: 'Machine Learning for business', who: 'Analysts with basic Python and leaders who decide on ML projects.', outcome: 'Frame a problem as a model, train it, validate it and explain its value in money.', modules: ['From business question to model', 'Classification: churn and risk', 'Clustering: segmenting without labels', 'Validating, explaining and avoiding leakage'], hours: '20 h', format: 'In company · live online', sample: NB + '01_churn_telco.ipynb' },
    { id: 'genai', title: 'Generative AI for teams', who: 'Teams in any area that use or will use AI assistants.', outcome: 'Use assistants with judgment: good instructions, checking results and data that must not be shared.', modules: ['What an LLM does well and badly', 'Instructions that work', 'Verify before you trust', 'Responsible-use rules and Peru’s AI law'], hours: '8 h', format: 'In company · in-person or online workshop' },
    { id: 'gov', title: 'Data governance and quality', who: 'Data owners, analysts, audit and IT.', outcome: 'Define roles, policies and quality metrics, and draft a first governance plan.', modules: ['Roles: owners, stewards and users', 'Quality: rules, tests and metrics', 'Personal data and compliance', 'Data governance for AI'], hours: '12 h', format: 'In company · live online', sample: NB + '02_calidad_datos_secado.ipynb' },
    { id: 'mlops', title: 'MLOps on Azure', who: 'Data engineers and scientists who want their models to be used.', outcome: 'Build a training and scoring pipeline with data validation and monitoring.', modules: ['Data architecture on Azure', 'Pipelines with Data Factory and Databricks', 'Automated data validation', 'Model deployment and monitoring'], hours: '16 h', format: 'In company · live online' },
    { id: 'ti', title: 'Information technology for management', who: 'Managers and non-technical professionals.', outcome: 'Understand how technology, data and AI create value, and how to assess IT projects.', modules: ['Strategy and IT', 'Data and analytics for decisions', 'AI in the enterprise: cases and risks', 'Assessing and prioritizing projects'], hours: '12 h', format: 'In company · university or executive format' },
  ],
};

export const roles: Record<Lang, Role[]> = {
  es: [
    { id: 'head', title: 'Head o Gerente de Datos e IA', what: 'Estrategia de datos e IA, portafolio de proyectos y un equipo que entrega soluciones que se usan.', proof: ['10 modelos de ML puestos en uso con MLOps en Azure', 'Equipos de 5 a 10 especialistas y proveedores', 'Más de 14 años en banca y microfinanzas'] },
    { id: 'eng', title: 'Gerente de Ingeniería de Datos', what: 'Plataforma de datos, ingesta, calidad y arquitectura en la nube.', proof: ['Ingesta diaria de +30 GB y +100 tablas, de 10 horas a 45 minutos', 'Azure Data Factory, Databricks y Synapse'] },
    { id: 'gov', title: 'Líder de Gobierno de Datos', what: 'Políticas, roles, calidad y cumplimiento de datos personales e IA.', proof: ['Validación automática de datos en MLOps', 'Asistente de IA sobre la Ley 29733 (proyecto público)'] },
    { id: 'frac', title: 'Data & AI Lead a tiempo parcial', what: 'Liderazgo senior de uno a tres días por semana, mientras la empresa crece o contrata.', proof: ['Experiencia como subgerente de ingeniería de datos', 'Diagnóstico y primer avance en ciclos de 2 a 3 semanas', '+10 procesos de información automatizados'] },
  ],
  en: [
    { id: 'head', title: 'Head of Data & AI', what: 'Data and AI strategy, a project portfolio and a team that delivers solutions people use.', proof: ['10 ML models put to use with MLOps on Azure', 'Teams of 5 to 10 specialists and vendors', '14+ years in banking and microfinance'] },
    { id: 'eng', title: 'Data Engineering Manager', what: 'Data platform, ingestion, quality and cloud architecture.', proof: ['Daily ingestion of 30+ GB and 100+ tables, cut from 10 hours to 45 minutes', 'Azure Data Factory, Databricks and Synapse'] },
    { id: 'gov', title: 'Data Governance Lead', what: 'Policies, roles, quality and compliance for personal data and AI.', proof: ['Automated data validation in MLOps', 'AI assistant on Peru’s data protection law (public project)'] },
    { id: 'frac', title: 'Fractional Data & AI Lead', what: 'Senior leadership one to three days a week, while the company grows or hires.', proof: ['Former deputy manager of data engineering', 'Assessment and first deliverable in 2-to-3-week cycles', '10+ information processes automated'] },
  ],
};

export const paths = {
  consulting: (l: Lang) => (l === 'es' ? '/consultoria/' : '/en/consulting/'),
  service: (l: Lang, slug: string) => (l === 'es' ? `/consultoria/${slug}/` : `/en/consulting/${slug}/`),
  courses: (l: Lang) => (l === 'es' ? '/cursos/' : '/en/courses/'),
  projects: (l: Lang) => (l === 'es' ? '/proyectos/' : '/en/projects/'),
  project: (l: Lang, slug: string) => (l === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`),
  roles: (l: Lang) => (l === 'es' ? '/roles/' : '/en/roles/'),
  about: (l: Lang) => (l === 'es' ? '/sobre-mi/' : '/en/about/'),
  home: (l: Lang) => (l === 'es' ? '/' : '/en/'),
};

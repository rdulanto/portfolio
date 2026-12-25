// Contenido para reclutadores en la página Roles: ficha, competencias, simulador de encaje y plan de 90 días.
// Solo datos ya publicados en el sitio o confirmados por Rick. Nada de empleadores con nombre.
import type { Lang } from '../i18n';

export type Fit = 'full' | 'partial' | 'no';
export interface Req { id: string; t: string; fit: Fit; proof: string }
export interface ReqGroup { k: string; items: Req[] }

const proj = (l: Lang, slug: string) => (l === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`);

export const recruiters = {
  es: {
    card: {
      k: 'Ficha en 30 segundos', t: 'Lo esencial para tu filtro',
      rows: [
        { k: 'Disponibilidad', v: 'Inmediata' },
        { k: 'Modalidad', v: 'Remoto como contractor a tiempo completo (LatAm, EE. UU., Europa) · Lima, presencial o híbrido' },
        { k: 'Horario', v: 'Flexible: puedo cubrir horario de EE. UU. o Europa' },
        { k: 'Idiomas', v: 'Español nativo · inglés conversacional' },
        { k: 'Experiencia', v: '14+ años en banca y microfinanzas' },
        { k: 'Equipos', v: '10 personas a cargo directo (CRM y experiencia del cliente) · 5 a 10 especialistas y proveedores en datos' },
        { k: 'Formación', v: '2 maestrías en Dirección de TI · maestría en IA en curso' },
        { k: 'Roles que busco', v: 'Head of Analytics · Analytics Manager · ML/AI Manager · Head de Datos e IA · Lead Data Scientist' },
        { k: 'Referencias', v: 'Disponibles a pedido' },
      ],
    },
    comp: {
      k: 'Competencias', t: '¿Qué sé hacer y dónde lo hice?', lead: 'En cada punto comparto la cifra o el enlace, para que puedas revisarlo.',
      head: ['Competencia', 'Evidencia', 'Enlace'],
      rows: [
        { c: 'Machine Learning y MLOps', e: '10 modelos en uso (riesgo, cobranzas, fraude, ventas, clientes y tipo de cambio) con validación automática de datos. Los de fraude los construí desde cero.', l: { t: 'Proyecto: riesgo y cobranza', h: proj('es', 'riesgo-credito-cobranza') } },
        { c: 'Otras soluciones', e: 'Para el área comercial de un banco: simulador financiero, workflow para aprobar convenios, plataforma de referidos, plataforma de primer contacto con el cliente y CRM adaptado al Perú.', l: null },
        { c: 'Analítica de clientes y recomendación', e: 'Segmentación, retención y fidelización en 7 canales; recomendador sobre 2 años de ventas retail: el modelo acertó un producto nuevo para 45 de cada 100 clientes, frente a 30 al recomendar lo más vendido.', l: { t: 'Proyecto: recomendador retail', h: proj('es', 'recomendador-retail') } },
        { c: 'Arquitectura y plataforma de datos', e: 'Arquitectura medallion en Azure. Ingesta diaria de +30 GB y +100 tablas, de 10 horas a 45 minutos, con Data Factory, Databricks y Synapse.', l: null },
        { c: 'Optimización', e: 'Trabajo de la maestría: repartir créditos entre asesores cumpliendo todas las reglas. Con datos simulados costó 8.8% menos que hacerlo a mano.', l: { t: 'Proyecto: créditos MYPE', h: proj('es', 'asignacion-creditos-mype') } },
        { c: 'IA generativa', e: 'Proyecto propio: asistente de búsqueda sobre la Ley 29733 y su reglamento, con búsqueda híbrida y evaluación medida.', l: { t: 'Proyecto: asistente de datos personales', h: proj('es', 'asistente-ley-datos-personales') } },
        { c: 'Gobierno de datos e IA', e: 'Diccionarios de datos, un responsable por dato, reglas de calidad y validación antes de cada ejecución de modelos; datos personales según la Ley 29733; guías públicas sobre la Ley 31814 de IA.', l: { t: 'Nota: Ley 31814', h: '/blog/ley-31814-que-debe-hacer-una-empresa/' } },
        { c: 'Liderazgo y formación', e: '10 personas a cargo directo en CRM y experiencia del cliente (7 canales); coordinación de 5 a 10 especialistas y proveedores en datos; soporte a clientes en los niveles 1, 2 y 3, y a los distintos roles del equipo de datos; 1,000+ profesionales formados desde 2009.', l: { t: 'Cursos que dicto', h: '/cursos/' } },
      ],
    },
    fit: {
      k: 'Simulador', t: '¿Encajo con tu vacante?', lead: 'Marca los requerimientos de tu vacante. Te muestro qué cubro, qué cubro en parte y qué no.',
      groups: [
        { k: 'Liderazgo', items: [
          { id: 'lead-team', t: 'Liderar un equipo de datos', fit: 'full', proof: '10 personas a cargo directo en CRM y experiencia del cliente; en datos coordiné a 5 a 10 especialistas y proveedores.' },
          { id: 'lead-strat', t: 'Definir estrategia y hoja de ruta de datos e IA', fit: 'full', proof: 'Portafolio de 10 modelos priorizados por valor de negocio.' },
          { id: 'lead-big', t: 'Equipos de más de 20 personas', fit: 'no', proof: 'Mi mayor equipo directo fue de 10 personas.' },
        ] },
        { k: 'Técnico', items: [
          { id: 'azure', t: 'Azure (Data Factory, Databricks, Synapse)', fit: 'full', proof: 'Ingesta de 10 horas a 45 minutos en Azure.' },
          { id: 'ml', t: 'Modelos de ML: clasificación, series de tiempo y recomendación', fit: 'full', proof: 'Riesgo, cobranzas y fraude en banca; proyectos públicos de deserción, morosidad y recomendación.' },
          { id: 'cust', t: 'Analítica de clientes: segmentación, churn y fidelización', fit: 'full', proof: 'Jefe de CRM en 7 canales; recomendador retail que acertó con 45 de cada 100 clientes, frente a 30 al recomendar lo más vendido.' },
          { id: 'mlops', t: 'MLOps', fit: 'full', proof: '10 modelos en uso con MLOps y validación de datos.' },
          { id: 'python', t: 'Python y SQL', fit: 'full', proof: 'Código público en GitHub y docencia en Python desde 2018.' },
          { id: 'genai', t: 'IA generativa / LLM / RAG', fit: 'partial', proof: 'Lo trabajé en un proyecto propio, un asistente sobre la Ley 29733.' },
          { id: 'aws', t: 'AWS o Google Cloud', fit: 'partial', proof: 'Uso Google Cloud, pero mi experiencia más fuerte es en Azure; los principios de arquitectura y MLOps se transfieren.' },
          { id: 'bi', t: 'Power BI o tableros de gestión', fit: 'full', proof: 'Tableros públicos en Python y docencia en Power BI.' },
        ] },
        { k: 'Gobierno y negocio', items: [
          { id: 'gov', t: 'Gobierno y calidad de datos', fit: 'full', proof: 'Validación automática de datos y reglas de calidad en MLOps.' },
          { id: 'privacy', t: 'Protección de datos personales (Ley 29733)', fit: 'full', proof: 'Proyecto público sobre la ley y su reglamento.' },
          { id: 'fin', t: 'Experiencia en banca o microfinanzas', fit: 'full', proof: '14+ años en servicios financieros: riesgo, cobranzas y canales.' },
          { id: 'retail', t: 'Experiencia en retail, salud o telecom', fit: 'partial', proof: 'Mi experiencia directa es financiera; publiqué un recomendador sobre 2 años de ventas retail y en clase trabajo casos de abandono en telecom.' },
          { id: 'crm', t: 'CRM y experiencia del cliente', fit: 'full', proof: 'Jefe de CRM y experiencia del cliente en 7 canales.' },
        ] },
        { k: 'Condiciones', items: [
          { id: 'lima', t: 'Presencial o híbrido en Lima', fit: 'full', proof: 'Vivo en Lima.' },
          { id: 'remote', t: 'Remoto para otro país', fit: 'full', proof: 'Contractor remoto a tiempo completo; inglés conversacional, cursos en vivo online y trabajo público en GitHub.' },
          { id: 'english', t: 'Inglés avanzado', fit: 'partial', proof: 'Mi inglés es conversacional.' },
          { id: 'now', t: 'Incorporación inmediata', fit: 'full', proof: 'Disponibilidad inmediata.' },
        ] },
      ] as ReqGroup[],
      ui: {
        empty: 'Marca al menos un requisito para ver el resultado.', match: 'de encaje', selected: 'requisitos marcados',
        full: 'Lo cubro', partial: 'En parte', no: 'No es mi fuerte',
        verdict: [
          { min: 85, t: 'Encaje muy alto. Conversemos.' },
          { min: 65, t: 'Buen encaje, con puntos a conversar.' },
          { min: 0, t: 'Encaje parcial. Conversemos dónde sumo y dónde no.' },
        ],
        copy: 'Copiar resumen para el hiring manager', copied: 'Copiado', cta: 'Conversar en LinkedIn', clear: 'Limpiar',
        summaryHead: 'Ricardo Dulanto · encaje con la vacante',
      },
    },
    plan: {
      k: 'Primeros 90 días', t: '¿Cómo empezaría como Head of Analytics o de Datos e IA?', lead: 'Comienzo con entrevistas y análisis, luego priorizo y al final ordeno la forma de trabajar. El detalle lo ajusto en la primera semana.',
      phases: [
        { d: 'Días 1 a 30', t: 'Escuchar y medir', items: ['Entrevistas con negocio, TI, riesgo y cumplimiento', 'Inventario de datos, modelos y tableros que ya existen', 'Línea base de calidad y tiempos de entrega de datos'], out: 'Diagnóstico con 3 a 5 oportunidades priorizadas por valor' },
        { d: 'Días 31 a 60', t: 'Priorizar y entregar', items: ['Acordar la hoja de ruta con la gerencia', 'Dueños de datos para los indicadores críticos', 'Primera mejora visible: un modelo en piloto con su indicador de negocio'], out: 'Hoja de ruta aprobada y una primera mejora medida' },
        { d: 'Días 61 a 90', t: 'Escalar y gobernar', items: ['Reunión mensual de indicadores de datos con la gerencia', 'Estándares de MLOps y calidad para todo proyecto nuevo', 'Plan de formación para el equipo y las áreas usuarias'], out: 'Una forma de trabajo que el equipo puede seguir por su cuenta' },
      ],
    },
  },
  en: {
    card: {
      k: '30-second profile', t: 'The essentials for your screen',
      rows: [
        { k: 'Availability', v: 'Immediate' },
        { k: 'Work mode', v: 'Remote, full-time contractor (LatAm, US, Europe) · Lima, on-site or hybrid' },
        { k: 'Hours', v: 'Flexible: I can cover US or European hours' },
        { k: 'Languages', v: 'Native Spanish · conversational English' },
        { k: 'Experience', v: '14+ years in banking and microfinance' },
        { k: 'Teams', v: '10 direct reports (CRM and customer experience) · 5 to 10 data specialists and vendors' },
        { k: 'Education', v: '2 master’s degrees in IT management · MSc in AI in progress' },
        { k: 'Target roles', v: 'Head of Analytics · Analytics Manager · ML/AI Manager · Head of Data & AI · Lead Data Scientist' },
        { k: 'References', v: 'Available on request' },
      ],
    },
    comp: {
      k: 'Competencies', t: 'What I can do and where', lead: 'For each point I share the number or the link, so you can check it.',
      head: ['Competency', 'Evidence', 'Where to see it'],
      rows: [
        { c: 'Machine Learning and MLOps', e: '10 models in use (risk, collections, fraud, sales, customers and FX) with automated data validation. I built the fraud models from scratch.', l: { t: 'Project: credit risk and collections', h: proj('en', 'credit-risk-collections') } },
        { c: 'Other solutions', e: 'For a bank’s sales area: financial simulator, workflow to approve partner company agreements, referral platform, first-contact platform for customers, and a CRM adapted to Peru.', l: null },
        { c: 'Customer analytics and recommendation', e: 'Segmentation, retention and loyalty across 7 channels; recommender on 2 years of retail sales: the model was right about a new product for 45 of every 100 customers, versus 30 when recommending best sellers.', l: { t: 'Project: retail recommender', h: proj('en', 'retail-recommender') } },
        { c: 'Data architecture and platform', e: 'Medallion architecture on Azure. Daily ingestion of 30+ GB and 100+ tables, cut from 10 hours to 45 minutes, with Data Factory, Databricks and Synapse.', l: null },
        { c: 'Optimization', e: 'Master’s degree project: assigning loans to advisors while following every rule. With simulated data it cost 8.8% less than doing it by hand.', l: { t: 'Project: small business loans', h: proj('en', 'sme-loan-assignment') } },
        { c: 'Generative AI', e: 'My own project: search assistant over Peru’s data protection law and its regulation, with hybrid search and measured evaluation.', l: { t: 'Project: data protection assistant', h: proj('en', 'data-protection-assistant') } },
        { c: 'Data and AI governance', e: 'Data dictionaries, data owners, quality rules and validation before every model run; personal data under Peru’s Law 29733; public guides on Peru’s AI Law 31814.', l: { t: 'Note: AI Law 31814', h: '/en/blog/peru-ai-law-31814-what-companies-must-do/' } },
        { c: 'Leadership and enablement', e: '10 direct reports in CRM and customer experience (7 channels); coordinated 5 to 10 data specialists and vendors; support to clients at levels 1, 2 and 3, and to the different roles in the data team; 1,000+ professionals trained since 2009.', l: { t: 'Courses I teach', h: '/en/courses/' } },
      ],
    },
    fit: {
      k: 'Simulator', t: 'Do I fit your opening?', lead: 'Tick the requirements of your role. I show you what I cover, what I cover in part and what I don’t.',
      groups: [
        { k: 'Leadership', items: [
          { id: 'lead-team', t: 'Lead a data team', fit: 'full', proof: '10 direct reports in CRM and customer experience; in data I coordinated 5 to 10 specialists and vendors.' },
          { id: 'lead-strat', t: 'Set data and AI strategy and roadmap', fit: 'full', proof: 'Portfolio of 10 models prioritized by business value.' },
          { id: 'lead-big', t: 'Teams of 20+ people', fit: 'no', proof: 'My largest direct team was 10 people.' },
        ] },
        { k: 'Technical', items: [
          { id: 'azure', t: 'Azure (Data Factory, Databricks, Synapse)', fit: 'full', proof: 'Ingestion cut from 10 hours to 45 minutes on Azure.' },
          { id: 'ml', t: 'ML models: classification, time series and recommendation', fit: 'full', proof: 'Risk, collections and fraud in banking; public dropout, delinquency and recommender projects.' },
          { id: 'cust', t: 'Customer analytics: segmentation, churn and loyalty', fit: 'full', proof: 'Head of CRM across 7 channels; retail recommender that was right for 45 of every 100 customers, versus 30 when recommending best sellers.' },
          { id: 'mlops', t: 'MLOps', fit: 'full', proof: '10 models in use with MLOps and data validation.' },
          { id: 'python', t: 'Python and SQL', fit: 'full', proof: 'Public code on GitHub and teaching Python since 2018.' },
          { id: 'genai', t: 'Generative AI / LLM / RAG', fit: 'partial', proof: 'I worked on it in my own project, an assistant on Peru’s data law.' },
          { id: 'aws', t: 'AWS or Google Cloud', fit: 'partial', proof: 'I use Google Cloud, but my strongest experience is on Azure; architecture and MLOps principles carry over.' },
          { id: 'bi', t: 'Power BI or management dashboards', fit: 'full', proof: 'Public Python dashboards and teaching Power BI.' },
        ] },
        { k: 'Governance and business', items: [
          { id: 'gov', t: 'Data governance and quality', fit: 'full', proof: 'Automated data validation and quality rules in MLOps.' },
          { id: 'privacy', t: 'Personal data protection', fit: 'full', proof: 'Public project on Peru’s data protection law.' },
          { id: 'fin', t: 'Banking or microfinance experience', fit: 'full', proof: '14+ years in financial services: risk, collections and channels.' },
          { id: 'retail', t: 'Retail, healthcare or telecom experience', fit: 'partial', proof: 'My direct experience is financial; I published a recommender on 2 years of retail sales and teach telecom churn cases.' },
          { id: 'crm', t: 'CRM and customer experience', fit: 'full', proof: 'Head of CRM and customer experience across 7 channels.' },
        ] },
        { k: 'Conditions', items: [
          { id: 'lima', t: 'On-site or hybrid in Lima', fit: 'full', proof: 'I live in Lima.' },
          { id: 'remote', t: 'Remote for another country', fit: 'full', proof: 'Full-time remote contractor; conversational English, live online teaching and public work on GitHub.' },
          { id: 'english', t: 'Advanced English', fit: 'partial', proof: 'My English is conversational.' },
          { id: 'now', t: 'Immediate start', fit: 'full', proof: 'Available immediately.' },
        ] },
      ] as ReqGroup[],
      ui: {
        empty: 'Tick at least one requirement to see the result.', match: 'fit', selected: 'requirements ticked',
        full: 'Covered', partial: 'Partly', no: 'Not my strength',
        verdict: [
          { min: 85, t: 'Very strong fit. Let’s talk.' },
          { min: 65, t: 'Good fit, with points to discuss.' },
          { min: 0, t: 'Partial fit. Let’s talk about where I add value and where I don’t.' },
        ],
        copy: 'Copy summary for the hiring manager', copied: 'Copied', cta: 'Talk on LinkedIn', clear: 'Clear',
        summaryHead: 'Ricardo Dulanto · fit with the role',
      },
    },
    plan: {
      k: 'First 90 days', t: 'How I would start as Head of Analytics or Data & AI', lead: 'I start with interviews and analysis, then I prioritize, and at the end I organize how we work. I adjust the detail in the first week.',
      phases: [
        { d: 'Days 1 to 30', t: 'Listen and measure', items: ['Interviews with business, IT, risk and compliance', 'Inventory of existing data, models and dashboards', 'Baseline for data quality and delivery times'], out: 'An assessment with 3 to 5 opportunities ranked by value' },
        { d: 'Days 31 to 60', t: 'Prioritize and deliver', items: ['Agree on the roadmap with management', 'Data owners for the critical metrics', 'A first visible win: a model in pilot tied to a business metric'], out: 'An approved roadmap and a first measured improvement' },
        { d: 'Days 61 to 90', t: 'Scale and govern', items: ['Monthly data-metrics review with management', 'MLOps and quality standards for every new project', 'Training plan for the team and user areas'], out: 'A way of working the team can follow on its own' },
      ],
    },
  },
} satisfies Record<Lang, unknown>;

// Simuladores de capacitación. Corren en el navegador: no se guarda ni se envía ninguna respuesta.
// Las recomendaciones apuntan a los cursos de src/data/offer.ts (mismos `id`).
// El motor está en src/scripts/training.ts.
import type { Lang } from '../i18n';

export type CourseId = 'py' | 'ml' | 'genai' | 'gov' | 'mlops' | 'ti';
type Pts = Partial<Record<CourseId, number>>;
interface Opt { t: string; pts?: Pts }
interface Q { id: string; icon: string; q: string; hint?: string; options: Opt[] }

/* ------------------------------------------------------------------ */
/* 1. ¿Qué curso necesita tu equipo?                                   */
/* ------------------------------------------------------------------ */

export const finder: Record<Lang, { questions: Q[]; formats: string[]; urgency: string[] }> = {
  es: {
    questions: [
      { id: 'who', icon: 'users', q: '¿Quiénes se van a capacitar?', options: [
        { t: 'Analistas que hacen reportes', pts: { py: 2, ml: 1, gov: 1 } },
        { t: 'Ingenieros o científicos de datos', pts: { mlops: 2, ml: 2 } },
        { t: 'Gerentes y jefes', pts: { ti: 2, genai: 1, gov: 1 } },
        { t: 'Personas de varias áreas del negocio', pts: { genai: 2, ti: 1 } },
      ] },
      { id: 'today', icon: 'grid', q: '¿Con qué trabajan hoy?', options: [
        { t: 'Excel y reportes armados a mano', pts: { py: 2 } },
        { t: 'SQL o algo de Python', pts: { py: 1, ml: 1 } },
        { t: 'Python y algunos modelos', pts: { mlops: 2, ml: 1 } },
        { t: 'No trabajan con datos directamente', pts: { ti: 1, genai: 1 } },
      ] },
      { id: 'genai', icon: 'spark', q: '¿Cómo usan hoy la IA generativa?', hint: 'ChatGPT, Copilot, Gemini u otra.', options: [
        { t: 'Casi no la usan', pts: { genai: 1, ti: 1 } },
        { t: 'Cada uno por su cuenta, sin reglas', pts: { genai: 2, gov: 1 } },
        { t: 'Con herramientas y reglas de la empresa', pts: { genai: 1 } },
        { t: 'Ya tienen casos en marcha', pts: { gov: 1, mlops: 1 } },
      ] },
      { id: 'goal', icon: 'flag', q: '¿Qué quieren lograr primero?', options: [
        { t: 'Automatizar reportes y ganar horas', pts: { py: 3 } },
        { t: 'Predecir: riesgo, abandono o demanda', pts: { ml: 3 } },
        { t: 'Llevar modelos a producción', pts: { mlops: 3 } },
        { t: 'Usar IA generativa con criterio y seguridad', pts: { genai: 3 } },
        { t: 'Ordenar los datos y su calidad', pts: { gov: 3 } },
        { t: 'Elegir mejor los proyectos de tecnología', pts: { ti: 3 } },
      ] },
      { id: 'size', icon: 'users', q: '¿Cuántas personas son?', options: [{ t: 'De 1 a 5' }, { t: 'De 6 a 15' }, { t: 'De 16 a 40' }, { t: 'Más de 40' }] },
      { id: 'when', icon: 'clock', q: '¿Para cuándo lo necesitan?', options: [{ t: 'Este mes' }, { t: 'El próximo trimestre' }, { t: 'Lo estoy explorando' }] },
    ],
    formats: [
      'Grupo pequeño: taller en vivo, con ejercicios sobre sus propios archivos.',
      'Un grupo in company, presencial u online, con casos de su sector.',
      'Dos grupos con el mismo temario, para no frenar la operación.',
      'Por oleadas: primero un grupo piloto y luego el resto, con el material ya ajustado.',
    ],
    urgency: [
      'Si empiezan este mes, conversemos esta semana para ajustar el temario y las fechas.',
      'Con un trimestre de margen hay tiempo para adaptar los ejercicios a sus datos.',
      'Explorar también sirve: en 20 minutos te digo qué tiene sentido y qué no.',
    ],
  },
  en: {
    questions: [
      { id: 'who', icon: 'users', q: 'Who is going to be trained?', options: [
        { t: 'Analysts who build reports', pts: { py: 2, ml: 1, gov: 1 } },
        { t: 'Data engineers or data scientists', pts: { mlops: 2, ml: 2 } },
        { t: 'Managers and team leads', pts: { ti: 2, genai: 1, gov: 1 } },
        { t: 'People from several business areas', pts: { genai: 2, ti: 1 } },
      ] },
      { id: 'today', icon: 'grid', q: 'What do they work with today?', options: [
        { t: 'Excel and hand-made reports', pts: { py: 2 } },
        { t: 'SQL or some Python', pts: { py: 1, ml: 1 } },
        { t: 'Python and a few models', pts: { mlops: 2, ml: 1 } },
        { t: 'They do not work with data directly', pts: { ti: 1, genai: 1 } },
      ] },
      { id: 'genai', icon: 'spark', q: 'How do they use generative AI today?', hint: 'ChatGPT, Copilot, Gemini or another.', options: [
        { t: 'They barely use it', pts: { genai: 1, ti: 1 } },
        { t: 'Each on their own, with no rules', pts: { genai: 2, gov: 1 } },
        { t: 'With company tools and rules', pts: { genai: 1 } },
        { t: 'They already have use cases running', pts: { gov: 1, mlops: 1 } },
      ] },
      { id: 'goal', icon: 'flag', q: 'What do they want to achieve first?', options: [
        { t: 'Automate reports and save hours', pts: { py: 3 } },
        { t: 'Predict: risk, churn or demand', pts: { ml: 3 } },
        { t: 'Take models to production', pts: { mlops: 3 } },
        { t: 'Use generative AI with judgment and safely', pts: { genai: 3 } },
        { t: 'Put data and its quality in order', pts: { gov: 3 } },
        { t: 'Choose technology projects better', pts: { ti: 3 } },
      ] },
      { id: 'size', icon: 'users', q: 'How many people?', options: [{ t: '1 to 5' }, { t: '6 to 15' }, { t: '16 to 40' }, { t: 'More than 40' }] },
      { id: 'when', icon: 'clock', q: 'When do you need it?', options: [{ t: 'This month' }, { t: 'Next quarter' }, { t: 'Just exploring' }] },
    ],
    formats: [
      'Small group: a live workshop with exercises on their own files.',
      'One in-company group, in person or online, with cases from your industry.',
      'Two groups with the same syllabus, so operations do not stop.',
      'In waves: a pilot group first, then the rest with the material already adjusted.',
    ],
    urgency: [
      'If you start this month, let’s talk this week to adjust the syllabus and dates.',
      'With a quarter ahead there is time to adapt the exercises to your data.',
      'Exploring is fine too: in 20 minutes I’ll tell you what makes sense and what does not.',
    ],
  },
};

/* ------------------------------------------------------------------ */
/* 2. Preparación del equipo para IA                                   */
/* ------------------------------------------------------------------ */

export interface ReadyDim { id: string; icon: string; t: string; short: string; items: string[]; course: CourseId; fix: string }

export const readiness: Record<Lang, {
  scale: string[]; levels: { min: number; t: string; d: string }[]; dims: ReadyDim[];
  stages: { t: string; d: string; course: CourseId }[];
}> = {
  es: {
    scale: ['Para nada', 'Poco', 'A medias', 'Casi siempre', 'Totalmente'],
    levels: [
      { min: 0, t: 'Curioso', d: 'Hay interés, pero el equipo todavía no sabe bien qué pedirle a la IA ni qué cuidar.' },
      { min: 2.2, t: 'Explorando', d: 'Algunos ya la usan, cada uno a su manera. Es el momento de poner criterio y reglas antes de que crezca.' },
      { min: 3, t: 'Practicando', d: 'Hay uso real y algo de orden. Lo que sigue es llevarla a tareas propias del negocio y medir lo que ahorra.' },
      { min: 3.8, t: 'Listo para escalar', d: 'El equipo sabe usarla y hay reglas claras. Lo que sigue son casos con datos internos y resultados medidos.' },
    ],
    dims: [
      { id: 'skills', icon: 'book', t: 'Habilidades', short: 'Habilidades', course: 'genai', fix: 'Taller práctico: instrucciones que funcionan y cómo verificar lo que responde la IA.', items: [
        'La mayoría sabe qué hace bien y qué hace mal un asistente de IA.',
        'Saben escribir instrucciones claras y revisar lo que la IA responde.',
        'Hay personas que pueden enseñar a otras a usar IA.',
      ] },
      { id: 'rules', icon: 'rules', t: 'Uso y reglas', short: 'Reglas', course: 'gov', fix: 'Acordar qué datos no entran a la IA, qué herramientas están aprobadas y quién revisa.', items: [
        'Está claro qué datos no se pueden poner en una herramienta de IA.',
        'Hay herramientas de IA aprobadas por la empresa.',
        'Se mide cuánto tiempo o cuántos errores ahorra la IA en alguna tarea.',
      ] },
      { id: 'leaders', icon: 'flag', t: 'Liderazgo y cultura', short: 'Liderazgo', course: 'ti', fix: 'Una sesión para jefes: casos, riesgos y cómo elegir dónde usar IA primero.', items: [
        'Los jefes usan IA y la promueven con el ejemplo.',
        'Hay tiempo reservado para aprender y probar.',
        'Los casos que funcionan se comparten entre áreas.',
      ] },
    ],
    stages: [
      { t: 'Entender', d: 'Todos parten del mismo lugar: qué hace la IA, qué no y qué datos no se comparten.', course: 'genai' },
      { t: 'Practicar', d: 'Ejercicios con tareas reales de cada área, no con ejemplos de manual.', course: 'genai' },
      { t: 'Aplicar con reglas', d: 'Política de uso, datos ordenados y un primer caso medido con información interna.', course: 'gov' },
    ],
  },
  en: {
    scale: ['Not at all', 'A little', 'Halfway', 'Mostly', 'Fully'],
    levels: [
      { min: 0, t: 'Curious', d: 'There is interest, but the team does not yet know what to ask AI for or what to watch out for.' },
      { min: 2.2, t: 'Exploring', d: 'Some people already use it, each in their own way. Now is the time for judgment and rules, before it grows.' },
      { min: 3, t: 'Practicing', d: 'There is real use and some order. Next is applying it to your own business tasks and measuring what it saves.' },
      { min: 3.8, t: 'Ready to scale', d: 'The team knows how to use it and the rules are clear. Next come use cases on internal data with measured results.' },
    ],
    dims: [
      { id: 'skills', icon: 'book', t: 'Skills', short: 'Skills', course: 'genai', fix: 'Hands-on workshop: instructions that work and how to check what the AI answers.', items: [
        'Most people know what an AI assistant does well and what it does badly.',
        'They can write clear instructions and review what the AI answers.',
        'Some people can teach others how to use AI.',
      ] },
      { id: 'rules', icon: 'rules', t: 'Use and rules', short: 'Rules', course: 'gov', fix: 'Agree on which data never goes into AI, which tools are approved and who reviews.', items: [
        'It is clear which data must not be put into an AI tool.',
        'There are AI tools approved by the company.',
        'You measure how much time or how many errors AI saves in some task.',
      ] },
      { id: 'leaders', icon: 'flag', t: 'Leadership and culture', short: 'Leadership', course: 'ti', fix: 'A session for managers: use cases, risks and how to choose where to use AI first.', items: [
        'Managers use AI and lead by example.',
        'There is time set aside to learn and try.',
        'Use cases that work are shared across areas.',
      ] },
    ],
    stages: [
      { t: 'Understand', d: 'Everyone starts from the same place: what AI does, what it does not and which data is never shared.', course: 'genai' },
      { t: 'Practice', d: 'Exercises with real tasks from each area, not textbook examples.', course: 'genai' },
      { t: 'Apply with rules', d: 'A use policy, data in order and a first measured use case on internal information.', course: 'gov' },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* 3. Brecha de habilidades por rol                                    */
/* ------------------------------------------------------------------ */

export const gapSkills: { id: string; course: CourseId; es: string; en: string }[] = [
  { id: 'data', course: 'py', es: 'Excel y SQL', en: 'Excel and SQL' },
  { id: 'python', course: 'py', es: 'Python', en: 'Python' },
  { id: 'ml', course: 'ml', es: 'Machine Learning', en: 'Machine Learning' },
  { id: 'mlops', course: 'mlops', es: 'Modelos en producción', en: 'Models in production' },
  { id: 'genai', course: 'genai', es: 'IA generativa', en: 'Generative AI' },
  { id: 'gov', course: 'gov', es: 'Gobierno de datos', en: 'Data governance' },
];

// Nivel esperado por rol (0 nada, 1 básico, 2 intermedio, 3 avanzado), en el orden de gapSkills.
export const gapRoles: { id: string; es: string; en: string; need: number[] }[] = [
  { id: 'analyst', es: 'Analista', en: 'Analyst', need: [3, 2, 1, 0, 2, 2] },
  { id: 'engineer', es: 'Ingeniero de datos', en: 'Data engineer', need: [3, 3, 1, 3, 1, 2] },
  { id: 'scientist', es: 'Científico de datos', en: 'Data scientist', need: [2, 3, 3, 2, 2, 1] },
  { id: 'manager', es: 'Jefe o gerente', en: 'Manager', need: [1, 0, 1, 0, 2, 2] },
  { id: 'business', es: 'Usuario de negocio', en: 'Business user', need: [1, 0, 0, 0, 2, 1] },
];

export const gapLevels: Record<Lang, string[]> = {
  es: ['Nada', 'Básico', 'Intermedio', 'Avanzado'],
  en: ['None', 'Basic', 'Intermediate', 'Advanced'],
};

export const trainingPaths = {
  finder: (l: Lang) => (l === 'es' ? '/cursos/que-curso/' : '/en/courses/course-finder/'),
  readiness: (l: Lang) => (l === 'es' ? '/cursos/equipo-ia/' : '/en/courses/ai-readiness/'),
  gap: (l: Lang) => (l === 'es' ? '/cursos/brechas/' : '/en/courses/skills-gap/'),
};

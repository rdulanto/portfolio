// Aviso de privacidad (Ley 29733, art. 18, y su reglamento DS 016-2024-JUS, art. 6).
// Si cambia qué datos pasan por el sitio (worker/index.ts, Analytics.astro), actualiza este texto y la fecha.
import type { Lang } from '../i18n';

interface Block { t: string; p?: string[]; li?: string[]; end?: string }
interface Privacy { title: string; lead: string; updated: string; blocks: Block[]; cookiesBtn: string; msgBtn: string }

export const privacyPath = (l: Lang) => (l === 'es' ? '/privacidad/' : '/en/privacy/');

export const privacy: Record<Lang, Privacy> = {
  es: {
    title: 'Privacidad y uso de IA',
    lead: 'Aquí explico qué datos recibo cuando usas este sitio, para qué los uso y cómo puedes pedirme que los borre.',
    updated: 'Actualizado el 25 de diciembre de 2026.',
    blocks: [
      { t: '¿Quién es el responsable?', p: ['Ricardo Dulanto Ramírez, en Lima, Perú. Para cualquier tema sobre tus datos, escríbeme con el botón «Escríbeme» de este sitio.'] },
      { t: '¿Qué datos recibo y para qué?', li: [
        'Si me envías un mensaje: tu nombre, tu correo o LinkedIn y lo que escribas. Si antes conversaste con Outlier, esa conversación llega junto con el mensaje. Lo uso solo para responderte.',
        'Si conversas con Outlier: tus preguntas, para poder contestarlas. Este sitio no las guarda; se pierden al cerrar la pestaña. Mejor no escribas ahí datos personales.',
        'Si aceptas las cookies de analítica: las páginas que visitas, tu país o ciudad aproximada y el tipo de dispositivo. Me sirve para saber qué contenido es útil.',
        'Si agendas una llamada: los datos que pide Google Calendar, para poder reunirnos.',
      ], end: 'Todo es voluntario. Si no me dejas un correo o tu LinkedIn, no tengo cómo responderte, pero puedes leer el sitio completo sin darme ningún dato.' },
      { t: '¿Dónde interviene la IA?', p: [
        'Outlier es un asistente de inteligencia artificial, no una persona. Responde con lo que está publicado aquí y puede equivocarse.',
        'Cuando me envías un mensaje, la IA prepara un resumen con el tema y la urgencia. Tu nombre y tu contacto no se le envían en ese paso, salvo que los escribas en el mensaje. El resumen solo me ayuda a ordenar mi correo: yo leo cada mensaje y yo decido la respuesta.',
      ] },
      { t: '¿Con quién se comparten?', p: ['No vendo ni cedo tus datos. El sitio funciona con dos proveedores que pueden procesarlos fuera del Perú, por ejemplo en Estados Unidos:'], li: [
        'Cloudflare: aloja el sitio, ejecuta la IA y entrega los mensajes.',
        'Google: el correo donde recibo los mensajes, el calendario y la analítica, si la aceptas.',
      ] },
      { t: '¿Cuánto tiempo los conservo?', p: ['Los mensajes, el tiempo necesario para responderte y continuar la conversación. Si quieres que borre el tuyo, pídemelo y lo hago. Las cookies de analítica duran hasta 2 años y puedes quitarlas cuando quieras.'] },
      { t: '¿Qué puedes pedirme?', p: ['Puedes pedirme ver tus datos, corregirlos, borrarlos u oponerte a que los use. También puedes retirar tu permiso en cualquier momento. Escríbeme y te respondo dentro de los plazos de la Ley 29733. Si no quedas conforme, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.'] },
      { t: 'Cookies', p: ['Este sitio no usa cookies propias. Guarda en tu navegador el tema claro u oscuro y tu respuesta sobre la analítica. Google Analytics se carga solo si aceptas.'] },
    ],
    cookiesBtn: 'Cambiar mi decisión sobre cookies',
    msgBtn: 'Escríbeme',
  },
  en: {
    title: 'Privacy and use of AI',
    lead: 'Here I explain what data I receive when you use this site, what I use it for and how you can ask me to delete it.',
    updated: 'Updated December 25, 2026.',
    blocks: [
      { t: 'Who is responsible?', p: ['Ricardo Dulanto Ramírez, in Lima, Peru. For anything about your data, write to me with the “Message me” button on this site.'] },
      { t: 'What data do I receive, and why?', li: [
        'If you send me a message: your name, your email or LinkedIn, and what you write. If you talked to Outlier before, that conversation comes with the message. I use it only to reply to you.',
        'If you talk to Outlier: your questions, so it can answer them. This site does not store them; they are gone when you close the tab. Please don’t type personal data there.',
        'If you accept analytics cookies: the pages you visit, your approximate country or city and your type of device. It helps me see which content is useful.',
        'If you book a call: the details Google Calendar asks for, so we can meet.',
      ], end: 'All of it is optional. Without an email or your LinkedIn I can’t reply to you, but you can read the whole site without giving me any data.' },
      { t: 'Where does AI come in?', p: [
        'Outlier is an artificial intelligence assistant, not a person. It answers from what is published here and it can be wrong.',
        'When you send me a message, the AI prepares a summary with the topic and the urgency. Your name and contact are not sent to it in that step, unless you write them in the message. The summary only helps me sort my email: I read every message and I decide the reply.',
      ] },
      { t: 'Who else sees it?', p: ['I don’t sell or give away your data. The site runs on two providers that may process it outside Peru, for example in the United States:'], li: [
        'Cloudflare: hosts the site, runs the AI and delivers the messages.',
        'Google: the email where I receive messages, the calendar, and analytics if you accept it.',
      ] },
      { t: 'How long do I keep it?', p: ['Messages, for as long as I need to reply to you and continue the conversation. If you want me to delete yours, ask me and I will. Analytics cookies last up to 2 years and you can remove them whenever you want.'] },
      { t: 'What can you ask me for?', p: ['You can ask to see your data, correct it, delete it or object to my using it. You can also withdraw your permission at any time. Write to me and I will reply within the terms of Peru’s Law 29733. If you are not satisfied, you can go to Peru’s data protection authority (ANPD).'] },
      { t: 'Cookies', p: ['This site has no cookies of its own. It stores in your browser the light or dark theme and your answer about analytics. Google Analytics loads only if you accept.'] },
    ],
    cookiesBtn: 'Change my cookie choice',
    msgBtn: 'Message me',
  },
};

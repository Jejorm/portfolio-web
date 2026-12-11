export const languages = {
	en: 'English',
	es: 'Español',
}

export const defaultLang = 'en'

export const ui = {
	en: {
		'skip.link': 'Skip to content',
		'nav.home': 'Jeremy Orellana, home',
		'nav.work': 'Work',
		'nav.about': 'About',
		'nav.skills': 'Stack',
		'nav.principles': 'How I work',
		'nav.contact': 'Contact',
		'nav.studio': 'JOM Studio',
		'nav.language': 'Change language',
		'nav.theme': 'Dark mode',
		'nav.menu.open': 'Open menu',
		'nav.menu.close': 'Close menu',
		'nav.menu': 'Menu',
		'hero.available': 'Available for freelance work: custom websites and apps',
		'hero.statement':
			'Full-stack developer. I turn ideas into fast, accessible web products, ready for production.',
		'hero.cta.contact': 'Get in touch',
		'hero.cta.projects': 'See projects',
		'hero.portrait.alt':
			'Portrait of Jeremy Orellana wearing glasses and a dark jacket',
		'work.title': 'Selected work',
		'work.intro':
			'Live projects. Each one lists the problems I faced and how I solved them.',
		'work.index': 'Project index',
		'work.challenges': 'Problems',
		'work.solutions': 'How I solved them',
		'work.more.one': 'Show 1 more problem and solution',
		'work.more.other': 'Show {n} more problems and solutions',
		'work.less': 'Hide the extra problems and solutions',
		'work.live': 'Live site',
		'work.stack': 'Built with',
		'about.title': 'About',
		'about.statement':
			'I am Jeremy, a full-stack developer in Ecuador, working remotely. I take web products from the idea to production.',
		'about.body':
			'I like owning the whole path: the data model, the business rules and the interface. You work with one person who understands your business, replies quickly and delivers a tested, accessible product ready for production.',
		'about.fact.base.label': 'Base',
		'about.fact.base.value': 'Ecuador, remote',
		'about.fact.focus.label': 'Focus',
		'about.fact.focus.value': 'Full-stack web apps',
		'about.fact.work.label': 'Available for',
		'about.fact.work.value': 'Custom web and apps, freelance',
		'about.area1.title': 'SaaS products',
		'about.area1.body':
			'Multi-tenant apps with owner and staff roles, data isolated per business, billing and cash reports, covered by automated tests.',
		'about.area2.title': 'Real-time systems',
		'about.area2.body':
			'Kiosks, desks and displays that share one state over WebSockets and reconnect after a network drop.',
		'about.area3.title': 'Accessible frontend',
		'about.area3.body':
			'React and Next.js interfaces that work with a keyboard and a screen reader, in several languages and with interactive maps.',
		'about.area4.title': 'Integrations',
		'about.area4.body':
			'WhatsApp Cloud API, Google sign-in, Supabase and file storage on Cloudflare R2.',
		'skills.title': 'Stack',
		'skills.intro': 'The tools I use across my projects.',
		'skills.col1': 'Frontend',
		'skills.col2': 'Backend and data',
		'skills.col3': 'Tooling and delivery',
		'principles.title': 'How I work',
		'principles.p1.title': 'Built to be changed',
		'principles.p1.body':
			'I keep business rules in plain functions, apart from the framework, so the next person can change them safely.',
		'principles.p2.title': 'Performance is a feature',
		'principles.p2.body':
			'Pages render on the server first and send less JavaScript to the browser, as in Luxe Estate.',
		'principles.p3.title': 'Plan for failure',
		'principles.p3.body':
			'Reconnection, validation and clear error messages go in the first version. Vikoma refuses to boot if the database does not enforce foreign keys.',
		'principles.quality.title': 'Automated checks',
		'principles.quality.body':
			'Vikoma uses ESLint, strict TypeScript and Vitest tests. This site uses Biome, strict TypeScript and Playwright end-to-end tests.',
		'contact.title': "Let's work together",
		'contact.intro': 'Tell me about the role or project you have in mind.',
		'contact.email.label': 'Email',
		'contact.copy': 'Copy email',
		'contact.copied': 'Copied',
		'contact.form.name': 'Name',
		'contact.form.name.placeholder': 'Example: Ada Lovelace',
		'contact.form.email': 'Email',
		'contact.form.email.placeholder': 'name@example.com',
		'contact.form.message': 'Message',
		'contact.form.message.placeholder':
			'Example: a full-stack role on a product team',
		'contact.form.submit': 'Send message',
		'contact.form.sending': 'Sending message',
		'contact.form.success': 'Message sent. I will get back to you by email.',
		'contact.form.error':
			'The message could not be sent. Try again, or email me at jejorm8@gmail.com.',
		'contact.form.required': 'Fill in this field to send your message.',
		'contact.form.invalidEmail':
			'Enter an email address like name@example.com.',
		'footer.top': 'Back to top',
		'footer.rights': 'Jeremy Orellana',
		'footer.studio': 'JOM Studio',
		'footer.portfolio': 'Portfolio',
		'footer.legalName': 'Jeremy Orellana Moscoso Software Studio',
		'studio.seo.title':
			'JOM Studio | Web development, design, and custom software',
		'studio.seo.description':
			'We design and build websites, booking systems, and custom software, from the idea to a published, working product.',
		'studio.name': 'JOM Studio',
		'studio.tagline': 'Web development, design, and custom software.',
		'studio.intro':
			'We design and build websites, booking systems, and custom software, from the idea to a published, working product.',
		'studio.services.title': 'Services',
		'studio.service.1': 'Bilingual websites, also built for foreign tourists',
		'studio.service.2': 'Reservation and appointment systems',
		'studio.service.3': 'Automatic WhatsApp confirmations',
		'studio.service.4': 'Management dashboards and reports',
		'studio.service.5': 'Custom software',
		'studio.warranty.title': 'Warranty',
		'studio.warranty.body':
			'Every project includes 6 months of free warranty and maintenance: bug fixes, updates, and minor changes. New features are quoted separately.',
		'studio.quote.title': 'How we quote',
		'studio.quote.body':
			"Every project is quoted individually. Tell us what you need and we'll reply shortly.",
		'studio.contact.title': 'Contact',
		'studio.whatsapp.label': 'Message us on WhatsApp',
		'studio.whatsapp.message':
			"Hi, I'd like a quote for a project with JOM Studio.",
		'studio.email.label': 'Email us',
		'studio.email.heading': 'Email',
		'studio.phone.heading': 'WhatsApp',
		'studio.languages.heading': 'Languages',
		'studio.languages.value': 'Español / English',
		'seo.title': 'Jeremy Orellana | Full-Stack Developer',
		'seo.description':
			'Full-stack developer in Ecuador. I build custom websites and web apps, from idea to production, and take on freelance projects.',
		'notfound.title': 'Page not found',
		'notfound.body': 'This address does not exist or has moved.',
		'notfound.cta': 'Back to home',
	},
	es: {
		'skip.link': 'Saltar al contenido',
		'nav.home': 'Jeremy Orellana, inicio',
		'nav.work': 'Proyectos',
		'nav.about': 'Sobre mí',
		'nav.skills': 'Tecnologías',
		'nav.principles': 'Cómo trabajo',
		'nav.contact': 'Contacto',
		'nav.studio': 'JOM Studio',
		'nav.language': 'Cambiar idioma',
		'nav.theme': 'Modo oscuro',
		'nav.menu.open': 'Abrir menú',
		'nav.menu.close': 'Cerrar menú',
		'nav.menu': 'Menú',
		'hero.available':
			'Disponible para proyectos freelance: páginas web y apps a medida',
		'hero.statement':
			'Desarrollador full-stack. Convierto ideas en páginas y aplicaciones web rápidas, fáciles de usar y listas para publicar.',
		'hero.cta.contact': 'Escríbeme',
		'hero.cta.projects': 'Ver proyectos',
		'hero.portrait.alt':
			'Retrato de Jeremy Orellana con lentes y chaqueta oscura',
		'work.title': 'Proyectos destacados',
		'work.intro':
			'Proyectos publicados y en uso. En cada uno cuento qué problemas tuve y cómo los resolví.',
		'work.index': 'Índice de proyectos',
		'work.challenges': 'Problemas',
		'work.solutions': 'Cómo los resolví',
		'work.more.one': 'Ver 1 problema y solución más',
		'work.more.other': 'Ver {n} problemas y soluciones más',
		'work.less': 'Ocultar los problemas y soluciones extra',
		'work.live': 'Ver sitio',
		'work.stack': 'Hecho con',
		'about.title': 'Sobre mí',
		'about.statement':
			'Soy Jeremy, desarrollador full-stack en Ecuador, y trabajo de forma remota. Acompaño tu proyecto web desde la idea hasta que está publicado y funcionando.',
		'about.body':
			'Me encargo de todo: cómo se guardan los datos, las reglas de tu negocio y lo que ven tus clientes en pantalla. Hablas con una sola persona que entiende tu negocio, responde rápido y te entrega un producto probado, fácil de usar y listo para publicar.',
		'about.fact.base.label': 'Ubicación',
		'about.fact.base.value': 'Ecuador, trabajo remoto',
		'about.fact.focus.label': 'Especialidad',
		'about.fact.focus.value': 'Aplicaciones web completas',
		'about.fact.work.label': 'Disponible para',
		'about.fact.work.value': 'Páginas web y apps a medida, freelance',
		'about.area1.title': 'Sistemas para negocios',
		'about.area1.body':
			'Aplicaciones en línea que usan varios negocios a la vez, cada uno con sus datos separados, roles de dueño y empleado, facturación y reportes de caja, con pruebas automáticas.',
		'about.area2.title': 'Sistemas en tiempo real',
		'about.area2.body':
			'Kioscos, escritorios de atención y pantallas que muestran la misma información al instante y se reconectan solos si se cae el internet.',
		'about.area3.title': 'Interfaces para todos',
		'about.area3.body':
			'Pantallas en React y Next.js que se pueden usar solo con el teclado o con lector de pantalla, en varios idiomas y con mapas interactivos.',
		'about.area4.title': 'Integraciones',
		'about.area4.body':
			'Mensajes por WhatsApp, inicio de sesión con Google, bases de datos con Supabase y archivos guardados en Cloudflare R2.',
		'skills.title': 'Tecnologías',
		'skills.intro': 'Las herramientas que uso en mis proyectos.',
		'skills.col1': 'Interfaz',
		'skills.col2': 'Servidor y datos',
		'skills.col3': 'Herramientas y publicación',
		'principles.title': 'Cómo trabajo',
		'principles.p1.title': 'Fácil de modificar',
		'principles.p1.body':
			'Separo las reglas del negocio del resto del código, para que cualquier persona pueda cambiarlas sin miedo a dañar algo.',
		'principles.p2.title': 'Que cargue rápido',
		'principles.p2.body':
			'Las páginas se arman primero en el servidor y llegan más livianas al navegador, como en Luxe Estate.',
		'principles.p3.title': 'Preparado para los errores',
		'principles.p3.body':
			'Desde la primera versión incluyo reconexión, validación de datos y mensajes de error claros. Vikoma no arranca si la base de datos no revisa que los datos relacionados existan.',
		'principles.quality.title': 'Pruebas automáticas',
		'principles.quality.body':
			'Vikoma usa ESLint, TypeScript estricto y pruebas con Vitest. Este sitio usa Biome, TypeScript estricto y pruebas en el navegador con Playwright.',
		'contact.title': 'Trabajemos juntos',
		'contact.intro': 'Cuéntame qué proyecto o puesto tienes en mente.',
		'contact.email.label': 'Correo',
		'contact.copy': 'Copiar correo',
		'contact.copied': 'Copiado',
		'contact.form.name': 'Nombre',
		'contact.form.name.placeholder': 'Ejemplo: María Pérez',
		'contact.form.email': 'Correo',
		'contact.form.email.placeholder': 'nombre@ejemplo.com',
		'contact.form.message': 'Mensaje',
		'contact.form.message.placeholder':
			'Ejemplo: necesito una página web para mi negocio',
		'contact.form.submit': 'Enviar mensaje',
		'contact.form.sending': 'Enviando mensaje',
		'contact.form.success': 'Mensaje enviado. Te responderé por correo.',
		'contact.form.error':
			'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a jejorm8@gmail.com.',
		'contact.form.required': 'Completa este campo para enviar tu mensaje.',
		'contact.form.invalidEmail':
			'Escribe un correo válido, por ejemplo nombre@ejemplo.com.',
		'footer.top': 'Volver arriba',
		'footer.rights': 'Jeremy Orellana',
		'footer.studio': 'JOM Studio',
		'footer.portfolio': 'Portafolio',
		'footer.legalName': 'Jeremy Orellana Moscoso Software Studio',
		'studio.seo.title':
			'JOM Studio | Desarrollo web, diseño y software a medida',
		'studio.seo.description':
			'Diseñamos y desarrollamos páginas web, sistemas de reservas y software a medida, desde la idea hasta un sitio publicado y funcionando.',
		'studio.name': 'JOM Studio',
		'studio.tagline': 'Desarrollo web, diseño y software a medida.',
		'studio.intro':
			'Diseñamos y desarrollamos páginas web, sistemas de reservas y software a medida, desde la idea hasta un sitio publicado y funcionando.',
		'studio.services.title': 'Servicios',
		'studio.service.1':
			'Páginas web bilingües, también pensadas para turistas extranjeros',
		'studio.service.2': 'Sistemas de reservas y citas',
		'studio.service.3': 'Confirmaciones automáticas por WhatsApp',
		'studio.service.4': 'Paneles de gestión y reportes',
		'studio.service.5': 'Software a medida',
		'studio.warranty.title': 'Garantía',
		'studio.warranty.body':
			'Todos los proyectos incluyen 6 meses de garantía y mantenimiento sin costo: corrección de errores, actualizaciones y cambios menores. Las funciones nuevas se cotizan aparte.',
		'studio.quote.title': 'Cómo cotizamos',
		'studio.quote.body':
			'Cada proyecto se cotiza de forma individual. Cuéntanos qué necesitas y te respondemos pronto.',
		'studio.contact.title': 'Contacto',
		'studio.whatsapp.label': 'Escríbenos por WhatsApp',
		'studio.whatsapp.message':
			'Hola, me gustaría cotizar un proyecto con JOM Studio.',
		'studio.email.label': 'Escríbenos por correo',
		'studio.email.heading': 'Correo',
		'studio.phone.heading': 'WhatsApp',
		'studio.languages.heading': 'Idiomas',
		'studio.languages.value': 'Español / English',
		'seo.title': 'Jeremy Orellana | Desarrollador Full-Stack',
		'seo.description':
			'Desarrollador full-stack en Ecuador. Creo páginas web y aplicaciones a medida, desde la idea hasta su publicación. Disponible para proyectos freelance.',
		'notfound.title': 'Página no encontrada',
		'notfound.body': 'Esta página no existe o cambió de dirección.',
		'notfound.cta': 'Volver al inicio',
	},
} as const

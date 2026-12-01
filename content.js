// ---------- Personal data, interface texts (EN/ES) and CV ----------
const NAME = "Darío Martínez López";

const CONTACT = {
  email: "dario.mart.lop.03@gmail.com",
  linkedin: "https://www.linkedin.com/in/dar%C3%ADo-mart%C3%ADnez-l%C3%B3pez-4a4b48267/",
  github: "https://github.com/SpaceBoyDev",
  itch: "https://spaceboydev.itch.io/",
  location: { en: "Madrid, Spain", es: "Madrid, España" }
};

const UI = {
  en: {
    doc_title: "Darío Martínez López — Portfolio",
    tagline: "Junior Software & Game Developer | 42 Madrid",
    lang_btn: "Español",
    lang_aria: "Cambiar el idioma a español",
    side_menu: "Menu",
    side_profile: "Profile",
    facts_location: "Location",
    facts_studying: "Studying",
    facts_langs: "Languages",
    lang_list: "Spanish, English",
    nav_about: "About me",
    nav_featured: "Selected work",
    nav_games: "Videogames",
    nav_cursus: "42 Cursus",
    nav_cv: "Curriculum",
    nav_portfolio: "Portfolio",
    nav_contact: "Contact",
    about_h: "About me",
    about_p1: "Junior software and game developer with professional experience building commercially released videogames and a current Software Engineering path at 42 Madrid.",
    about_p2: "I enjoy solving technical problems across gameplay, tools and general software. I work comfortably in C, C++ and C#, care about clear code, and value teamwork from the first idea to the finished product.",
    featured_h: "Featured projects",
    games_h: "Videogames",
    games_lead_html: 'Games I have made, also available on <a href="https://spaceboydev.itch.io/" target="_blank" rel="noopener">itch.io</a>. Several of them were made in game jams.',
    cursus_h: "42 Cursus",
    cursus_lead_html: 'Three projects that show how I work close to the system: a shell, a ray tracer and a containerized web infrastructure. <a href="https://github.com/SpaceBoyDev/42" target="_blank" rel="noopener">See the full Cursus on GitHub</a>.',
    loading: "Loading projects...",
    cursus_error_html: 'The project list could not be loaded right now. You can see everything on <a href="https://github.com/SpaceBoyDev/42" target="_blank" rel="noopener">GitHub</a>.',
    view_code: "View code »",
    view_more: "More info »",
    jam_badge: "Game jam",
    team: "Team",
    cv_h: "Curriculum",
    exp_h: "Professional experience",
    edu_h: "Education",
    skills_h: "Skills",
    download_cv: "Download CV (PDF)",
    contact_h: "Contact",
    contact_cta_p: "Interested in working together? I am always happy to talk about games, tools and new opportunities.",
    contact_cta_action: "Send me an email",
    label_email: "Email",
    label_linkedin: "LinkedIn",
    label_github: "GitHub",
    label_itch: "itch.io",
    label_location: "Location",
    close: "Close",
    footer: "Made with plain HTML, CSS and JavaScript."
  },
  es: {
    doc_title: "Darío Martínez López — Portafolio",
    tagline: "Desarrollador de Software y Videojuegos | 42 Madrid",
    lang_btn: "English",
    lang_aria: "Switch the language to English",
    side_menu: "Menú",
    side_profile: "Perfil",
    facts_location: "Ubicación",
    facts_studying: "Estudiando",
    facts_langs: "Idiomas",
    lang_list: "Español, Inglés",
    nav_about: "Sobre mí",
    nav_featured: "Proyectos destacados",
    nav_games: "Videojuegos",
    nav_cursus: "Cursus 42",
    nav_cv: "Currículum",
    nav_portfolio: "Portafolio",
    nav_contact: "Contacto",
    about_h: "Sobre mí",
    about_p1: "Desarrollador junior de software y videojuegos, con experiencia profesional creando videojuegos publicados comercialmente y estudiando Ingeniería de Software en 42 Madrid.",
    about_p2: "Disfruto resolviendo problemas técnicos tanto en gameplay como en herramientas y software general. Trabajo cómodamente con C, C++ y C#, me importa escribir código claro y valoro el trabajo en equipo desde la primera idea hasta el producto final.",
    featured_h: "Proyectos destacados",
    games_h: "Videojuegos",
    games_lead_html: 'Juegos que he hecho, también disponibles en <a href="https://spaceboydev.itch.io/" target="_blank" rel="noopener">itch.io</a>. Varios de ellos se hicieron en game jams.',
    cursus_h: "Cursus 42",
    cursus_lead_html: 'Tres proyectos que muestran cómo trabajo cerca del sistema: un shell, un ray tracer y una infraestructura web en contenedores. <a href="https://github.com/SpaceBoyDev/42" target="_blank" rel="noopener">Ver el Cursus completo en GitHub</a>.',
    loading: "Cargando proyectos...",
    cursus_error_html: 'No se ha podido cargar la lista de proyectos ahora mismo. Puedes verlo todo en <a href="https://github.com/SpaceBoyDev/42" target="_blank" rel="noopener">GitHub</a>.',
    view_code: "Ver código »",
    view_more: "Más información »",
    jam_badge: "Game jam",
    team: "Equipo",
    cv_h: "Currículum",
    exp_h: "Experiencia profesional",
    edu_h: "Educación",
    skills_h: "Habilidades",
    download_cv: "Descargar CV (PDF)",
    contact_h: "Contacto",
    contact_cta_p: "¿Te interesa trabajar conmigo? Siempre estoy encantado de hablar sobre videojuegos, herramientas y nuevas oportunidades.",
    contact_cta_action: "Envíame un email",
    label_email: "Correo",
    label_linkedin: "LinkedIn",
    label_github: "GitHub",
    label_itch: "itch.io",
    label_location: "Ubicación",
    close: "Cerrar",
    footer: "Hecho con HTML, CSS y JavaScript sin frameworks."
  }
};

const CV = {
  experience: [
    {
      role: { en: "Videogame Programmer", es: "Programador de Videojuegos" },
      org: "Blackmouth Games",
      when: { en: "09/2023 – 05/2024", es: "09/2023 – 05/2024" },
      place: { en: "Madrid, Spain", es: "Madrid, España" },
      text: {
        en: "Development of the multiplayer game Domenation in Unreal Engine 4 and 5. Gameplay and UI programming. PC assembly, hardware and software setup.",
        es: "Desarrollo del videojuego multijugador Domenation en Unreal Engine 4 y 5. Programación de gameplay y UI. Montaje de ordenadores, configuración de hardware y software."
      }
    },
    {
      role: { en: "Videogame Programmer (internship)", es: "Programador de Videojuegos (prácticas)" },
      org: "Pendulo Studios",
      when: { en: "05/2023 – 08/2023", es: "05/2023 – 08/2023" },
      place: { en: "Madrid, Spain", es: "Madrid, España" },
      text: {
        en: "Internship in the gameplay programming department, fixing bugs in Tintin Reporter: Cigars of the Pharaoh, using Unreal Engine 4 and the company's internal libraries.",
        es: "Prácticas en el departamento de programación de gameplay y arreglo de bugs en Tintin Reporter: Cigars of the Pharaoh, utilizando Unreal Engine 4 y librerías internas de la empresa."
      }
    }
  ],
  education: [
    {
      role: { en: "Software Engineering", es: "Ingeniería de Software" },
      org: "42 Madrid Fundación Telefónica",
      when: { en: "09/2024 – present", es: "09/2024 – actualidad" },
      place: { en: "Madrid, Spain", es: "Madrid, España" },
      text: {
        en: "Solo and group low-level programming in C and C++ for high-performance projects.",
        es: "Programación en solitario y en grupo a bajo nivel en C y C++ para proyectos de alto rendimiento."
      }
    },
    {
      role: { en: "Master's degree, Videogames and Programming", es: "Máster en Videojuegos y programación" },
      org: "The Core Entertainment Science School",
      when: { en: "10/2022 – 07/2023", es: "10/2022 – 07/2023" },
      place: { en: "Madrid, Spain", es: "Madrid, España" },
      text: {
        en: "Design and programming of 2D and 3D games in Unreal Engine (C++, Blueprints) and Unity (C#). Development of a game as the final master's project.",
        es: "Diseño y programación de videojuegos 2D y 3D en Unreal Engine (C++, Blueprints) y Unity (C#). Desarrollo de un videojuego como TFM."
      }
    },
    {
      role: { en: "Videogame Programming Course with Unity and Unreal", es: "Curso de Programación de Videojuegos con Unity y Unreal" },
      org: "CEI: Centro de Estudios de Innovación",
      when: { en: "06/2022 – 09/2022", es: "06/2022 – 09/2022" },
      place: { en: "Madrid, Spain", es: "Madrid, España" },
      text: {
        en: "Game programming focused on Unity and Unreal Engine, and development of a game as the final project.",
        es: "Programación de videojuegos enfocada en Unity y Unreal Engine y desarrollo de un videojuego como proyecto final."
      }
    }
  ],
  skills: [
    "Unity", "C#", "Git", "Debugging", "Unreal Engine", "C++", "C",
    "Docker", "Docker Compose", "NGINX", "WordPress", "Unix", "Parsing",
    "Shell scripting", "Ray tracing", "MLX42", "Gameplay Programming", "UI/HUD",
    { en: "Documentation", es: "Documentación" },
    "Clean Code", "Visual Studio", "JetBrains Rider"
  ]
};

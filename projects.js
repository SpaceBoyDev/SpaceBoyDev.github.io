// ---------- Settings ----------
const GITHUB_USER = "SpaceBoyDev";
const REPO_42 = "42";   // the repo whose folders become the "42 Cursus" cards

// ---------- Videogames ----------
// Every project has a picture: put it in assets/games/ with the file name used in "cover".
// If the file is missing, the page shows a retro "no image" box instead.
// jam: true  -> shows the "Game jam" badge.
// featured: true -> shows the project at the very top of the page.
//
// media items (shown in the popup, after the cover):
//   { type: "image", src: "assets/games/shot1.png", alt: "description" }
//   { type: "video", src: "assets/games/demo.mp4", poster: "assets/games/cover.png" }
//   { type: "youtube", id: "VIDEO_ID" }   { type: "vimeo", id: "VIDEO_ID" }
const PROJECTS = [
  {
    category: "games",
    jam: true,
    title: "Lend Me a Hand",
    summary: {
      en: "A 2D procedural infinite runner where you reshape the world around Bobi.",
      es: "Un infinite runner 2D procedural en el que transformas el mundo alrededor de Bobi."
    },
    description: {
      en: "Help Bobi keep running through a changing world. Observe, react and interact with the environment in a procedural 2D side-scrolling infinite runner.",
      es: "Ayuda a Bobi a seguir corriendo por un mundo cambiante. Observa, reacciona e interactúa con el entorno en un infinite runner 2D procedural."
    },
    team: "Sristy García Puente, javierpenas, SpaceBoy Dev",
    tags: ["2D", "Infinite runner", "Procedural", "Unity", "C#", "Team project"],
    cover: "https://img.itch.zone/aW1hZ2UvNDk3ODI2My8yOTg5ODEwOS5wbmc=/original/U3fNtd.png",
    links: [{ label: { en: "Play on itch.io", es: "Jugar en itch.io" }, url: "https://xsristyx.itch.io/lend-me-a-hand" }],
    media: [
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDk3ODI2My8yOTg5ODEwOS5wbmc=/original/U3fNtd.png", alt: "Lend Me a Hand gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDk3ODI2My8yOTg1MzE2Mi5wbmc=/original/kyiFli.png", alt: "Lend Me a Hand gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDk3ODI2My8yOTg1MzE2My5wbmc=/original/dsJksi.png", alt: "Lend Me a Hand gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDk3ODI2My8yOTg1MzE2Ni5wbmc=/original/158dyI.png", alt: "Lend Me a Hand gameplay" }
    ],
    featured: false
  },
  {
    category: "games",
    jam: true,
    title: "Línea 0",
    summary: {
      en: "A zero-gravity bus ride through Madrid, with branching routes and hazards.",
      es: "Un viaje en autobús de gravedad cero por Madrid, con rutas ramificadas y peligros."
    },
    description: {
      en: "Drive the first zero-gravity bus and choose which iconic places will become stops on Madrid's new Línea 0.",
      es: "Conduce el primer autobús de gravedad cero y decide qué lugares emblemáticos serán paradas de la nueva Línea 0 de Madrid."
    },
    team: "Karel Paulette Olabuénaga Garzón, SpaceBoy Dev, Jbcser, scandel, daxferab",
    tags: ["3D", "Driving", "Unity", "C#", "Team project"],
    cover: "https://img.itch.zone/aW1nLzI1MTc2MDgwLnBuZw==/original/fCr26F.png",
    links: [{ label: { en: "Play on itch.io", es: "Jugar en itch.io" }, url: "https://lerakarel.itch.io/linea0" }],
    media: [
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDIyMjAwMy8yNTE4NjIxMy5wbmc=/original/6a9jUL.png", alt: "Línea 0 gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDIyMjAwMy8yNTE3NTUwNC5wbmc=/original/J2SW45.png", alt: "Línea 0 gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDIyMjAwMy8yNTE4NjQyMC5wbmc=/original/5NSlvG.png", alt: "Línea 0 gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDIyMjAwMy8yNTE4NjM2Ny5wbmc=/original/QdYGge.png", alt: "Línea 0 gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvNDIyMjAwMy8yNTE4NjM3MC5wbmc=/original/Aq5Xps.png", alt: "Línea 0 gameplay" }
    ],
    featured: true
  },
  {
    category: "games",
    title: "Super Mario Bros. Clone (SFML)",
    summary: { en: "A two-week SFML and C++ recreation of Super Mario Bros. for NES.", es: "Una recreación en SFML y C++ de Super Mario Bros. para NES hecha en dos semanas." },
    description: {
      en: "A platformer made in SFML and C++, recreating the original Super Mario Bros. for NES.",
      es: "Un plataformas hecho en SFML y C++ que recrea el Super Mario Bros. original de NES."
    },
    tags: ["2D", "Platformer", "SFML", "C++"],
    cover: "https://img.itch.zone/aW1hZ2UvMjAzNjc0MC8xMTk3OTk1NC5wbmc=/original/ZifFjx.png",
    links: [{ label: { en: "Play on itch.io", es: "Jugar en itch.io" }, url: "https://spaceboydev.itch.io/super-mario-bros-clone-sfml" }],
    media: [
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvMjAzNjc0MC8xMTk3OTk1NC5wbmc=/original/ZifFjx.png", alt: "Super Mario Bros. Clone gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvMjAzNjc0MC8xMTk3OTk1MC5wbmc=/original/P7bmGo.png", alt: "Super Mario Bros. Clone gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvMjAzNjc0MC8xMTk3OTk1Mi5wbmc=/original/SekatK.png", alt: "Super Mario Bros. Clone gameplay" },
      { type: "image", src: "https://img.itch.zone/aW1hZ2UvMjAzNjc0MC8xMTk3OTk1My5wbmc=/original/FA39Qt.png", alt: "Super Mario Bros. Clone gameplay" }
    ],
    featured: false
  },
];

// ---------- Commercial games (professional work) ----------
const WORK_PROJECTS = [
  {
    title: { en: "Domenation", es: "Domenation" },
    studio: "Blackmouth Games",
    role: { en: "Videogame Programmer", es: "Programador de videojuegos" },
    description: {
      en: "Gameplay and UI programming on this free-to-play multiplayer third-person shooter built in Unreal Engine 5.",
      es: "Programación de gameplay y UI en este shooter multijugador en tercera persona y free-to-play construido en Unreal Engine 5."
    },
    tags: ["Unreal Engine 5", "Gameplay", "UI", "Multiplayer"],
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2360410/header.jpg?t=1747864302",
    url: "https://store.steampowered.com/app/2360410/"
  },
  {
    title: { en: "Tintin Reporter: Cigars of the Pharaoh", es: "Tintín Reporter: Los cigarros del faraón" },
    studio: "Pendulo Studios",
    role: { en: "Gameplay Programmer (internship)", es: "Programador de gameplay (prácticas)" },
    description: {
      en: "Gameplay and Blueprint programming on the narrative adventure: bug fixing, scripting and polish with Unreal Engine 4 and the studio's internal tools.",
      es: "Programación de gameplay y Blueprints en la aventura narrativa: corrección de bugs, scripting y pulido con Unreal Engine 4 y las herramientas internas del estudio."
    },
    tags: ["Unreal Engine 4", "Gameplay", "Scripting", "Blueprints", "Bug fixing"],
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2125090/header.jpg?t=1722245260",
    url: "https://store.steampowered.com/app/2125090/"
  }
];

const CURSUS_PROJECTS = [
  {
    category: "cursus",
    title: "minishell",
    summary: {
      en: "A Unix shell in C with parsing, pipes, redirections and built-ins.",
      es: "Un shell de Unix en C con parseo, pipes, redirecciones y built-ins."
    },
    description: {
      en: "A small Bash-like shell with Readline, quoting, environment expansion, pipelines, heredocs, signals and process management.",
      es: "Un shell similar a Bash con Readline, comillas, expansión de entorno, pipelines, heredocs, señales y gestión de procesos."
    },
    tags: ["C", "Unix", "Shell", "Parsing", "Processes"],
    cover: "https://cdn.simpleicons.org/gnubash/3978B8",
    links: [{ label: { en: "View repository", es: "Ver repositorio" }, url: "https://github.com/SpaceBoyDev/minishell" }],
    media: [
      { type: "image", src: "https://cdn.simpleicons.org/gnubash/3978B8", alt: "GNU Bash logo" },
      { type: "image", src: "assets/minishell-flow.svg?v=40", alt: "minishell pipeline: Readline, lexer, parser and executor" },
      { type: "image", src: "assets/minishell-terminal.svg?v=40", alt: "Terminal session showing pipes, redirections, heredocs, built-ins and exit status" }
    ],
    featured: true
  },
  {
    category: "cursus",
    title: "philosophers",
    summary: {
      en: "The dining philosophers problem solved with threads, mutexes and precise timing.",
      es: "El problema de los filósofos comensales resuelto con hilos, mutexes y una temporización precisa."
    },
    description: {
      en: "A concurrency project built around the dining philosophers problem: one thread per philosopher, shared forks protected with mutexes, and a monitor that detects a philosopher's death and stops the simulation cleanly.",
      es: "Un proyecto de concurrencia basado en el problema de los filósofos comensales: un hilo por filósofo, tenedores compartidos protegidos con mutexes y un monitor que detecta la muerte de un filósofo y detiene la simulación de forma limpia."
    },
    tags: ["C", "Threads", "Mutexes", "Concurrency"],
    cover: "assets/philosophers-cover.svg?v=40",
    links: [{ label: { en: "View repository", es: "Ver repositorio" }, url: "https://github.com/SpaceBoyDev/philosophers" }],
    media: [
      { type: "image", src: "assets/philosophers-cover.svg?v=40", alt: "Diagram of the dining philosophers around a table sharing forks" },
      { type: "image", src: "assets/philosophers-terminal.svg?v=40", alt: "Terminal output of the philosophers simulation and its synchronization primitives" }
    ],
    featured: false
  },
  {
    category: "cursus",
    title: "MiniRT",
    summary: {
      en: "A C ray tracer with real-time camera controls and scene parsing.",
      es: "Un ray tracer en C con controles de cámara en tiempo real y parseo de escenas."
    },
    description: {
      en: "A ray tracer built with MLX42, rendering spheres, planes, cylinders and bonus primitives with ambient, diffuse and point-light shading.",
      es: "Un ray tracer construido con MLX42 que renderiza esferas, planos, cilindros y primitivas bonus con iluminación ambiental, difusa y puntual."
    },
    tags: ["C", "Ray tracing", "3D rendering", "MLX42"],
    cover: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/atom.png",
    links: [{ label: { en: "View repository", es: "Ver repositorio" }, url: "https://github.com/SpaceBoyDev/miniRT" }],
    media: [
      { type: "image", src: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/atom.png", alt: "Atom scene rendered with miniRT" },
      { type: "image", src: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/multiobject.png", alt: "Multi-object scene rendered with miniRT" },
      { type: "image", src: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/room.png", alt: "Room scene rendered with miniRT" },
      { type: "image", src: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/spheres.png", alt: "Spheres scene rendered with miniRT" },
      { type: "image", src: "https://raw.githubusercontent.com/SpaceBoyDev/miniRT/main/minirt.gif", alt: "Animated miniRT demo" }
    ],
    featured: true
  },
  {
    category: "cursus",
    title: "ft_irc",
    summary: {
      en: "An IRC server written in C++ with sockets, channels and the IRC protocol.",
      es: "Un servidor IRC escrito en C++ con sockets, canales y el protocolo IRC."
    },
    description: {
      en: "A multi-client IRC server in C++: non-blocking sockets with poll, connection registration, channels, private messages and operator commands.",
      es: "Un servidor IRC multicliente en C++: sockets no bloqueantes con poll, registro de conexiones, canales, mensajes privados y comandos de operador."
    },
    tags: ["C++", "Sockets", "Networking", "IRC"],
    cover: "assets/ftirc-cover.svg?v=40",
    links: [{ label: { en: "View repository", es: "Ver repositorio" }, url: "https://github.com/daxferab/ircserv" }],
    media: [
      { type: "image", src: "assets/ftirc-cover.svg?v=40", alt: "Architecture diagram of ft_irc: clients, poll-based server and channels" },
      { type: "image", src: "assets/ftirc-terminal.svg?v=40", alt: "IRC client session and server log exchanging NICK, JOIN, PRIVMSG and MODE commands" }
    ],
    featured: true
  },
  {
    category: "cursus",
    title: "Inception",
    summary: {
      en: "A Docker Compose web infrastructure with NGINX, WordPress and MariaDB.",
      es: "Una infraestructura web con Docker Compose, NGINX, WordPress y MariaDB."
    },
    description: {
      en: "A multi-container infrastructure with HTTPS, private networking, persistent volumes and Docker secrets for a WordPress stack.",
      es: "Una infraestructura multicontenedor con HTTPS, red privada, volúmenes persistentes y secretos Docker para una instalación de WordPress."
    },
    tags: ["Docker", "Docker Compose", "NGINX", "MariaDB", "WordPress"],
    cover: "assets/docker-old.svg?v=40",
    links: [{ label: { en: "View repository", es: "Ver repositorio" }, url: "https://github.com/SpaceBoyDev/Inception" }],
    media: [
      { type: "image", src: "assets/docker-old.svg?v=40", alt: "Classic Docker logo" },
      { type: "image", src: "assets/inception-stack.svg?v=40", alt: "Inception architecture: NGINX, WordPress and MariaDB containers with volumes and secrets" }
    ],
    featured: true
  }
];

// ---------- 42 Cursus ----------
// Cards are generated from the folders of your GitHub repo.
// Picture for each card: assets/42/<folder name in lowercase, only letters and numbers>.png
//   e.g. folder "push_swap" -> assets/42/pushswap.png
// If a folder name contains one of these keys (ignoring case, dashes and underscores),
// that description is shown.
const DESCRIPTIONS_42 = {
  libft: { en: "My own C library of general-purpose functions, reused in later projects.", es: "Mi propia librería en C de funciones de propósito general, reutilizada en proyectos posteriores." },
  getnextline: { en: "A function that reads a file descriptor one line at a time.", es: "Una función que lee un descriptor de fichero línea a línea." },
  printf: { en: "A re-implementation of printf with variadic arguments.", es: "Una reimplementación de printf con argumentos variádicos." },
  born2beroot: { en: "Setting up and securing a Linux server in a virtual machine.", es: "Configuración y securización de un servidor Linux en una máquina virtual." },
  pushswap: { en: "Sorting data on two stacks with the fewest possible moves.", es: "Ordenar datos en dos pilas con el menor número posible de movimientos." },
  pipex: { en: "Reproducing shell pipes and redirections in C.", es: "Reproducción de pipes y redirecciones del shell en C." },
  minitalk: { en: "A client and a server exchanging messages with UNIX signals.", es: "Un cliente y un servidor que intercambian mensajes con señales UNIX." },
  solong: { en: "A small 2D game built with a graphics library.", es: "Un pequeño juego 2D hecho con una librería gráfica." },
  fdf: { en: "A wireframe 3D map renderer.", es: "Un renderizador de mapas 3D en malla de alambre." },
  fractol: { en: "An interactive fractal explorer.", es: "Un explorador interactivo de fractales." },
  philo: { en: "The dining philosophers problem, solved with threads and mutexes.", es: "El problema de los filósofos comensales, resuelto con hilos y mutex." },
  minishell: { en: "A simplified Bash: parsing, pipes, redirections and built-ins.", es: "Un Bash simplificado: parseo, pipes, redirecciones y comandos integrados." },
  netpractice: { en: "Designing and debugging TCP/IP networks.", es: "Diseño y depuración de redes TCP/IP." },
  cub3d: { en: "A ray-casting first-person maze, inspired by Wolfenstein 3D.", es: "Un laberinto en primera persona con ray-casting, inspirado en Wolfenstein 3D." },
  minirt: { en: "A ray tracer that renders 3D scenes.", es: "Un ray tracer que renderiza escenas 3D." },
  cpp: { en: "C++ module about object-oriented programming.", es: "Módulo de C++ sobre programación orientada a objetos." },
  inception: { en: "A multi-container web infrastructure with Docker.", es: "Una infraestructura web multicontenedor con Docker." },
  webserv: { en: "An HTTP server written from scratch in C++.", es: "Un servidor HTTP escrito desde cero en C++." },
  ftirc: { en: "An IRC server.", es: "Un servidor IRC." },
  ftransc: { en: "A full web application with real-time features.", es: "Una aplicación web completa con funciones en tiempo real." }
};

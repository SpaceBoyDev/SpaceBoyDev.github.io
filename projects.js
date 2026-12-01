// Edit this file to manage your projects. Order = display order.
// Put images/videos in the assets/ folder and reference them by path.
//
// media items:
//   { type: "image", src: "assets/shot1.jpg", alt: "description" }
//   { type: "video", src: "assets/demo.mp4", poster: "assets/demo-poster.jpg" }   // local file
//   { type: "youtube", id: "VIDEO_ID" }                                           // YouTube embed
//   { type: "vimeo", id: "VIDEO_ID" }                                             // Vimeo embed
//
// featured: true  -> shown in the "Featured projects" section at the top.

const PROJECTS = [
  {
    title: "Project One",
    summary: "One-line description of what it is and why it matters.",
    description: "A longer description: the problem, your role, the approach, the result. Two or three short paragraphs work best.",
    tags: ["Python", "Data", "Web"],
    cover: "assets/project-one-cover.jpg",
    links: [
      { label: "Live demo", url: "https://example.com" },
      { label: "Source code", url: "https://github.com/SpaceBoyDev/project-one" }
    ],
    media: [
      { type: "image", src: "assets/project-one-1.jpg", alt: "Main screen" },
      { type: "youtube", id: "dQw4w9WgXcQ" },
      { type: "image", src: "assets/project-one-2.jpg", alt: "Detail view" }
    ],
    featured: true
  },
  {
    title: "Project Two",
    summary: "Another highlight with a short, concrete summary.",
    description: "Describe what you built and what you learned.",
    tags: ["JavaScript", "Design"],
    cover: "assets/project-two-cover.jpg",
    links: [{ label: "Source code", url: "https://github.com/SpaceBoyDev/project-two" }],
    media: [
      { type: "video", src: "assets/project-two-demo.mp4", poster: "assets/project-two-cover.jpg" }
    ],
    featured: true
  },
  {
    title: "Project Three",
    summary: "A smaller project.",
    description: "Details here.",
    tags: ["Hardware"],
    cover: "assets/project-three-cover.jpg",
    links: [],
    media: [],
    featured: false
  }
];

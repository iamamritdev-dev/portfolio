/**
 * Amrit's Personal Portfolio Data Store
 * Easily edit content here to update the website dynamically.
 */

const portfolioData = {
  personalInfo: {
    name: "Amrit",
    tagline: "Class 12 Science Student | Aspiring Software Engineer",
    headline: "Learning to build useful software.",
    bioShort: "I am a Class 12 science student building web projects and learning programming one step at a time.",
    bioFull: "My goal is to become a software engineer. I am currently focused on HTML, CSS, JavaScript, Python, and C, and I learn best by building small projects.",
    location: "Student Developer",
    email: "iamamrit.dev@gmail.com",
    availability: "Learning and building projects",
    heroBadges: [
      { text: "Web Development", icon: "code-2" },
      { text: "Programming Fundamentals", icon: "terminal" },
      { text: "UI and UX", icon: "figma" },
      { text: "Learning by Building", icon: "book-open" }
    ],
    quickStats: [
      { label: "Current class", value: "Class 12 Science" },
      { label: "Focus", value: "Web development" },
      { label: "Goal", value: "Software engineer" }
    ]
  },

  // Keep direct contact details here. Social profiles are rendered below as icon links.
  socials: [
    {
      platform: "Email",
      icon: "fa-solid fa-envelope",
      url: "mailto:iamamrit.dev@gmail.com",
      label: "iamamrit.dev@gmail.com"
    }
  ],

  // Add your verified profile URLs below. Use visible: true to display a profile before its URL is ready.
  socialProfiles: [
    {
      platform: "GitHub",
      icon: "fa-brands fa-github",
      url: "https://github.com/iamamritdev-dev",
      visible: true
    },
    {
      platform: "Facebook",
      icon: "fa-brands fa-facebook",
      url: "",
      visible: true
    },
    {
      platform: "Instagram",
      icon: "fa-brands fa-instagram",
      url: ""
    },
    {
      platform: "LinkedIn",
      icon: "fa-brands fa-linkedin",
      url: "",
      visible: true
    }
  ],

  skills: [
    {
      category: "Front-end Development",
      icon: "code-2",
      description: "I use these to build responsive websites and interactive browser projects.",
      items: [
        { name: "HTML", level: "95%", percent: 95 },
        { name: "CSS", level: "95%", percent: 95 },
        { name: "JavaScript", level: "70%", percent: 70, featured: true }
      ]
    },
    {
      category: "Programming Fundamentals",
      icon: "terminal",
      description: "I am learning the basics of programming, problem solving, and writing clear code.",
      items: [
        { name: "Dart", level: "60%", percent: 60, featured: true },
        { name: "Python", level: "45%", percent: 45 },
        { name: "C", level: "40%", percent: 40 },
        { name: "Problem solving", level: "60%", percent: 60 }
      ]
    },
    {
      category: "UI and UX",
      icon: "figma",
      description: "I use Figma to plan simple interfaces before building them in code.",
      items: [
        { name: "Figma", level: "80%", percent: 80 },
        { name: "UI design", level: "85%", percent: 85 },
        { name: "UX basics", level: "75%", percent: 75 }
      ]
    }
  ],

  projects: [
    {
      id: "gpa-calculator",
      title: "GPA Calculator",
      category: "web",
      categoryLabel: "Web Project",
      image: "assets/gpap.png",
      visual: "gpa",
      shortDesc: "A simple tool for adding subjects, grades, and calculating an estimated GPA.",
      fullDesc: "A student-focused GPA calculator built to practise form handling, JavaScript logic, and making a clear interface for a useful task.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://neb.amritkc.com.np",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Add subjects and grades",
        "Calculate an estimated GPA",
        "Built with plain JavaScript"
      ]
    },
    {
      id: "javascript-games",
      title: "Flappy Game",
      category: "games",
      categoryLabel: "Games",
      image: "assets/gamex.png",
      visual: "games",
      shortDesc: "A browser-based Flappy Game built to practise animation, events, game logic, and state.",
      fullDesc: "A simple Flappy Game that focuses on keeping the rules clear, responding to user input, and updating the screen as the game changes.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://iamamritdev-dev.github.io/Flappy-Game/",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Practice with click and keyboard events",
        "Simple score and state handling",
        "Responsive browser layout"
      ]
    },
    {
      id: "bubble-game",
      title: "Bubble Game",
      category: "games",
      categoryLabel: "Games",
      image: "assets/bubble.png",
      visual: "games",
      shortDesc: "A fast-paced bubble game built to practise DOM updates, scoring, and timed interactions.",
      fullDesc: "A browser game where the interface updates as the player finds the target bubbles. It was built to practise JavaScript events, timers, and dynamic page updates.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://iamamritdev-dev.github.io/Bubble-game-/",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Dynamic bubble generation",
        "Score and timer handling",
        "Interactive JavaScript gameplay"
      ]
    },
    {
      id: "study-planner",
      title: "Study Planner",
      category: "web",
      categoryLabel: "Web Project",
      visual: "planner",
      shortDesc: "A simple planner for listing study tasks and keeping track of what is done.",
      fullDesc: "A practical front-end project for planning study sessions. It is designed as a small exercise in page layout, form controls, and JavaScript updates.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Add and organise study tasks",
        "Mark tasks as complete",
        "Simple interface with no framework"
      ]
    },
    {
      id: "project-1",
      title: "Serene Canvas UI System",
      category: "design",
      categoryLabel: "Creative & Design",
      image: "assets/project1.png",
      shortDesc: "A soft, human-centric design system featuring pastel gradients, accessible contrast tokens, and glassmorphism elements.",
      fullDesc: "Serene Canvas was born from a desire to create digital interfaces that feel calm, inviting, and uncluttered. It offers reusable component specs, dynamic light/dark theme tokens, and smooth motion guidelines for web applications.",
      technologies: ["Figma", "CSS Custom Properties", "HTML5 Canvas", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Soft rose and champagne color token system",
        "Fully accessible contrast and screen-reader support",
        "Interactive component playground with animated transitions"
      ]
    },
    {
      id: "project-2",
      title: "Insight Modern Analytics Dashboard",
      category: "web",
      categoryLabel: "Web Application",
      image: "assets/project2.png",
      shortDesc: "An elegant web dashboard converting complex metrics into visually soothing charts and customizable summary widgets.",
      fullDesc: "Designed to remove cognitive friction from data analysis, Insight provides modular analytics cards, real-time widget reordering, dynamic dark mode, and ultra-fast page rendering without heavy dependencies.",
      technologies: ["JavaScript (ES6+)", "CSS Grid", "Chart UI", "Local Storage"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Modular card grid with responsive layout breakpoints",
        "Custom SVG charts with smooth hover tooltips",
        "Fast performance with zero external runtime frameworks"
      ]
    },
    {
      id: "project-3",
      title: "Aura Flow Mobile Concept",
      category: "mobile",
      categoryLabel: "Mobile UI/UX",
      image: "assets/project3.png",
      shortDesc: "A minimalist mobile app experience tailored for mindful daily journaling, mood tracking, and creative reflections.",
      fullDesc: "Aura Flow focuses on tactile micro-interactions and soothing visual aesthetics. Users can record thoughts, track creative inspirations, and view personal growth analytics with gentle fluid transitions.",
      technologies: ["Mobile UX", "Figma Prototype", "CSS Animations", "UI Micro-interactions"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
      highlights: [
        "Fluid gesture interactions and smooth cards transition",
        "Thoughtful pastel aesthetic tailored for reflection",
        "Dark mode optimized for comfortable night usage"
      ]
    }
  ],

  journey: [
    {
      year: "2026",
      title: "Class 12 Science",
      category: "education",
      categoryLabel: "Current",
      organization: "School and self-study",
      description: "Balancing science studies with regular practice in web development and programming fundamentals.",
      icon: "graduation-cap"
    },
    {
      year: "Now",
      title: "Building Web Projects",
      category: "projects",
      categoryLabel: "Practice",
      organization: "Personal projects",
      description: "Using HTML, CSS, and JavaScript to learn through calculators, simple games, and other small web projects.",
      icon: "code-2"
    },
    {
      year: "Next",
      title: "Software Engineering",
      category: "goal",
      categoryLabel: "Goal",
      organization: "Future studies and projects",
      description: "My aim is to keep improving my programming skills and work toward a career in software engineering.",
      icon: "rocket"
    }
  ],

  achievements: [
    {
      title: "Creative UI Design Award",
      issuer: "Design Innovation Showcase",
      date: "2025",
      badgeText: "Honorary Award",
      icon: "award",
      description: "Awarded for exceptional visual aesthetic, harmonic color pairing, and intuitive user navigation design."
    },
    {
      title: "Web Performance & Accessibility Certificate",
      issuer: "Frontend Standards Guild",
      date: "2024",
      badgeText: "Certified",
      icon: "check-circle",
      description: "Certified for maintaining 100/100 Lighthouse performance, WCAG contrast compliance, and semantic HTML layout structure."
    },
    {
      title: "Open Source Contributor & Mentor",
      issuer: "Developer Community",
      date: "2024 - Present",
      badgeText: "Community",
      icon: "heart",
      description: "Actively supporting beginner creators with code reviews, UI feedback, and clear documentation templates."
    }
  ],

  exploring: [
    {
      title: "Generative Canvas & Shaders",
      badge: "Creative Tech",
      icon: "sparkles",
      description: "Experimenting with HTML5 canvas, noise algorithms, and soft gradient shader animations for interactive web backdrops."
    },
    {
      title: "Design Systems & Tokens",
      badge: "UI Architecture",
      icon: "layers",
      description: "Studying automated design token transformation pipelines to keep typography, spacing, and color themes perfectly synchronized."
    },
    {
      title: "Inclusive Design & Motion",
      badge: "Accessibility",
      icon: "eye",
      description: "Exploring reduced-motion queries, keyboard navigation patterns, and screen-reader hints to make web art accessible to everyone."
    },
    {
      title: "Typography & Micro-interactions",
      badge: "Visual Polish",
      icon: "type",
      description: "Curating harmonious font pairings, custom line-height rhythm, and tactile button press response animations."
    }
  ]
};

/**
 * Amrit's Portfolio — Content Store
 * ---------------------------------------------------------------
 * Edit the content here to update the website. No framework required.
 *
 * NEBmitra uses assets/NEBmitra.png. To swap the screenshot later,
 * replace that file or update `image` and `imageAlt` in the project below.
 */

const portfolioData = {
  personalInfo: {
    name: "Amrit",
    tagline: "Class 12 Science Student | Aspiring Software Engineer",
    headline: "Learning to build software that solves real problems.",
    bioShort:
      "I am a Class 12 science student building web projects and learning programming one step at a time.",
    bioFull:
      "My goal is to become a software engineer. I am currently focused on React, Next.js, Python, and Dart, and I learn best by building small projects.",
    location: "Student developer",
    email: "iamamrit.dev@gmail.com",
    availability: "Learning and building projects"
  },

  // Direct contact details. Social profile links are rendered separately.
  socials: [
    {
      platform: "Email",
      icon: "envelope",
      url: "mailto:iamamrit.dev@gmail.com",
      label: "iamamrit.dev@gmail.com"
    }
  ],

  // Add a URL to make a profile link active. Profiles without URLs show as "soon".
  socialProfiles: [
    {
      platform: "GitHub",
      icon: "github",
      url: "https://github.com/iamamritdev-dev",
      visible: true
    },
    {
      platform: "Facebook",
      icon: "facebook",
      url: "https://www.facebook.com/share/1DkDzJZraX/",
      visible: true
    },
    {
      platform: "Instagram",
      icon: "instagram",
      url: ""
    },
    {
      platform: "LinkedIn",
      icon: "linkedin",
      url: "",
      visible: true
    }
  ],

  // No proficiency percentages — only technologies and foundations Amrit
  // has explicitly listed or confirmed.
  skills: [
    {
      category: "Frontend Development",
      icon: "layout-template",
      description:
        "Building responsive pages and interactive browser experiences.",
      items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"]
    },
    {
      category: "Programming Languages",
      icon: "braces",
      description:
        "Languages I practise for scripting, logic, and problem solving.",
      items: ["Python", "Dart", "C", "TypeScript"]
    },
    {
      category: "AI & Workflow",
      icon: "sparkles",
      description:
        "AI tools and prompt practices I use to learn, plan, and build faster.",
      items: ["Claude", "Gemini", "ChatGPT", "OpenCode", "Prompt Engineering"]
    },
    {
      category: "Computer Science Basics",
      icon: "network",
      description:
        "Foundations I am learning alongside my web development projects.",
      items: ["Networking", "CS Basics"]
    }
  ],

  projects: [
    {
      id: "nebmitra",
      title: "NEBmitra",
      category: "education",
      categories: ["education", "web"],
      categoryLabel: "Educational Platform",
      image: "assets/NEBmitra.png",
      imageAlt: "Screenshot of the NEBmitra educational platform",
      visual: "nebmitra",
      shortDesc:
        "An educational platform helping Nepali students in Classes 8–12 prepare for examinations with notes, important questions, books, and study resources.",
      fullDesc:
        "NEBmitra is an educational platform designed to help Nepali students in Classes 8–12 prepare for their examinations. It brings study resources, notes, important questions, books, and other learning tools together in one clear, accessible place.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://nebmitra.vercel.app/",
      liveLabel: "Visit Website",
      githubUrl: "",
      featured: true,
      highlights: [
        "Exam preparation resources for Classes 8–12",
        "Notes, important questions, books, and learning tools",
        "Built with Next.js, React, TypeScript, and Tailwind CSS"
      ]
    },
    {
      id: "gpa-calculator",
      title: "GPA Calculator",
      category: "web",
      categoryLabel: "Web Project",
      image: "assets/gpap.webp",
      imageAlt: "Screenshot of the GPA Calculator project",
      visual: "gpa",
      shortDesc:
        "A simple tool for adding subjects, grades, and calculating an estimated GPA.",
      fullDesc:
        "A student-focused GPA calculator built to practise form handling, JavaScript logic, and making a clear interface for a useful task.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://neb.amritkc.com.np",
      githubUrl: "",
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
      image: "assets/gamex.webp",
      imageAlt: "Screenshot of the Flappy Game project",
      visual: "games",
      shortDesc:
        "A browser-based Flappy Game built to practise animation, events, game logic, and state.",
      fullDesc:
        "A simple Flappy Game that focuses on keeping the rules clear, responding to user input, and updating the screen as the game changes.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://iamamritdev-dev.github.io/Flappy-Game/",
      githubUrl: "",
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
      image: "assets/bubble.webp",
      imageAlt: "Screenshot of the Bubble Game project",
      visual: "games",
      shortDesc:
        "A fast-paced bubble game built to practise DOM updates, scoring, and timed interactions.",
      fullDesc:
        "A browser game where the interface updates as the player finds the target bubbles. It was built to practise JavaScript events, timers, and dynamic page updates.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://iamamritdev-dev.github.io/Bubble-game-/",
      githubUrl: "",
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
      shortDesc:
        "A simple planner for listing study tasks and keeping track of what is done.",
      fullDesc:
        "A practical front-end project for planning study sessions. It is designed as a small exercise in page layout, form controls, and JavaScript updates.",
      technologies: ["HTML", "CSS", "JavaScript"],
      liveUrl: "",
      githubUrl: "",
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
      image: "assets/project1.webp",
      imageAlt: "Preview of the Serene Canvas UI System",
      shortDesc:
        "A soft, human-centric design system featuring pastel gradients, accessible contrast tokens, and glassmorphism elements.",
      fullDesc:
        "Serene Canvas was born from a desire to create digital interfaces that feel calm, inviting, and uncluttered. It offers reusable component specs, dynamic light/dark theme tokens, and smooth motion guidelines for web applications.",
      technologies: ["Figma", "CSS Custom Properties", "HTML5 Canvas", "JavaScript"],
      liveUrl: "",
      githubUrl: "",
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
      image: "assets/project2.webp",
      imageAlt: "Preview of the Insight analytics dashboard",
      shortDesc:
        "An elegant web dashboard converting complex metrics into visually soothing charts and customizable summary widgets.",
      fullDesc:
        "Designed to remove cognitive friction from data analysis, Insight provides modular analytics cards, real-time widget reordering, dynamic dark mode, and ultra-fast page rendering without heavy dependencies.",
      technologies: ["JavaScript (ES6+)", "CSS Grid", "Chart UI", "Local Storage"],
      liveUrl: "",
      githubUrl: "",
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
      image: "assets/project3.webp",
      imageAlt: "Preview of the Aura Flow mobile concept",
      shortDesc:
        "A minimalist mobile app experience tailored for mindful daily journaling, mood tracking, and creative reflections.",
      fullDesc:
        "Aura Flow focuses on tactile micro-interactions and soothing visual aesthetics. Users can record thoughts, track creative inspirations, and view personal growth analytics with gentle fluid transitions.",
      technologies: ["Mobile UX", "Figma Prototype", "CSS Animations", "UI Micro-interactions"],
      liveUrl: "",
      githubUrl: "",
      highlights: [
        "Fluid gesture interactions and smooth cards transition",
        "Thoughtful pastel aesthetic tailored for reflection",
        "Dark mode optimized for comfortable night usage"
      ]
    }
  ]
};

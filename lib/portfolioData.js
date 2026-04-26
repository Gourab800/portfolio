export const portfolioData = {
  meta: {
    name: "Gourab",
    title: "Full Stack Developer",
    tagline: "I build modern, scalable and interactive web applications.",
    profileImage: "/images/profile.jpg",
    resumeLink: "/resume.pdf",
  },

  theme: {
    primaryColor: "#6366f1",
    secondaryColor: "#0f172a",
    accentColor: "#22c55e",
    font: "Poppins",
  },

  navbar: [
    { title: "Home", link: "#home" },
    { title: "About", link: "#about" },
    { title: "Projects", link: "#projects" },
    { title: "Skills", link: "#skills" },
    { title: "Contact", link: "#contact" },
  ],

  hero: {
    heading: "Hi, I'm Gourab 👋",
    subheading: "I create interactive web experiences",
    roles: [
      "Full Stack Developer",
      "Problem Solver",
      "Open Source Enthusiast",
      "React Specialist",
    ],
    ctaButtons: [
      { text: "View Projects", link: "#projects", style: "primary" },
      { text: "Download Resume", link: "/resume.pdf", style: "outline" },
    ],
  },

  about: {
    description:
      "I am a passionate developer who loves building full-stack applications using modern technologies like React, Node.js, and MongoDB. I thrive on solving complex problems and delivering elegant, scalable solutions.",
    highlights: [
      "Full Stack Developer",
      "Problem Solver",
      "Open Source Enthusiast",
    ],
    stats: [
      { label: "Projects", value: 12 },
      { label: "Technologies", value: 8 },
      { label: "Experience", value: "1+" },
    ],
  },

  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "React", level: 85 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 78 },
        { name: "MongoDB", level: 82 },
      ],
    },
  ],

  projects: [
    {
      id: "1",
      title: "Food Delivery App",
      description:
        "A Zomato-like full-stack web application with authentication and cart system. Features real-time order tracking and payment integration.",
      image: "/images/project1.png",
      techStack: ["React", "Node.js", "MongoDB"],
      liveLink: "https://example.com",
      githubLink: "https://github.com/yourrepo",
      features: [
        "User authentication (JWT)",
        "Cart & payment system",
        "Responsive UI",
      ],
      category: "Full Stack",
    },
    {
      id: "2",
      title: "YouTube Video Downloader",
      description:
        "Download YouTube videos using backend processing with multiple quality options and format selection.",
      image: "/images/project2.png",
      techStack: ["Node.js", "Express"],
      liveLink: "",
      githubLink: "https://github.com/yourrepo",
      features: [
        "Multiple quality options",
        "Fast processing",
        "CLI interface",
      ],
      category: "Backend",
    },
    {
      id: "3",
      title: "Portfolio Website",
      description:
        "An interactive developer portfolio with 3D animations, particle effects and smooth transitions.",
      image: "/images/project3.png",
      techStack: ["React", "Three.js", "Framer Motion"],
      liveLink: "https://example.com",
      githubLink: "https://github.com/yourrepo",
      features: ["3D animations", "Dark/Light mode", "Custom cursor"],
      category: "Frontend",
    },
  ],

  experience: [
    {
      role: "Frontend Developer",
      company: "Freelance",
      duration: "2024 - Present",
      description:
        "Built responsive and animated web applications for various clients using React, Next.js and modern CSS. Delivered pixel-perfect UI with performance in mind.",
    },
  ],

  contact: {
    email: "gourabgorai459@gmail.com",
    phone: "+91 8317847656",
    location: "India",
    socials: {
      github: "https://github.com/gourab800",
      linkedin: "https://linkedin.com/in/gourab-gorai-812097357",
      twitter: "https://twitter.com/yourhandle",
    },
  },
};

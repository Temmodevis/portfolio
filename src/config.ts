// Site configuration
// Devis Temmo - Full Stack Web Developer Portfolio
// Edit all content below to customize your portfolio

export interface SiteConfig {
  language: string;
  title: string;
  description: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  title: "Devis Temmo | Full Stack Developer",
  description: "Portfolio of Devis Temmo - Computer Science Graduate & Full Stack Web Developer specializing in building complete web applications from frontend to backend.",
};

// Navigation configuration
export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  logo: string;
  links: NavLink[];
  contactLabel: string;
  contactHref: string;
}

export const navigationConfig: NavigationConfig = {
  logo: "Devis Temmo",
  links: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
  ],
  contactLabel: "Hire Me",
  contactHref: "#contact",
};

// Hero section configuration
export interface HeroConfig {
  name: string;
  roles: string[];
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  name: "DEVIS TEMMO",
  roles: ["Full Stack Developer", "Computer Science Graduate", "Frontend Specialist", "Backend Engineer"],
  backgroundImage: "/images/hero-bg.jpg",
};

// About section configuration
export interface AboutStat {
  value: string;
  label: string;
}

export interface AboutImage {
  src: string;
  alt: string;
}

export interface AboutConfig {
  label: string;
  description: string;
  experienceValue: string;
  experienceLabel: string;
  stats: AboutStat[];
  images: AboutImage[];
}

export const aboutConfig: AboutConfig = {
  label: "About Me",
  description: "I'm Devis Temmo, a Full Stack Web Developer skilled in building complete web applications from intuitive frontend interfaces to robust backend systems. I confidently handle both client-side and server-side development, creating responsive user experiences backed by scalable, efficient architectures. I’m passionate about transforming ideas into reliable, real-world digital solutions using modern web technologies and clean, maintainable code.",
  experienceValue: "5+",
  experienceLabel: "Years of\nExperience",
  stats: [
    { value: "80+", label: "Projects Completed" },
    { value: "40+", label: "Happy Clients" },
    { value: "99%", label: "Client Satisfaction" },
  ],
  images: [
    { src: "/images/about-1.jpg", alt: "Coding workspace" },
    { src: "/images/about-2.jpg", alt: "Team collaboration" },
    { src: "/images/about-3.jpg", alt: "Development process" },
    { src: "/images/about-4.jpg", alt: "Modern office" },
  ],
};

// Skills section configuration
export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface SkillsConfig {
  label: string;
  heading: string;
  description: string;
  categories: SkillCategory[];
}

export const skillsConfig: SkillsConfig = {
  label: "Technical Skills",
  heading: "Technologies I Master",
  description: "As a Full Stack Developer, I work with a comprehensive tech stack covering every layer of web development - from responsive frontend interfaces to robust backend systems and databases.",
  categories: [
    {
      category: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Vue.js", "Tailwind CSS", "SASS/SCSS", "Redux", "React Query"]
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "Python", "Django", "PHP", "Laravel", "Java", "Spring Boot", "C#", ".NET Core", "REST APIs", "GraphQL"]
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase", "Prisma ORM", "Sequelize", "Mongoose"]
    },
    {
      category: "DevOps & Tools",
      skills: ["Git & GitHub", "Docker", "Kubernetes", "AWS", "Vercel", "Netlify", "CI/CD", "Linux", "Nginx", "Apache"]
    },
    {
      category: "Testing & QA",
      skills: ["Jest", "Cypress", "Playwright", "Mocha", "Chai", "Unit Testing", "Integration Testing", "E2E Testing"]
    },
    {
      category: "Other",
      skills: ["WebSockets", "JWT Auth", "OAuth 2.0", "Stripe API", "Socket.io", "Webpack", "Vite", "Agile/Scrum"]
    }
  ]
};

// Services section configuration
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  image: string;
}

export interface ServicesConfig {
  label: string;
  heading: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  label: "Services",
  heading: "What I Can Build For You",
  services: [
    {
      iconName: "Layout",
      title: "Frontend Development",
      description: "Building responsive, interactive, and pixel-perfect user interfaces using React, Next.js, Vue, and modern CSS frameworks. SEO-optimized and performance-focused.",
      image: "/images/service-1.jpg",
    },
    {
      iconName: "Server",
      title: "Backend Development",
      description: "Creating robust server-side applications, RESTful APIs, and GraphQL endpoints with Node.js, Python, Java, or PHP. Secure, scalable, and well-documented.",
      image: "/images/service-2.jpg",
    },
    {
      iconName: "Database",
      title: "Database Design",
      description: "Designing efficient database schemas, optimizing queries, and implementing data solutions with PostgreSQL, MongoDB, MySQL, and cloud databases.",
      image: "/images/service-3.jpg",
    },
    {
      iconName: "Globe",
      title: "Full Stack Applications",
      description: "End-to-end web application development from concept to deployment. Complete solutions with authentication, payments, real-time features, and admin dashboards.",
      image: "/images/service-4.jpg",
    },
  ],
};

// Portfolio section configuration
export interface ProjectItem {
  title: string;
  category: string;
  year: string;
  image: string;
  featured?: boolean;
  technologies?: string[];
}

export interface PortfolioCTA {
  label: string;
  heading: string;
  linkText: string;
  linkHref: string;
}

export interface PortfolioConfig {
  label: string;
  heading: string;
  description: string;
  projects: ProjectItem[];
  cta: PortfolioCTA;
  viewAllLabel: string;
}

export const portfolioConfig: PortfolioConfig = {
  label: "Portfolio",
  heading: "Featured Projects",
  description: "A selection of my best work showcasing full-stack development capabilities. Each project demonstrates my ability to build complete, production-ready applications.",
  projects: [
    {
      title: "E-Commerce Platform",
      category: "Full Stack",
      year: "2024",
      image: "/images/portfolio-1.jpg",
      featured: true,
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Redis"]
    },
    {
      title: "Task Management App",
      category: "Full Stack",
      year: "2024",
      image: "/images/portfolio-2.jpg",
      technologies: ["React", "Express", "MongoDB", "Socket.io", "JWT"]
    },
    {
      title: "Real Estate Portal",
      category: "Web Application",
      year: "2023",
      image: "/images/portfolio-3.jpg",
      technologies: ["Vue.js", "Django", "PostgreSQL", "AWS S3"]
    },
    {
      title: "Social Media Dashboard",
      category: "Frontend",
      year: "2023",
      image: "/images/portfolio-4.jpg",
      technologies: ["React", "TypeScript", "Tailwind", "Chart.js"]
    },
    {
      title: "API Gateway Service",
      category: "Backend",
      year: "2023",
      image: "/images/portfolio-5.jpg",
      technologies: ["Node.js", "Express", "Docker", "Kubernetes", "Nginx"]
    },
  ],
  cta: {
    label: "Have a project in mind?",
    heading: "Let's Build Something Amazing Together",
    linkText: "Start Your Project",
    linkHref: "#contact",
  },
  viewAllLabel: "View All Projects",
};

// Testimonials section configuration
export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
  rating: number;
}

export interface TestimonialsConfig {
  label: string;
  heading: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  label: "Testimonials",
  heading: "What Clients Say",
  testimonials: [
    {
      quote: "Devis delivered our e-commerce platform ahead of schedule and exceeded all expectations. His full-stack expertise saved us from hiring multiple developers. The code quality is exceptional.",
      author: "Sarah Mitchell",
      role: "CEO",
      company: "ByteWorks Tech",
      image: "/images/testimonial-1.jpg",
      rating: 5,
    },
    {
      quote: "Working with Devis was a game-changer for our startup. He built our entire MVP from scratch - frontend, backend, and database. Highly skilled and professional.",
      author: "Michael Torres",
      role: "CTO",
      company: "Blue Ridge Digital Solutions LLC",
      image: "/images/testimonial-2.jpg",
      rating: 5,
    },
    {
      quote: "Devis transformed our legacy system into a modern, scalable application. His knowledge of both frontend and backend technologies is impressive. Highly recommended!",
      author: "Emily Chen",
      role: "Product Manager",
      company: "Digital Solutions",
      image: "/images/testimonial-3.jpg",
      rating: 5,
    },
  ],
};

// CTA section configuration
export interface CTAConfig {
  tags: string[];
  heading: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  email: string;
  backgroundImage: string;
}

export const ctaConfig: CTAConfig = {
  tags: ["Full Stack Developer", "CS Graduate", "Available for Hire"],
  heading: "Ready to Build Your Next Project?",
  description: "I'm currently available for freelance projects and full-time opportunities. Whether you need a complete web application, API development, or frontend work, let's discuss how I can help bring your ideas to life.",
  buttonText: "Get In Touch",
  buttonHref: "mailto:devistemmo59@gmail.com",
  email: "devistemmo59@gmail.com",
  backgroundImage: "/images/cta-bg.jpg",
};

// Footer section configuration
export interface FooterLinkColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterConfig {
  logo: string;
  description: string;
  columns: FooterLinkColumn[];
  socialLinks: SocialLink[];
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  newsletterPlaceholder: string;
  copyright: string;
  credit: string;
}

export const footerConfig: FooterConfig = {
  logo: "Devis Temmo",
  description: "Full Stack Web Developer. Building complete web solutions from frontend to backend.",
  columns: [
    {
      title: "Navigation",
      links: [
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Services", href: "#services" },
        { label: "Portfolio", href: "#portfolio" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Frontend Development", href: "#services" },
        { label: "Backend Development", href: "#services" },
        { label: "Full Stack Apps", href: "#services" },
        { label: "Database Design", href: "#services" },
      ],
    },
    {
      title: "Connect",
      links: [
        { label: "LinkedIn", href: "https://linkedin.com/in/devistemmo" },
        { label: "GitHub", href: "https://github.com/Temmodevis" },
        { label: "WhatsApp", href: "https://wa.me/254790214552" },
        { label: "Stack Overflow", href: "https://stackoverflow.com" },
      ],
    },
  ],
  socialLinks: [
    { iconName: "Github", href: "https://github.com/Temmodevis", label: "GitHub" },
    { iconName: "Linkedin", href: "https://linkedin.com/in/devistemmo", label: "LinkedIn" },
   { iconName: "MessageCircle", href: "https://wa.me/254790214552", label: "WhatsApp" },
    { iconName: "Mail", href: "mailto:devistemmo59@gmail.com", label: "Email" },
  ],
  newsletterHeading: "Stay Updated",
  newsletterDescription: "Subscribe to receive updates on new projects and tech articles.",
  newsletterButtonText: "Subscribe",
  newsletterPlaceholder: "Your@gmail.com",
  copyright: "© 2024 Devis Temmo. All rights reserved.",
  credit: "Built with React, TypeScript & Tailwind CSS",
};

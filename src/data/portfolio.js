// Add your own URLs and files here. Empty values hide unavailable links.
// Put your CV in public/ and set cvUrl to its URL, e.g. "/azfar-cv.pdf".
// Set this to false after replacing all example projects, jobs, and quotes.
export const showSampleContent = true;

// Set to true when you're ready to display testimonials again.
export const showTestimonials = false;

export const profile = {
    name: "Azfar Asyraf",
    alias: "Zasha",
    email: "",
    location: "",
    cvUrl: "",
    github: "",
    linkedin: "",
    instagram: "",
    tiktok: "",
};

// Template examples: replace these with your own content.
export const projects = [
    {
        title: "Fintech Dashboard",
        description:
            "A comprehensive financial analytics platform with real-time data visualization, portfolio management, and AI-powered insights.",
        image: "/projects/project1.png",
        tags: ["React", "Typescript", "NodeJS"],
        link: "#",
        github: "#",
    },
    {
        title: "E-Commerce Platform",
        description:
            "A full-featured e-commerce solution with inventory management, payment processing, and analytics dashboard.",
        image: "/projects/project2.png",
        tags: ["Next.js", "Stripe", "PostgreSQL", "Tailwind"],
        link: "#",
        github: "#",
    },
    {
        title: "AI Writing Assistant",
        description:
            "An intelligent writing tool powered by GPT-4, helping users create better content faster.",
        image: "/projects/project3.png",
        tags: ["React", "OpenAI", "Python", "FastAPI"],
        link: "#",
        github: "#",
    },
    {
        title: "Project Management Tool",
        description:
            "A collaborative workspace for teams with real-time updates, task tracking, and integrations.",
        image: "/projects/project4.png",
        tags: ["Next.js", "Socket.io", "MongoDB", "Redis"],
        link: "#",
        github: "#",
    },
];

// Template examples: replace these with your own content.
export const experiences = [
    {
        period: "2022 — Present",
        role: "Senior Frontend Engineer",
        company: "Tech Innovators Inc.",
        description:
            "Leading frontend architecture for a suite of fintech products. Implemented micro-frontend architecture, reduced bundle size by 40%, and mentored a team of 5 developers.",
        technologies: ["React", "TypeScript", "Next.js", "GraphQL"],
        current: true,
    },
    {
        period: "2020 — 2022",
        role: "Frontend Engineer",
        company: "Digital Solutions Co.",
        description:
            "Built and maintained multiple React applications for enterprise clients. Introduced automated testing practices that improved code coverage to 85%.",
        technologies: ["React", "Redux", "Jest", "Cypress"],
        current: false,
    },
    {
        period: "2019 — 2020",
        role: "Junior Developer",
        company: "StartUp Labs",
        description:
            "Contributed to the development of a SaaS platform from MVP to production. Collaborated with designers to implement pixel-perfect UI components.",
        technologies: ["React", "Node.js", "MongoDB", "AWS"],
        current: false,
    },
    {
        period: "2018 — 2019",
        role: "Freelance Developer",
        company: "Self-Employed",
        description:
            "Delivered custom web solutions for small businesses and startups. Built 15+ websites and applications, handling everything from design to deployment.",
        technologies: ["JavaScript", "PHP", "WordPress", "MySQL"],
        current: false,
    },
];

// Template examples: replace these with your own content.
export const testimonials = [
    {
        quote: "Azfar is one of the most talented engineers I've worked with. His attention to detail and ability to translate complex requirements into elegant solutions is remarkable.",
        author: "Sarah Chen",
        role: "CTO, Tech Innovators Inc.",
    },
    {
        quote: "Working with Azfar was a game-changer for our project. He delivered ahead of schedule with code quality that set a new standard for our team.",
        author: "Michael Rodriguez",
        role: "Product Manager, Digital Solutions",
    },
    {
        quote: "Azfar's expertise in React and TypeScript helped us rebuild our entire frontend in record time. His architectural decisions continue to pay dividends.",
        author: "Emily Watson",
        role: "Engineering Lead, StartUp Labs",
    },
    {
        quote: "Not only is Azfar technically brilliant, but he's also a fantastic communicator and team player. He elevated everyone around him.",
        author: "David Kim",
        role: "CEO, Innovation Hub",
    },
];

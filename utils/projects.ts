import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ai-resume-builder",
    logo: "/assets/projects/resume-builder.png",
    title: "AI Resume Builder",
    subtitle: "AI-powered resume creation platform",

    description:
      "An AI-powered Resume Builder built with the MERN stack, enabling users to create, customize, and manage professional resumes using modern templates and AI-enhanced content. Integrated with Google Gemini AI to help users improve resume content and create professional CVs with ease.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Gemini AI",
    ],

    features: [
      "Create professional resumes with an intuitive resume builder.",
      "AI-powered content enhancement using Google Gemini AI.",
      "Multiple modern and professional resume templates.",
      "Edit and customize existing resumes.",
      "Manage work experience, education, and skills.",
      "Public resume sharing functionality.",
      "Download completed resumes.",
      "Responsive user interface for desktop, tablet, and mobile devices.",
      "Centralized state management using Redux Toolkit.",
      "Full-stack MERN architecture with MongoDB database.",
    ],

    liveUrl:
      "https://resume-builder-eight-topaz-53.vercel.app/",

    githubUrl:
      "https://github.com/devwajidpro/Resume-builder",

    featured: true,
  },

  {
    slug: "megablog",
    logo: "/assets/projects/megablog.png",
    title: "MegaBlog",
    subtitle: "Full-stack blogging and content management platform",

    description:
      "MegaBlog is a modern blogging platform built with the MERN stack, allowing users to create, edit, publish, read, and manage blog posts through a clean and user-friendly interface. It integrates Appwrite for backend services and provides an organized content publishing experience with image upload functionality.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Appwrite",
    ],

    features: [
      "Create and publish blog posts.",
      "Edit and update existing blog articles.",
      "Delete blog posts and manage published content.",
      "Upload and manage images for blog posts.",
      "Read and explore published blog articles.",
      "Appwrite integration for backend services.",
      "Modern and responsive blogging interface.",
      "Centralized state management using Redux Toolkit.",
      "Full-stack MERN application architecture.",
      "User-friendly content management experience.",
    ],

    liveUrl:
      "https://appwriteblog-sage-eta.vercel.app/",

    githubUrl:
      "https://github.com/devwajidpro/appwriteblog",

    featured: true,
  },

  {
    slug: "portfolio-website",
    logo: "/assets/projects/portfolio.png",
    title: "Portfolio Website",
    subtitle: "Modern personal portfolio and developer showcase",

    description:
      "A modern and responsive personal portfolio built to showcase my professional experience, technical skills, projects, and development journey as a Full Stack Developer. Developed using Next.js, React, TypeScript, and Tailwind CSS, featuring a premium dark-themed interface, smooth animations, interactive components, and SEO optimization to establish a strong professional online presence.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Geist Font",
      "Lucide Icons",
      "EmailJS",
    ],

    features: [
      "Modern responsive portfolio with a premium dark-themed design.",
      "Professional introduction and developer profile.",
      "Dedicated projects section showcasing development work.",
      "Detailed project pages with technologies and features.",
      "Technical skills and technology stack showcase.",
      "Professional experience and career information.",
      "Contact form integration using EmailJS.",
      "Smooth animations and scroll-based reveal effects using Framer Motion.",
      "Interactive UI components and modern navigation.",
      "SEO-optimized metadata and Open Graph integration.",
      "Structured data and search engine optimization.",
      "Responsive layouts for desktop, tablet, and mobile devices.",
      "Optimized performance, accessibility, and user experience.",
    ],

    liveUrl:
      "https://www.devwajidpro.com",

    githubUrl:
      "https://github.com/devwajidpro/Portfolio-website",

    featured: true,
  },
];

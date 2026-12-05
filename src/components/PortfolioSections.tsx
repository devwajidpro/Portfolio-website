'use client'

import { Code, GraduationCap, Layers } from "lucide-react";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import ProjectCard from "./ProjectCard";
import SkillsCard from "./SkillsCard";
import EducationSection from "./EducationSection";

export default function PortfolioSections() {
    const skills = [
    { title: "HTML5", image: "/Html.svg" },
    { title: "CSS3", image: "/css.svg" },
    { title: "JavaScript", image: "/javascript.svg" },
    { title: "TypeScript", image: "/typescript.png" },
    { title: "Tailwind", image: "/tailwind.svg" },
    { title: "Express.js", image: "/ex.png" },
    { title: "Node.js", image: "/nodejs.svg" },
    { title: "React.js", image: "/reactjs.svg" },
    { title: "Next.js", image: "/nextjs.jpg" },
    { title: "MongoDB", image: "/mongodb.png" },
    { title: "JWT", image: "/json.png" },
    { title: "Docker", image: "/docker.png" },
    ];
    const [activeSection, setActiveSection] = useState("Project")

    const tabs = [
        { id: "Project", label: "Projects", icon: <Code size={18} className="hidden sm:block" /> },
        { id: "Education", label: "Education", icon: <GraduationCap size={20} className="hidden sm:block" /> },
        { id: "Skills", label: "Tech Stack", icon: <Layers size={18} className="hidden sm:block" /> },
    ] as const;

    return (
        <>
        <ScrollReveal delay={0.2} className="mb-8 flex w-full justify-center">
            <div
                role="tablist"
                aria-label="Portfolio sections"
                className="flex w-full max-w-2xl items-stretch gap-1 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-1.5 text-sm"
            >
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={activeSection === tab.id}
                        onClick={() => setActiveSection(tab.id)}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-3 font-medium transition-colors duration-200 ${
                            activeSection === tab.id
                                ? "bg-indigo-600 text-white"
                                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-900/[0.05] dark:hover:bg-white/[0.05] hover:text-zinc-900 dark:hover:text-white"
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>
        </ScrollReveal>

        <div hidden={activeSection !== "Project"}>
            <ScrollReveal
                delay={0.3}
                className="flex flex-wrap justify-center items-stretch w-full mb-3 gap-4"
            >

                <ProjectCard
                image="/MegaBlog.png"
                title="MegaBlog"
                description="A full-stack blogging platform built with React and Appwrite, featuring user authentication, blog creation, and content management."
                demoLink="https://appwriteblog-sage-eta.vercel.app/"
                detail="/project/megablog" />

                <ProjectCard
                image="/AI-Resume-Builder.png"
                title="AI Resume Builder"
                description="An AI-powered resume builder built with the MERN stack, allowing users to create, customize, and share professional resumes."
                demoLink="https://resume-builder-eight-topaz-53.vercel.app/"
                detail='/project/resumebuilder' />



                <ProjectCard
                image="/Portfolio.png"
                title="Portfolio Website"
                description="A personal developer portfolio built with Next.js and TypeScript to showcase projects, technical skills, and web development experience."
                demoLink="https://www.devwajidpro.com"
                detail="/project/portfolio" />
            </ScrollReveal>
        </div>

        <div hidden={activeSection !== "Skills"}>
            <ScrollReveal
                delay={0.3}
                className="flex flex-wrap justify-center items-center w-full mb-3 gap-3"
            >
                { skills.map((skill) => (
                    <SkillsCard key={skill.title} image={skill.image} title={skill.title} />
                ))}
            </ScrollReveal>
        </div>


        <div hidden={activeSection !== "Education"}>
                <ScrollReveal
                delay={0.3}
                className="flex flex-wrap justify-center items-center w-full mb-3 gap-6"
            >
                <EducationSection />
            </ScrollReveal>
        </div>
        </>
    );
}

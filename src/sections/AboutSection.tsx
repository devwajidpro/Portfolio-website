import Button from '@/components/AboutButtons'
import AboutCard from '@/components/AboutCard'
import ScrollReveal from '@/components/ScrollReveal'
import { Code2, Layers, Rocket } from 'lucide-react'
import React from 'react'

const AboutSection = () => {
  return (
    <section
      id="About"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <ScrollReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            About Me
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            I&apos;m <span className="font-medium text-zinc-700 dark:text-zinc-200">Wajid Ali</span>,
            a Full Stack Developer focused on building modern and scalable
            web applications. I work with Next.js, React, JavaScript,
            TypeScript, Node.js, and MongoDB to create responsive user
            experiences, powerful backend systems, and efficient web solutions.
            I enjoy solving problems and continuously improving my development skills.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Button />
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="flex w-full flex-wrap items-stretch justify-center gap-4">
          <AboutCard
            icon={<Code2 />}
            number={3}
            title="PROJECTS COMPLETED"
            description="Innovative web solutions crafted"
          />

          <AboutCard
            icon={<Layers />}
            number={12}
            title="TECHNOLOGIES & SKILLS"
            description="Explore the technologies and tools I work with"
          />

          <AboutCard
            icon={<Rocket />}
            number={2}
            title="YEARS OF EXPERIENCE"
            description="Continuous learning journey"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}

export default AboutSection

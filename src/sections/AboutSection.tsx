import Button from '@/components/AboutButtons'
import AboutCard from '@/components/AboutCard'
import ScrollReveal from '@/components/ScrollReveal'
import { Code2, Layers, Rocket } from 'lucide-react'
import React from 'react'

const AboutSection = () => {
  return (
    <section
      id="About"
      className="scroll-mt-6 border-b border-zinc-200 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[660px] flex-col items-start gap-5 px-6">
        <ScrollReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            About
          </p>
          <h2 className="mt-2 text-[21px] font-bold tracking-tight text-zinc-900 dark:text-white">
            About Me
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="max-w-xl text-[15px] leading-relaxed text-zinc-500">
            I&apos;m <span className="font-medium text-zinc-900 dark:text-white">Wajid Ali</span>,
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

        <ScrollReveal delay={0.3} className="flex w-full flex-col gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-white/10 dark:bg-white/10">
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

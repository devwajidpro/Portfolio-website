import PortfolioSections from "@/components/PortfolioSections";
import ScrollReveal from "@/components/ScrollReveal";

import React from 'react'

const PortfolioSection = () => {
  return (
    <section
      id="Portfolio"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <ScrollReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Portfolio
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Portfolio Showcase
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Explore my web development projects, technical skills, and
            educational background. Discover the technologies I use to
            build modern, responsive, and scalable web applications.
          </p>
        </ScrollReveal>

        <div className="w-full">
          <PortfolioSections />
        </div>
      </div>
    </section>
  )
}

export default PortfolioSection

import PortfolioSections from "@/components/PortfolioSections";
import ScrollReveal from "@/components/ScrollReveal";

import React from 'react'

const PortfolioSection = () => {
  return (
    <section
      id="Portfolio"
      className="scroll-mt-6 border-b border-zinc-200 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[660px] flex-col items-start gap-5 px-6">
        <ScrollReveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            Portfolio
          </p>
          <h2 className="mt-2 text-[21px] font-bold tracking-tight text-zinc-900 dark:text-white">
            Portfolio Showcase
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="max-w-xl text-[15px] leading-relaxed text-zinc-500">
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

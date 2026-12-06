import Button from "@/components/HomeButtons";
import ScrollReveal from "@/components/ScrollReveal";
import SocialMediaIcons from "@/components/SocialMediaIcons";

export default function HomeSection() {
  const skills = [
    "Next.js",
    "React.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "MongoDB",
  ];
  return (
    <section
      id="Home"
      className="scroll-mt-6 border-b border-zinc-200 py-16 dark:border-white/10 sm:py-20"
    >
      <div className="mx-auto flex w-full max-w-[660px] flex-col items-start gap-5 px-6">
        {/* Avatar — initials only; no photo asset exists in the repo. */}
        <ScrollReveal>
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-lg font-bold text-white dark:bg-white dark:text-zinc-900"
            >
              WA
            </span>
            <div>
              <p className="text-sm text-zinc-500">Wajid Ali</p>
              <p className="text-sm text-zinc-500">Full Stack Developer</p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="text-[32px] font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Wajid Ali - Full Stack Developer
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="max-w-xl text-[15px] leading-relaxed text-zinc-500 sm:text-base">
            I&apos;m Wajid Ali, a Full Stack Developer specializing in Next.js,
            React, JavaScript, and Node.js. I build modern, responsive,
            and scalable web applications with clean code and user-focused experiences.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-zinc-200 bg-zinc-900/[0.03] px-3 py-1 text-[13px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <Button />
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <SocialMediaIcons />
        </ScrollReveal>
      </div>
    </section>
  );
}

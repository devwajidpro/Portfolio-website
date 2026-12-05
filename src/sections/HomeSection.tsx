import Badge from "@/components/Badge";
import Button from "@/components/HomeButtons";
import ScrollReveal from "@/components/ScrollReveal";
import SocialMediaIcons from "@/components/SocialMediaIcons";
import TypingText from "@/components/TypingText";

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
      className="scroll-mt-24 py-24 sm:py-32"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6">
        <ScrollReveal>
          <Badge />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <p className="text-base font-medium text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Hi, I&apos;m
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
            Wajid Ali <span className="text-indigo-600 dark:text-indigo-400">- Full Stack Developer</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <TypingText />
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            I&apos;m Wajid Ali, a Full Stack Developer specializing in Next.js,
            React, JavaScript, and Node.js. I build modern, responsive,
            and scalable web applications with clean code and user-focused experiences.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-4 py-2 text-sm text-zinc-600 dark:text-zinc-300"
              >
                {skill}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <Button />
        </ScrollReveal>

        <ScrollReveal delay={0.6}>
          <SocialMediaIcons />
        </ScrollReveal>
      </div>
    </section>
  );
}

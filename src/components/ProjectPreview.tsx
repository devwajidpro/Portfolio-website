import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Code2,
  Layers,
  ExternalLink,
  Star,
  Box
} from "lucide-react";

import { FaGithub } from "react-icons/fa6";
import Image from "next/image";


interface featureInterface {
  icon: string,
  title: string,
  description: string
}


interface ProjectPreviewPorps {
    name: string,
    description: string,
    NoOfTechnologies: number,
    NoOfFeatures: number,
    liveDemo: string,
    github: string,
    technologies: string[]
    image: string,
    features: featureInterface[]
}


export default function ProjectPreview({name, description, NoOfTechnologies, NoOfFeatures, liveDemo, github, technologies, image, features}: ProjectPreviewPorps) {
  // Unique structured data for this project page. The site-wide Person
  // schema in the root layout is the same on every page, so each project
  // page also carries its own description here instead of repeating it.
  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: liveDemo,
    applicationCategory: "WebApplication",
    author: {
      "@type": "Person",
      "@id": "https://www.devwajidpro.com/#person",
      name: "Wajid Ali",
    },
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-zinc-900 dark:bg-[#0a0a0a] dark:text-white">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-[660px] px-6 py-10 sm:py-14">

        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">

          <Link
            href="/#Portfolio"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
            Back
          </Link>

          <Link
            href="/#Portfolio"
            className="text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            Projects
          </Link>

          <ChevronRight size={16} className="text-zinc-400" />

          <span className="text-zinc-900 dark:text-white">{name}</span>
        </div>

        {/* Project Title — the only h1 on this page */}
        <h1 className="text-[32px] font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {name}
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-500">
          {description}
        </p>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-white/10 dark:bg-white/10">

          <div className="flex items-center gap-3 bg-[#f5f5f5] p-4 dark:bg-[#171717]">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-900/[0.06] text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300">
              <Code2 size={20} />
            </div>

            <div>
              <p className="text-xl font-bold text-zinc-900 dark:text-white">{NoOfTechnologies}</p>
              <p className="text-[13px] text-zinc-500">
                Total Technology
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-[#f5f5f5] p-4 dark:bg-[#171717]">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-900/[0.06] text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300">
              <Layers size={20} />
            </div>

            <div>
              <p className="text-xl font-bold text-zinc-900 dark:text-white">{NoOfFeatures}</p>
              <p className="text-[13px] text-zinc-500">
                Key Features
              </p>
            </div>
          </div>

        </div>

        {/* Project Links — plain text links */}
        <div className="mt-8 flex flex-wrap items-center gap-6">

          <a
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-zinc-900 transition-colors duration-200 hover:text-zinc-500 dark:text-white dark:hover:text-zinc-400"
          >
            <ExternalLink size={16} />
            Live Demo
          </a>

          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <FaGithub size={16} />
            Github
          </a>

        </div>

        {/* Project Preview */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-[#f5f5f5] p-3 dark:bg-[#171717]">

          <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">

            <Image
            src={image}
            alt={name}
            fill
            priority
            className="object-cover"
            />

          </div>

        </div>

        {/* Technologies */}
        <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-white/10">

          <h2 className="mb-4 flex items-center gap-2 text-[21px] font-bold tracking-tight text-zinc-900 dark:text-white">
            <Code2 className="text-zinc-500" size={20} />
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-2">

            {technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#f5f5f5] px-3 py-1.5 text-[13px] font-medium text-zinc-600 dark:border-white/10 dark:bg-[#171717] dark:text-zinc-300"
              >
                <Box size={13} className="text-zinc-500" />
                {tech}
              </span>
            ))}

          </div>
        </div>

        {/* Key Features */}
        <div className="mt-10 border-t border-zinc-200 pt-8 dark:border-white/10">

          <h2 className="mb-6 flex items-center gap-2 text-[21px] font-bold tracking-tight text-zinc-900 dark:text-white">
            <Star size={20} className="text-zinc-500" />
            Key Features
          </h2>

          <ul className="space-y-5">
          {features.map((feature) => (
            <li key={feature.title} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />

              <p className="text-[15px] leading-relaxed text-zinc-500">
                <span className="mr-1 font-medium text-zinc-900 dark:text-white">
                  {feature.icon} {feature.title}
                </span>
                – {feature.description}
              </p>
            </li>
          ))}
          </ul>

        </div>

      </div>
    </main>
  );
}

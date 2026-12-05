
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
    <main className="min-h-screen bg-white dark:bg-[#09090b] text-zinc-900 dark:text-white">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14">

        {/* Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm">

          <Link
            href="/#Portfolio"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-4 py-2.5 text-zinc-700 dark:text-zinc-200 transition-colors hover:border-indigo-500/40 hover:text-zinc-900 dark:hover:text-white"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <Link
            href="/#Portfolio"
            className="text-zinc-600 dark:text-zinc-400 transition hover:text-indigo-700 dark:hover:text-indigo-300"
          >
            Projects
          </Link>

          <ChevronRight size={16} className="text-zinc-600" />

          <span className="text-zinc-900 dark:text-white">{name}</span>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT COLUMN */}
          <div>

            {/* Project Title — the only h1 on this page */}
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
              {name}
            </h1>

            <div className="mt-6 h-1 w-24 rounded-full bg-indigo-600" />

            {/* Description */}
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {description}
            </p>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.02] dark:bg-white/[0.02] p-4">

              <div className="flex items-center gap-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Code2 size={22} />
                </div>

                <div>
                  <p className="text-2xl font-bold text-zinc-900 dark:text-white">{NoOfTechnologies}</p>
                  <p className="text-sm text-zinc-500">
                    Total Technology
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Layers size={22} />
                </div>

                <div>
                  <p className="text-2xl font-bold text-zinc-900 dark:text-white">{NoOfFeatures}</p>
                  <p className="text-sm text-zinc-500">
                    Key Features
                  </p>
                </div>
              </div>

            </div>

            {/* Project Links */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href={liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white transition-colors duration-200 hover:bg-indigo-500"
              >
                <ExternalLink size={20} />
                Live Demo
              </a>

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-6 py-3.5 text-base font-semibold text-zinc-700 dark:text-zinc-200 transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 hover:bg-zinc-900/[0.06] dark:bg-white/[0.06]"
              >
                <FaGithub size={20} />
                Github
              </a>

            </div>

            {/* Technologies */}
            <div className="mt-10">

              <h2 className="mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <Code2 className="text-indigo-600 dark:text-indigo-400" size={22} />
                Technologies Used
              </h2>

              <div className="flex flex-wrap gap-2">

                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300"
                  >
                    <Box size={15} className="text-indigo-600 dark:text-indigo-400" />
                    {tech}
                  </span>
                ))}

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-10">

            {/* Project Preview */}
            <div className="group overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.02] dark:bg-white/[0.02] p-3">

              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-900">

                <Image
                src={image}
                alt={name}
                fill
                priority
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />

              </div>

            </div>

            {/* Key Features */}
            <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.02] dark:bg-white/[0.02] p-6 sm:p-8">

              <h2 className="mb-8 flex items-center gap-3 text-xl font-bold tracking-tight text-zinc-900 dark:text-white">
                <Star size={22} className="text-indigo-600 dark:text-indigo-400" />
                Key Features
              </h2>

              <ul className="space-y-6">
              {features.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />

                  <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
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
        </div>
      </div>
    </main>
  );
}

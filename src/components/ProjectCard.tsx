
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  demoLink: string;
  detail: string;
}

export default function ProjectCard({
  image,
  title,
  description,
  demoLink,
  detail,
}: ProjectCardProps) {
  return (
    <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors duration-200 hover:border-indigo-500/40 sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]">

      <Image
        className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        src={image}
        alt={`${title} web application project preview`}
        width={600}
        height={400}
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight text-white">
          {title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
          <a
            href={demoLink}
            aria-label={`View ${title} live demo`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors duration-200 hover:text-indigo-300"
          >
            Live Demo
            <SquareArrowOutUpRight size={15} />
          </a>

          <Link
            href={detail}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-zinc-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          >
            Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

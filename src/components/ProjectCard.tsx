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
    <article className="group flex w-full flex-col rounded-2xl bg-[#f5f5f5] p-5 transition-colors duration-200 hover:bg-zinc-200/60 dark:bg-[#171717] dark:hover:bg-[#1c1c1c] sm:w-[calc(50%-0.375rem)]">

      <div className="flex items-start gap-3">
        <Image
          className="h-12 w-12 shrink-0 rounded-lg object-cover"
          src={image}
          alt={`${title} web application project preview`}
          width={48}
          height={48}
        />
        <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
          {title}
        </h3>
      </div>

      <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-500">
        {description}
      </p>

      <div className="mt-4 flex items-center gap-5 border-t border-zinc-200 pt-4 dark:border-white/10">
        <a
          href={demoLink}
          aria-label={`View ${title} live demo`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-zinc-900 transition-colors duration-200 hover:text-zinc-500 dark:text-white dark:hover:text-zinc-400"
        >
          Live Demo
          <SquareArrowOutUpRight size={14} />
        </a>

        <Link
          href={detail}
          className="inline-flex items-center gap-1 text-sm text-zinc-500 transition-colors duration-200 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          Details
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}

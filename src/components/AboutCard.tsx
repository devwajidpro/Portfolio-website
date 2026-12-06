import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import React from "react";

interface StatsCardProps {
  icon?: React.ReactNode;
  number: number | string;
  title: string;
  description: string;
}

const StatsCard = ({
  icon ,
  number,
  title,
  description,
}: StatsCardProps) => {
  return (
    <div className="group flex w-full items-center gap-4 bg-[#f5f5f5] p-5 transition-colors duration-200 hover:bg-zinc-200/60 dark:bg-[#171717] dark:hover:bg-[#1c1c1c]">

      {/* Icon */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zinc-900/[0.06] text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-300 [&>svg]:h-5 [&>svg]:w-5">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <span className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {number}
          </span>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            {title}
          </h3>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {description}
        </p>
      </div>

      {/* Arrow */}
      <Link
        href="#Portfolio"
        aria-label="View portfolio projects"
        className="shrink-0 text-zinc-400 transition-colors duration-200 group-hover:text-zinc-900 dark:group-hover:text-white"
      >
        <ArrowUpRight size={18} />
      </Link>
    </div>
  );
};

export default StatsCard;

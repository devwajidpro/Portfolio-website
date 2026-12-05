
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
    <div className="group w-full rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-5 transition-colors duration-200 hover:border-indigo-500/40 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)]">

      {/* Top Section */}
      <div className="flex items-center justify-between">

        {/* Icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 [&>svg]:h-6 [&>svg]:w-6">
          {icon}
        </div>

        {/* Number */}
        <span className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {number}
        </span>

      </div>

      {/* Bottom Section */}
      <div className="mt-5 space-y-2">

        <h3 className="text-sm font-semibold tracking-wide text-zinc-700 dark:text-zinc-200 text-left">
          {title}
        </h3>

        <div className="flex items-center justify-between gap-3">

          <p className="text-sm text-zinc-500 text-left">
            {description}
          </p>

          {/* Arrow */}
          <Link
            href="#Portfolio"
            aria-label="View portfolio projects"
            className="shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
          >
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default StatsCard;


import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
  Award,
} from "lucide-react";

const education = [
  {
    degree: "BS Computer Science",
    short: "BSCS",
    institute: "Government College University Faisalabad",
    duration: "2025 – Present",
    location: "Pakistan",
    description:
      "Currently pursuing a Bachelor's degree in Computer Science, with an interest in software engineering, web development, and emerging technologies.",
    icon: GraduationCap,
    current: true,
  },
  {
    degree: "Intermediate",
    short: "FSc",
    institute: "Superior College, Sheikhupura",
    duration: "2023 – 2025",
    location: "Pakistan",
    description:
      "Completed intermediate education with a focus on Chemistry, Physics, and Biology.",
    icon: BookOpen,
    current: false,
  },
  {
    degree: "Matriculation",
    short: "Science",
    institute: "Quaid Public School",
    duration: "2021 – 2023",
    location: "Pakistan",
    description:
      "Completed secondary education with a foundation in science and core academic subjects.",
    icon: Award,
    current: false,
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">

        {/* Timeline */}
        <div className="relative ml-2 border-l border-zinc-200 dark:border-white/10 sm:ml-3">

          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.degree}
                className="group relative pb-12 pl-8 last:pb-0 sm:pl-12"
              >
                {/* Timeline Marker */}
                <div
                  className={`absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full border ${
                    item.current
                      ? "border-indigo-400 bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                      : "border-zinc-300 dark:border-white/15 bg-zinc-100 dark:bg-[#111113] text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  <Icon size={15} />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-5 text-left transition-colors duration-200 hover:border-indigo-500/40 sm:p-7">

                  {/* Top Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <span className="text-xs font-medium tracking-wide text-zinc-500">
                      {String(index + 1).padStart(2, "0")} / EDUCATION
                    </span>

                    {item.current && (
                      <span className="flex items-center gap-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                        Currently Studying
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <div className="mt-5">
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                      {item.degree}
                      <span className="ml-2 text-base font-normal text-zinc-500">
                        ({item.short})
                      </span>
                    </h3>

                    <p className="mt-2 text-sm font-medium text-indigo-700 dark:text-indigo-300 sm:text-base">
                      {item.institute}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} className="text-zinc-500" />
                      {item.duration}
                    </span>

                    <span className="flex items-center gap-2">
                      <MapPin size={15} className="text-zinc-500" />
                      {item.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

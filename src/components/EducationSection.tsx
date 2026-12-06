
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
    <section id="education">
      {/* Flat list — hairline separation, no boxed cards. */}
      <div className="relative ml-1 border-l border-zinc-200 dark:border-white/10">

        {education.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.degree}
              className="relative border-b border-zinc-200 pb-6 pl-6 pt-6 first:pt-0 last:border-b-0 last:pb-0 dark:border-white/10"
            >
              {/* Timeline Marker */}
              <div className="absolute -left-[15px] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-[#fafafa] text-zinc-500 first:top-0 dark:border-white/10 dark:bg-[#0a0a0a] dark:text-zinc-400">
                <Icon size={14} />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                  {item.degree}
                  <span className="ml-2 text-sm font-normal text-zinc-500">
                    ({item.short})
                  </span>
                </h3>

                {item.current && (
                  <span className="flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
                    Currently Studying
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                {item.institute}
              </p>

              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={13} />
                  {item.duration}
                </span>

                <span className="flex items-center gap-1.5">
                  <MapPin size={13} />
                  {item.location}
                </span>
              </div>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-500">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import Image from "next/image";

interface SkillCardProps  {
    image: string,
    title: string,
}


export default function SkillsCard({image, title}: SkillCardProps) {
    return (
        <div className="group relative w-[calc(50%-0.75rem)] rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-900/[0.03] dark:bg-white/[0.03] p-4 transition-colors duration-200 hover:border-indigo-500/40 sm:w-[calc(25%-0.75rem)] lg:w-[calc(16.666%-0.75rem)]">
            <Image className="mx-auto max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" src={image} alt={title} width={64} height={64}/>
            <p className="mt-4 text-center text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                {title}
            </p>
        </div>
    );
};

import Image from "next/image";

interface SkillCardProps  {
    image: string,
    title: string,
}


export default function SkillsCard({image, title}: SkillCardProps) {
    return (
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-[#f5f5f5] px-3 py-1.5 transition-colors duration-200 hover:border-zinc-300 dark:border-white/10 dark:bg-[#171717] dark:hover:border-white/20">
            <Image className="h-5 w-5 object-contain" src={image} alt="" width={20} height={20}/>
            <p className="text-[13px] font-medium text-zinc-700 dark:text-zinc-200">
                {title}
            </p>
        </div>
    );
};

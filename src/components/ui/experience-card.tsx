
import type { Experience } from "@/types/portfolio";

interface ExperienceCardProps {
    experience: Experience;
}

export default function ExperienceCard({
    experience,
}: ExperienceCardProps) {
    return (
        <article className="relative border-l border-violet-400/40 pb-10 pl-8 last:pb-0">
            <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-violet-400" />

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm text-violet-400">
                    {experience.startDate} – {experience.endDate}
                </span>

                <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-300">
                    {experience.employmentType}
                </span>
            </div>

            <h3 className="text-xl font-bold text-white">
                {experience.role}
            </h3>

            <p className="mt-1 font-medium text-zinc-400">
                {experience.company}
            </p>

            <p className="mt-4 leading-7 text-zinc-400">
                {experience.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
                {experience.technologies.map((technology) => (
                    <span
                        key={technology}
                        className="rounded-md bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                    >
                        {technology}
                    </span>
                ))}
            </div>
        </article>
    );
}

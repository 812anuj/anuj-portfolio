import { Skill } from "@/types/portfolio";

interface SkillCardProps {
    skill: Skill
}

export default function SkillCard({ skill }: SkillCardProps) {
    return (
        <div className="group rounded-xl border border-white/10 bg-zinc-900 p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50">

            <h3 className="font-semibold text-white transition group-hover:text-violet-400">
                {skill.name}
            </h3>

            {skill.description && (
                <p className="mt-2 text-sm text-zinc-500">
                    {skill.description}
                </p>
            )}

        </div>
    );
}  
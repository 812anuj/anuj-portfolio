import { skills } from "@/data/skills";
import type { SkillCategory } from "@/types/portfolio";

import SkillCard from "@/components/ui/skill-card";

const categories: SkillCategory[] = [
    "Languages",
    "Frontend",
    "Backend",
    "AI & Data",
    "Tools & Databases",
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="bg-[#09090b] px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    My Expertise
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    Technical <span className="text-violet-400">Skills.</span>
                </h2>

                <p className="mb-14 max-w-2xl leading-8 text-zinc-400">
                    Technologies and tools I use to build
                    applications, develop AI solutions,
                    and solve real-world problems.
                </p>

                <div className="space-y-12">

                    {categories.map((category) => {

                        const categorySkills = skills.filter(
                            (skill) => skill.category === category
                        );

                        return (
                            <div key={category}>

                                <h3 className="mb-5 text-xl font-semibold text-white">
                                    {category}
                                </h3>

                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                                    {categorySkills.map((skill) => (
                                        <SkillCard
                                            key={skill.name}
                                            skill={skill}
                                        />
                                    ))}
                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

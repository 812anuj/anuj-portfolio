import { experiences } from "@/data/experience";
import ExperienceCard from "@/components/ui/experience-card";

export default function ExperienceSection() {
    return (
        <section
            id="experience"
            className="bg-[#09090b] px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    My Journey
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    Work <span className="text-violet-400">Experience.</span>
                </h2>

                <p className="mb-14 max-w-2xl leading-8 text-zinc-400">
                    My professional journey, internships,
                    and practical development experience.
                </p>

                <div className="max-w-3xl">
                    {experiences.map((experience) => (
                        <ExperienceCard
                            key={experience.id}
                            experience={experience}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/project-card";

export default function Projects() {
    return (
        <section id="projects" className="bg-[#09090b] px-6 py-24">
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    My Work
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    Featured <span className="text-violet-400">Projects.</span>
                </h2>

                <p className="mb-14 max-w-2xl leading-8 text-zinc-400">
                    A selection of applications and AI solutions
                    I have developed while learning and building
                    real-world projects.
                </p>

                <div className="grid gap-6 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
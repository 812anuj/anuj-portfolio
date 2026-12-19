import Link from "next/link";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="group rounded-2xl border border-white/10 bg-zinc-900 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/50">

            <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-medium text-violet-400">
                    {project.category}
                </span>

                {project.featured && (
                    <span className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-300">
                        Featured
                    </span>
                )}
            </div>

            <h3 className="mb-3 text-xl font-bold text-white">
                {project.title}
            </h3>

            <p className="mb-6 leading-7 text-zinc-400">
                {project.description}
            </p>

            <div className="mb-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                    <span
                        key={technology}
                        className="rounded-md bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                    >
                        {technology}
                    </span>
                ))}
            </div>

            <div className="flex gap-5 text-sm font-medium">
                <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-violet-400"
                >
                    GitHub ↗
                </Link>

                {project.liveUrl && (
                    <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white hover:text-violet-400"
                    >
                        Live Demo ↗
                    </Link>
                )}
            </div>
        </article>
    );
}
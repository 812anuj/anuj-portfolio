import { certifications } from "@/data/certifications";
import CertificationCard from "@/components/ui/certification-card";

export default function Certifications() {
    return (
        <section
            id="certifications"
            className="bg-[#09090b] px-6 py-24"
        >
            <div className="mx-auto max-w-7xl">

                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
                    Achievements
                </p>

                <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
                    My <span className="text-violet-400">Certifications.</span>
                </h2>

                <p className="mb-14 max-w-2xl leading-8 text-zinc-400">
                    Professional certifications and courses
                    that reflect my continuous learning
                    and technical development.
                </p>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {certifications.map((certification) => (
                        <CertificationCard
                            key={certification.id}
                            certification={certification}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}
import Link from "next/link";
import type { Certification } from "@/types/portfolio";

interface CertificationCardProps {
    certification: Certification;
}

export default function CertificationCard({
    certification,
}: CertificationCardProps) {
    return (
        <article className="rounded-xl border border-white/10 bg-zinc-900 p-6 transition duration-300 hover:border-violet-400/50">

            <div className="mb-4 flex items-center justify-between">
                <span className="text-2xl">🏆</span>

                <span className="text-xs text-zinc-500">
                    {certification.issuedDate}
                </span>
            </div>

            <h3 className="mb-2 text-lg font-semibold text-white">
                {certification.name}
            </h3>

            <p className="mb-5 text-sm text-zinc-400">
                {certification.issuer}
            </p>

            {certification.credentialId && (
                <p className="mb-3 text-xs text-zinc-500">
                    Credential ID: {certification.credentialId}
                </p>
            )}

            {certification.credentialUrl && (
                <Link
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-violet-400 hover:text-violet-300"
                >
                    View Certificate ↗
                </Link>
            )}
        </article>
    );
}
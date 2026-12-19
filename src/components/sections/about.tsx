import { aboutStats } from "@/data/about";

export default function About() {
  return (
    <section id="about" className="bg-[#0c0c10] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
          About Me
        </p>

        <h2 className="mb-12 text-4xl font-bold text-white md:text-5xl">
          A little about <span className="text-violet-400">myself.</span>
        </h2>

        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-5 text-2xl font-semibold text-white">
              Building intelligent digital experiences.
            </h3>

            <p className="mb-5 leading-8 text-zinc-400">
              I&apos;m Anuj Mendhe, a Computer Engineering graduate passionate about
              software development and artificial intelligence.
            </p>

            <p className="mb-5 leading-8 text-zinc-400">
              I enjoy building practical applications using Python, Next.js,
              FastAPI, and modern AI technologies. My interests include Large
              Language Models, Retrieval-Augmented Generation, and Agentic AI
              systems.
            </p>

            <p className="leading-8 text-zinc-400">
              My goal is to develop scalable, intelligent applications that
              solve real-world problems.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {aboutStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-zinc-900 p-7"
              >
                <h3 className="text-3xl font-bold text-violet-400">
                  {stat.value}
                </h3>

                <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

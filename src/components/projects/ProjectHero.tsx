import { projects } from "@/data/projects";

type Project = (typeof projects)[number];

interface Props {
    project: Project;
}

export default function ProjectHero({ project }: Props) {
    return (
        <section className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.22),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(147,51,234,0.18),transparent_35%)]" />

            <div className="relative grid gap-8 p-8 lg:grid-cols-[1fr_520px] lg:p-10">
                <div>
                    <div className="flex flex-wrap gap-3">
                        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                            {project.status}
                        </span>

                        <span className="rounded-full border border-zinc-700 bg-zinc-900/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                            {project.category}
                        </span>
                    </div>

                    <h1 className="mt-8 text-5xl font-black tracking-tight text-white md:text-7xl">
                        {project.title}
                    </h1>

                    <p className="mt-5 text-2xl font-medium text-zinc-300">
                        {project.subtitle}
                    </p>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                        {project.overview}
                    </p>

                    <div className="mt-8 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full border border-zinc-700 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <a
                            href={project.github}
                            target="_blank"
                            className="rounded-2xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
                        >
                            GitHub Repository
                        </a>

                        <a
                            href={`${project.github}#readme`}
                            target="_blank"
                            className="rounded-2xl border border-zinc-700 px-6 py-3 font-semibold text-zinc-300 transition hover:border-blue-500 hover:text-white"
                        >
                            View README
                        </a>
                    </div>
                </div>

                <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-black/40 shadow-2xl">
                    <img
                        src={project.heroImage}
                        alt={project.title}
                        className="aspect-video h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

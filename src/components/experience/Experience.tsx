import { experiences } from "@/data/experience";
import Section from "../layout/Section";

export default function Experience() {
    return (
        <Section
            id="experience"
            eyebrow="Experience"
            title="Professional Experience"
            description="Commercial backend and production engineering experience."
        >
            <div className="space-y-8">
                {experiences.map((job) => (
                    <article
                        key={`${job.company}-${job.role}`}
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8"
                    >
                        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    {job.role}
                                </h3>

                                <p className="mt-1 text-zinc-300">
                                    {job.company} • {job.location}
                                </p>
                            </div>

                            <p className="text-sm text-zinc-500">
                                {job.period}
                            </p>
                        </div>

                        <p className="mt-6 leading-8 text-zinc-400">
                            {job.description}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {job.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    );
}

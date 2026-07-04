"use client";

import { projects } from "@/data/projects";

import ProjectHero from "./ProjectHero";
import DemoVideo from "./DemoVideo";
import ScreenshotCarousel from "./ScreenshotCarousel";
import ApiExample from "./ApiExample";
import ProjectTimeline from "./ProjectTimeline";
import ProjectMetrics from "./ProjectMetrics";

type Project = (typeof projects)[number];

interface ProjectModalProps {
    project: Project;
    onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
    return (
        <div className="fixed inset-0 z-100 overflow-y-auto bg-black/85 p-3 backdrop-blur-xl md:p-6">
            <div className="mx-auto my-4 max-w-1500px overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 shadow-2xl">
                <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-800 bg-zinc-950/95 px-6 py-5 backdrop-blur-xl">
                    <div>
                        <p className="text-sm font-medium text-blue-400">
                            Project Case Study
                        </p>
                        <h2 className="text-2xl font-bold text-white">
                            {project.title}
                        </h2>
                    </div>

                    <button
                        onClick={onClose}
                        className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                    >
                        Close
                    </button>
                </header>

                <main className="p-5 md:p-8">
                    <ProjectHero project={project} />

                    <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_440px]">
                        <div className="space-y-6">
                            <InfoCard
                                title="Overview"
                                text={project.overview}
                            />
                            <InfoCard title="Goal" text={project.goal} />
                            <InfoCard
                                title="Solution"
                                text={project.solution}
                            />

                            <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
                                <h3 className="text-xl font-bold text-white">
                                    Architecture
                                </h3>

                                <div className="mt-8 grid gap-3">
                                    {project.architecture.map((step, index) => (
                                        <div key={`${project.id}-${step}`}>
                                            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-200">
                                                {step}
                                            </div>

                                            {index !==
                                                project.architecture.length -
                                                    1 && (
                                                <div className="ml-6 h-6 border-l border-blue-500/40" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <CaseList
                                title="Key Features"
                                items={project.features}
                            />
                            <CaseList
                                title="Engineering Challenges"
                                items={project.challenges}
                            />
                            <CaseList
                                title="What I Learned"
                                items={project.learned}
                            />
                            <ProjectTimeline items={project.timeline} />
                        </div>

                        <aside className="space-y-6 xl:sticky xl:top-28 xl:h-fit">
                            <ProjectMetrics metrics={project.metrics} />

                            <DemoVideo
                                title={project.title}
                                video={project.demoVideo}
                                poster={project.heroImage}
                            />

                            <ScreenshotCarousel
                                screenshots={project.screenshots}
                            />

                            <ApiExample
                                request={project.apiRequest}
                                response={project.apiResponse}
                            />

                            <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
                                <h3 className="text-xl font-bold text-white">
                                    Links
                                </h3>

                                <div className="mt-6 grid gap-3">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        className="rounded-2xl bg-blue-600 px-5 py-4 text-center font-semibold text-white transition hover:bg-blue-500"
                                    >
                                        GitHub Repository
                                    </a>

                                    <a
                                        href={`${project.github}#readme`}
                                        target="_blank"
                                        className="rounded-2xl border border-zinc-700 px-5 py-4 text-center font-semibold text-zinc-300 transition hover:border-zinc-500 hover:text-white"
                                    >
                                        View README
                                    </a>

                                    <a
                                        href={project.demoVideo}
                                        target="_blank"
                                        className="rounded-2xl border border-blue-500/50 px-5 py-4 text-center font-semibold text-blue-400 transition hover:bg-blue-500/10 hover:text-white"
                                    >
                                        Open Demo Video
                                    </a>
                                </div>
                            </section>
                        </aside>
                    </div>
                </main>
            </div>
        </div>
    );
}

function InfoCard({ title, text }: { title: string; text: string }) {
    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="mt-4 leading-8 text-zinc-400">{text}</p>
        </section>
    );
}

function CaseList({ title, items }: { title: string; items: string[] }) {
    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h3 className="text-xl font-bold text-white">{title}</h3>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
                {items.map((item) => (
                    <div
                        key={item}
                        className="flex gap-3 rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-300"
                    >
                        <span className="text-blue-400">✓</span>
                        <span>{item}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

"use client";

import { useMemo, useState } from "react";
import { projectFilters, projects } from "@/data/projects";
import Section from "../layout/Section";
import ProjectModal from "./ProjectModal";

type Project = (typeof projects)[number];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(
        null,
    );

    const filteredProjects = useMemo(() => {
        if (activeFilter === "All") return projects;
        if (activeFilter === "Featured")
            return projects.filter((p) => p.featured);
        return projects.filter((p) => p.tags.includes(activeFilter));
    }, [activeFilter]);

    const featured = filteredProjects.filter((project) => project.featured);
    const other = filteredProjects.filter((project) => !project.featured);

    return (
        <Section
            id="projects"
            eyebrow="Engineering Portfolio"
            title="Projects that show how I build backend systems"
            description="A collection of production systems, backend APIs, automation tools, AI applications, infrastructure projects and pet projects."
        >
            <div className="mb-10 flex flex-wrap gap-3">
                {projectFilters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                            activeFilter === filter
                                ? "border-blue-500 bg-blue-500 text-white"
                                : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white"
                        }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {featured.length > 0 && (
                <div>
                    <h3 className="mb-6 text-2xl font-bold text-white">
                        Featured Projects
                    </h3>

                    <div className="grid gap-6 lg:grid-cols-2">
                        {featured.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onOpen={() => setSelectedProject(project)}
                                large
                            />
                        ))}
                    </div>
                </div>
            )}

            {other.length > 0 && (
                <div className="mt-16">
                    <h3 className="mb-6 text-2xl font-bold text-white">
                        Other Projects
                    </h3>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {other.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onOpen={() => setSelectedProject(project)}
                            />
                        ))}
                    </div>
                </div>
            )}

            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </Section>
    );
}

function ProjectCard({
    project,
    onOpen,
    large = false,
}: {
    project: Project;
    onOpen: () => void;
    large?: boolean;
}) {
    return (
        <button
            onClick={onOpen}
            className={`group text-left rounded-3xl border border-zinc-800 bg-zinc-900/60 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-zinc-900 ${
                large ? "p-8" : "p-6"
            }`}
        >
            <div className="mb-6 flex items-center justify-between gap-4">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                    {project.status}
                </span>

                <span className="text-sm text-zinc-500 group-hover:text-blue-400">
                    Open case study →
                </span>
            </div>

            <p className="text-sm font-medium text-blue-400">
                {project.category}
            </p>

            <h3
                className={`mt-3 font-bold text-white ${large ? "text-3xl" : "text-2xl"}`}
            >
                {project.title}
            </h3>

            <p className="mt-2 text-zinc-300">{project.subtitle}</p>

            <p className="mt-5 leading-7 text-zinc-400">{project.overview}</p>

            <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.slice(0, large ? 7 : 5).map((tech) => (
                    <span
                        key={tech}
                        className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-300"
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </button>
    );
}

function CaseBlock({ title, content }: { title: string; content: string }) {
    return (
        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h4 className="text-2xl font-bold text-white">{title}</h4>
            <p className="mt-4 leading-8 text-zinc-400">{content}</p>
        </div>
    );
}

function CaseList({ title, items }: { title: string; items: string[] }) {
    return (
        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h4 className="text-2xl font-bold text-white">{title}</h4>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
                {items.map((item) => (
                    <div
                        key={item}
                        className="rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-4 text-zinc-300"
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
}

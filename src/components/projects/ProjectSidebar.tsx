interface Props {
    sections: string[];
    projectId: string;
}

export default function ProjectSidebar({ sections, projectId }: Props) {
    return (
        <aside className="sticky top-24 hidden h-fit rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 lg:block">
            <h3 className="mb-6 text-lg font-bold text-white">Navigation</h3>

            <nav className="space-y-2">
                {sections.map((section) => (
                    <a
                        key={section}
                        href={`#${projectId}-${section
                            .toLowerCase()
                            .replaceAll(" ", "-")}`}
                        className="block rounded-xl px-4 py-3 text-sm text-zinc-400 transition hover:bg-blue-500/10 hover:text-blue-400"
                    >
                        {section}
                    </a>
                ))}
            </nav>
        </aside>
    );
}

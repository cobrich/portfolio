import { stackGroups } from "@/data/stack";
import Section from "../layout/Section";

export default function TechStack() {
    return (
        <Section
            id="stack"
            eyebrow="Technology"
            title="Tech Stack"
            description="Technologies I use to build backend systems."
        >
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {stackGroups.map((group) => (
                    <div
                        key={group.title}
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8"
                    >
                        <h3 className="text-xl font-bold text-white">
                            {group.title}
                        </h3>

                        <div className="mt-6 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <span
                                    key={item}
                                    className="rounded-full border border-zinc-700 px-3 py-1 text-sm text-zinc-300"
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

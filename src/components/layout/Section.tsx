import { ReactNode } from "react";

interface SectionProps {
    id?: string;
    eyebrow?: string;
    title?: string;
    description?: string;
    children: ReactNode;
}

export default function Section({
    id,
    eyebrow,
    title,
    description,
    children,
}: SectionProps) {
    return (
        <section id={id} className="py-28">
            <div className="mx-auto max-w-7xl">
                {(eyebrow || title || description) && (
                    <div className="mb-14 max-w-3xl">
                        {eyebrow && (
                            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-blue-400">
                                {eyebrow}
                            </p>
                        )}

                        {title && (
                            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                                {title}
                            </h2>
                        )}

                        {description && (
                            <p className="mt-6 text-lg leading-8 text-zinc-400">
                                {description}
                            </p>
                        )}
                    </div>
                )}

                {children}
            </div>
        </section>
    );
}

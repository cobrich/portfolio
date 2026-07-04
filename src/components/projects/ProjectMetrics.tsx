interface Metric {
    label: string;
    value: string;
}

interface Props {
    metrics: Metric[];
}

export default function ProjectMetrics({ metrics }: Props) {
    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h3 className="text-xl font-bold text-white">Project Metrics</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {metrics.map((metric) => (
                    <div
                        key={metric.label}
                        className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5"
                    >
                        <div className="text-3xl font-black text-white">
                            {metric.value}
                        </div>

                        <div className="mt-2 text-sm text-zinc-500">
                            {metric.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

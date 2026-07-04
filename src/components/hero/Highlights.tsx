const stats = [
    {
        value: "6+",
        label: "Public Projects",
    },
    {
        value: "2",
        label: "Production Systems",
    },
    {
        value: "3",
        label: "AI Applications",
    },
    {
        value: "Go",
        label: "Primary Language",
    },
];

export default function Highlights() {
    return (
        <section className="grid gap-6 pb-28 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
                <div
                    key={item.label}
                    className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8"
                >
                    <div className="text-5xl font-black text-white">
                        {item.value}
                    </div>

                    <div className="mt-3 text-zinc-400">{item.label}</div>
                </div>
            ))}
        </section>
    );
}

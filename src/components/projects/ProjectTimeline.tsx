interface TimelineItem {
    title: string;
    description: string;
}

interface Props {
    items: TimelineItem[];
}

export default function ProjectTimeline({ items }: Props) {
    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h3 className="text-xl font-bold text-white">
                Development Timeline
            </h3>

            <div className="relative mt-8 border-l border-blue-500/30 pl-8">
                {items.map((item, index) => (
                    <div
                        key={item.title}
                        className={index !== items.length - 1 ? "pb-10" : ""}
                    >
                        <div className="absolute -left-7px mt-1 h-3 w-3 rounded-full bg-blue-500" />

                        <h4 className="text-lg font-semibold text-white">
                            {item.title}
                        </h4>

                        <p className="mt-2 leading-7 text-zinc-400">
                            {item.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

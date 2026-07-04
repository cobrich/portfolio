interface Props {
    eyebrow: string;
    title: string;
    description: string;
}

export default function Title({ eyebrow, title, description }: Props) {
    return (
        <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
                {eyebrow}
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                {title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-zinc-400">
                {description}
            </p>
        </div>
    );
}

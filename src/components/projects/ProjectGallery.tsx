interface Props {
    images: string[];
}

export default function ProjectGallery({ images }: Props) {
    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-8">
            <h3 className="text-xl font-bold text-white">Gallery</h3>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="overflow-hidden rounded-2xl border border-zinc-800 bg-black"
                    >
                        <img
                            src={image}
                            className="aspect-video w-full object-cover transition duration-500 hover:scale-105"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

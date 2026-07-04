"use client";

import { useState } from "react";

interface Screenshot {
    title: string;
    image: string;
}

interface ScreenshotCarouselProps {
    screenshots: Screenshot[];
}

export default function ScreenshotCarousel({
    screenshots,
}: ScreenshotCarouselProps) {
    const [active, setActive] = useState(0);

    if (!screenshots || screenshots.length === 0) {
        return null;
    }

    const next = () => {
        setActive((current) =>
            current === screenshots.length - 1 ? 0 : current + 1,
        );
    };

    const prev = () => {
        setActive((current) =>
            current === 0 ? screenshots.length - 1 : current - 1,
        );
    };

    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Screenshots</h3>

                <div className="flex gap-2">
                    <button
                        onClick={prev}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition hover:border-blue-500 hover:text-white"
                    >
                        ←
                    </button>

                    <button
                        onClick={next}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 text-zinc-400 transition hover:border-blue-500 hover:text-white"
                    >
                        →
                    </button>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black">
                <img
                    src={screenshots[active].image}
                    alt={screenshots[active].title}
                    className="aspect-video w-full object-cover"
                />
            </div>

            <p className="mt-4 text-center text-sm text-zinc-400">
                {screenshots[active].title}
            </p>

            <div className="mt-5 grid grid-cols-4 gap-3">
                {screenshots.map((screenshot, index) => (
                    <button
                        key={screenshot.title}
                        onClick={() => setActive(index)}
                        className={`overflow-hidden rounded-xl border transition ${
                            active === index
                                ? "border-blue-500"
                                : "border-zinc-800 hover:border-zinc-600"
                        }`}
                    >
                        <img
                            src={screenshot.image}
                            alt={screenshot.title}
                            className="aspect-video w-full object-cover"
                        />
                    </button>
                ))}
            </div>
        </section>
    );
}

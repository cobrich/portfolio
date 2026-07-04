"use client";

import { useState } from "react";

interface DemoVideoProps {
    title: string;
    video: string;
    poster?: string;
}

export default function DemoVideo({ title, video, poster }: DemoVideoProps) {
    const [playing, setPlaying] = useState(false);

    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
            <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Demo Video</h3>

                <span className="text-sm text-zinc-500">{title}</span>
            </div>

            {!playing ? (
                <button
                    onClick={() => setPlaying(true)}
                    className="group relative aspect-video w-full overflow-hidden rounded-2xl"
                >
                    <img
                        src={poster}
                        alt={title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/50" />

                    <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-4xl text-white transition group-hover:scale-110">
                        ▶
                    </div>
                </button>
            ) : (
                <video
                    controls
                    autoPlay
                    className="aspect-video w-full rounded-2xl"
                >
                    <source src={video} />
                </video>
            )}
        </section>
    );
}

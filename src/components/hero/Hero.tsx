import { profile } from "@/data/profile";

export default function Hero() {
    return (
        <section className="flex min-h-screen items-center">
            <div className="max-w-4xl">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
                    {profile.role}
                </p>

                <h1 className="text-6xl font-black leading-none tracking-tight text-white md:text-8xl">
                    {profile.name}
                </h1>

                <h2 className="mt-6 text-2xl font-semibold text-zinc-300 md:text-3xl">
                    {profile.title}
                </h2>

                <p className="mt-8 max-w-2xl text-lg leading-9 text-zinc-400">
                    {profile.summary}
                </p>

                <div className="mt-12 flex flex-wrap gap-4">
                    <a
                        href="#projects"
                        className="rounded-2xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
                    >
                        View Projects
                    </a>

                    <a
                        href="/Tursun_Bekzat.pdf"
                        target="_blank"
                        className="rounded-2xl bg-white px-7 py-4 font-semibold text-black transition hover:bg-zinc-200"
                    >
                        View Resume
                    </a>

                    <a
                        href={profile.github}
                        target="_blank"
                        className="rounded-2xl border border-zinc-700 px-7 py-4 font-semibold text-zinc-300 transition hover:border-blue-500 hover:text-white"
                    >
                        GitHub
                    </a>

                    <a
                        href={profile.linkedin}
                        target="_blank"
                        className="rounded-2xl border border-zinc-700 px-7 py-4 font-semibold text-zinc-300 transition hover:border-blue-500 hover:text-white"
                    >
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    );
}

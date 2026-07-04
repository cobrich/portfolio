"use client";

import Container from "./Container";

const links = [
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Tech Stack", href: "#stack" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/70 bg-zinc-950/80 backdrop-blur-xl">
            <Container>
                <nav className="flex h-16 items-center justify-between">
                    <a
                        href="#"
                        className="text-lg font-semibold tracking-tight text-white"
                    >
                        Bekzat<span className="text-blue-400">.</span>
                    </a>

                    <div className="hidden items-center gap-8 md:flex">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm text-zinc-400 transition hover:text-white"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="/Tursun_Bekzat.pdf"
                            target="_blank"
                            className="rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-white transition hover:border-blue-500 hover:bg-blue-500/10"
                        >
                            Resume
                        </a>

                        <a
                            href="https://github.com/cobrich"
                            target="_blank"
                            className="hidden rounded-xl border border-zinc-700 px-4 py-2 text-sm font-medium text-white transition hover:border-blue-500 hover:bg-blue-500/10 sm:block"
                        >
                            GitHub
                        </a>
                    </div>
                </nav>
            </Container>
        </header>
    );
}

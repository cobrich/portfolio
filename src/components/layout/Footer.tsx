import { profile } from "@/data/profile";

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 py-10">
            <div className="flex flex-col gap-4 text-sm text-zinc-500 md:flex-row md:items-center md:justify-between">
                <p>© 2026 Bekzat Tursun. Built with Next.js.</p>

                <div className="flex flex-wrap gap-5">
                    <a
                        href="/Tursun_Bekzat.pdf"
                        target="_blank"
                        className="hover:text-white"
                    >
                        Download Resume
                    </a>
                    <a
                        href={profile.github}
                        target="_blank"
                        className="hover:text-white"
                    >
                        GitHub
                    </a>
                    <a
                        href={profile.linkedin}
                        target="_blank"
                        className="hover:text-white"
                    >
                        LinkedIn
                    </a>
                    <a
                        href={`mailto:${profile.email}`}
                        className="hover:text-white"
                    >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}

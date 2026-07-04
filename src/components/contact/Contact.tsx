import { profile } from "@/data/profile";
import Section from "../layout/Section";

export default function Contact() {
    return (
        <Section
            id="contact"
            eyebrow="Contact"
            title="Let's build something together."
            description="Open to Go Backend Engineer opportunities."
        >
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-10">
                <div className="space-y-5 text-lg">
                    <p>
                        <span className="font-semibold text-white">Email:</span>{" "}
                        <a
                            href={`mailto:${profile.email}`}
                            className="text-blue-400 hover:underline"
                        >
                            {profile.email}
                        </a>
                    </p>

                    <p>
                        <span className="font-semibold text-white">
                            GitHub:
                        </span>{" "}
                        <a
                            href={profile.github}
                            target="_blank"
                            className="text-blue-400 hover:underline"
                        >
                            {profile.github}
                        </a>
                    </p>

                    <p>
                        <span className="font-semibold text-white">
                            LinkedIn:
                        </span>{" "}
                        <a
                            href={profile.linkedin}
                            target="_blank"
                            className="text-blue-400 hover:underline"
                        >
                            {profile.linkedin}
                        </a>
                    </p>

                    <p>
                        <span className="font-semibold text-white">
                            Location:
                        </span>{" "}
                        {profile.location}
                    </p>
                </div>
            </div>
        </Section>
    );
}

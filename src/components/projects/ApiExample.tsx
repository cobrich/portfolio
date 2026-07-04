"use client";

import { useState } from "react";

interface ApiExampleProps {
    request: string;
    response: string;
}

export default function ApiExample({ request, response }: ApiExampleProps) {
    const [tab, setTab] = useState<"request" | "response">("request");

    const code = tab === "request" ? request : response;

    const copy = async () => {
        await navigator.clipboard.writeText(code);
    };

    return (
        <section className="rounded-3xl border border-zinc-800 bg-zinc-900/60">
            <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
                <div className="flex gap-3">
                    <button
                        onClick={() => setTab("request")}
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                            tab === "request"
                                ? "bg-blue-600 text-white"
                                : "text-zinc-400 hover:text-white"
                        }`}
                    >
                        Request
                    </button>

                    <button
                        onClick={() => setTab("response")}
                        className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
                            tab === "response"
                                ? "bg-blue-600 text-white"
                                : "text-zinc-400 hover:text-white"
                        }`}
                    >
                        Response
                    </button>
                </div>

                <button
                    onClick={copy}
                    className="rounded-lg border border-zinc-700 px-3 py-2 text-xs text-zinc-400 transition hover:border-blue-500 hover:text-white"
                >
                    Copy
                </button>
            </div>

            <pre className="overflow-x-auto p-6 text-sm leading-7 text-zinc-300">
                <code>{code}</code>
            </pre>
        </section>
    );
}

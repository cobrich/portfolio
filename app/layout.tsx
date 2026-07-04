import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Bekzat Tursun | Go Backend Engineer",
    description:
        "Portfolio of Bekzat Tursun — Go Backend Engineer building production-ready backend systems, AI applications, APIs, automation tools and infrastructure projects.",
    keywords: [
        "Bekzat Tursun",
        "Go Backend Engineer",
        "Golang Developer",
        "Backend Developer",
        "PostgreSQL",
        "Docker",
        "Kafka",
        "Redis",
        "Kazakhstan Developer",
    ],
    authors: [{ name: "Bekzat Tursun" }],
    openGraph: {
        title: "Bekzat Tursun | Go Backend Engineer",
        description:
            "Production-ready backend systems, AI applications, APIs and infrastructure projects.",
        type: "website",
        locale: "en_US",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}

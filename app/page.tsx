import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/hero/Hero";
import Highlights from "@/components/hero/Highlights";
import Projects from "@/components/projects/Projects";
import Experience from "@/components/experience/Experience";
import TechStack from "@/components/stack/TechStack";
import Contact from "@/components/contact/Contact";

export default function Home() {
    return (
        <main className="min-h-screen bg-zinc-950 text-white">
            <Navbar />

            <Container>
                <Hero />
                <Highlights />
                <Projects />
                <Experience />
                <TechStack />
                <Contact />
                <Footer />
            </Container>
        </main>
    );
}

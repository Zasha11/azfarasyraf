import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import { showTestimonials } from "@/data/portfolio";

function App() {
    return (
        <div className="min-h-screen overflow-x-hidden">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                {showTestimonials && <Testimonials />}
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;

import { Button } from "@/components/Button";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import {
    FaGithub as Github,
    FaInstagram as Instagram,
    FaLinkedin as LinkedIn,
    FaTiktok as TikTok,
} from "react-icons/fa6";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { profile } from "@/data/portfolio";

const particles = Array.from({ length: 30 }, (_, i) => ({
    top: `${(i * 37 + 11) % 100}%`,
    left: `${(i * 61 + 7) % 100}%`,
    animation: `slow-drift ${15 + ((i * 7) % 20)}s ease-in-out infinite`,
    animationDelay: `${(i * 13) % 5}s`,
}));
const socialLinks = [
    { icon: Github, href: profile.github, label: "GitHub" },
    { icon: LinkedIn, href: profile.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: profile.instagram, label: "Instagram" },
    { icon: TikTok, href: profile.tiktok, label: "TikTok" },
].filter((social) => social.href);

const skills = [
    "Python",
    "C#",
    "C++",
    "Ruby",
    "Kotlin",
    "JavaScript",
    "Laravel",
    "React/Vite React",
    "Next.js",
    "Node.js",
    "Github Actions",
    "Typescript",
    "Tailwind CSS",
    "Ionic Framework",
    "AWS Cloud Services",
];

export const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
            {/*Bg*/}

            <div className="absolute inset-0">
                <img src="/LNDSCPBG.png" alt="" className="w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"></div>
            </div>

            {/*Blue Dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((particle, i) => (
                    <div
                        key={i}
                        className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                        style={{
                            backgroundColor: "#426a98",
                            ...particle,
                        }}
                    />
                ))}
            </div>

            {/*Content*/}
            <div className="container mx-auto min-w-0 px-6 pt-32 pb-32 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/*Left Side Column - Text Content */}
                    <div className="space-y-8">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                Computer Science ・ IoT Major
                            </span>
                        </div>

                        {/*Headline*/}
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                                I LOVE <span className="text-primary glow-text"> COMPUTAHS</span>
                                <br />
                                Passion for Technology
                            </h1>
                            <div className="font-serif italic font-normal text-white">
                                <p className="text-sm text-muted-foreground max-w-lg animate-fade-in">
                                    "本当に強くなりたいんなら周りを気にすんな" - 埼玉
                                </p>
                            </div>
                            <p className="text-lg text-muted-foreground max-w-lg animate-fade-in text-justify animation-delay-800">
                                Hey, I'm Azfar - some people call me by my online alias Zasha. I'm a
                                Computer Science graduate majoring in IoT and co-majoring in Social
                                Media - Mass Communications major. I have experience in many
                                programming languages and frameworks, including Python, C#, Ruby,
                                Kotlin, JavaScript, Laravel, React, Next.js and Node.js. I have a
                                strong passion for technology and innovation, and I am always eager
                                to learn and explore new ideas. My interests also extend to cars,
                                motorcycles, music, anime, and movies, which fuel my creativity and
                                inspiration in my work.
                            </p>
                        </div>

                        {/*CTA Buttons*/}
                        <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                            <Button
                                size="lg"
                                onClick={() => document.getElementById("contact")?.scrollIntoView()}
                            >
                                Contact Me <ArrowRight className="w-5 h-5" />
                            </Button>
                            <AnimatedBorderButton
                                href={profile.cvUrl || undefined}
                                download={profile.cvUrl ? true : undefined}
                                disabled={!profile.cvUrl}
                                title={profile.cvUrl ? "Download my CV" : "CV coming soon"}
                            >
                                <Download className="w-5 h-5" />
                                {profile.cvUrl ? "Download CV" : "CV coming soon"}
                            </AnimatedBorderButton>
                        </div>

                        {/*Social Media Links*/}
                        {socialLinks.length > 0 && (
                            <div className="flex items-center gap-4 animate-fade-in animation-delay-500">
                                <span className="text-sm text-muted-foreground">Follow: </span>
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        aria-label={social.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                                    >
                                        {<social.icon className="w-5 h-5" />}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                    {/*Right Side Column - Image Content */}
                    <div className="relative animate-fade-in animation-delay-300">
                        {/*Proflie Image*/}
                        <div className="relative max-w-md mx-auto">
                            <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
                            <div className="relative glass rounded-3xl p-2 glow-border ">
                                <img
                                    src="/profile-picture.jpg"
                                    alt="Zasha"
                                    className="w-full aspect-[4/5] object-cover rounded-2xl"
                                />

                                {/* Floating Badge */}
                                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-sm font-medium">
                                            Available for work
                                        </span>
                                    </div>
                                </div>
                                {/*Stats Badge*/}
                                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                                    <div className="text-2xl font-bold text-primary">1++</div>
                                    <div className="text-xs text-muted-foreground">
                                        Years of Work Exp.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/*Skills Section*/}
                <div className="mt-20 animate-fade-in animation-delay-600">
                    <p className="text-sm text-muted-foreground mb-6 text-center">
                        Technologies I work with
                    </p>
                    <div className="relative overflow-hidden">
                        <div className="flex w-max animate-marquee">
                            {[...skills, ...skills].map((skill, idx) => (
                                <div key={idx} className="flex-shrink-0 px-8 py-4">
                                    <span className="whitespace-nowrap text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
                <a
                    href="#about"
                    className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
                >
                    <span className="text-xs uppercase tracking-wider">Scroll</span>
                    <ChevronDown className="w-6 h-6 animate-bounce" />
                </a>
            </div>
        </section>
    );
};

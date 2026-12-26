import { Button } from "@/components/Button";
import { 
    ArrowRight,
    Download,
} from "lucide-react";
import {
    FaGithub as Github,
    FaInstagram as Instagram,
    FaLinkedin as LinkedIn,
    FaTiktok as TikTok,
} from "react-icons/fa6";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";





export const Hero = () => {
    return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
         {/*Bg*/}

        <div className="absolute inset-0">
            <img src ="/LNDSCPBG.png" 
            alt="Background" 
            className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"></div>
        </div>

        {/*Blue Dots */}
        <div className = "absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_, i) => (
                <div 
                    className = "absolute w-1.5 h-1.5 rounded-full opacity-60"
                    style={{
                        backgroundColor: "#426a98",
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 5}s`,
                    }}
                />
            ))}
        </div>

        {/*Content*/}
        <div className = "container mx-auto px-6 pt-32 pb-20 relative z-10">
            <div className = "grid lg:grid-cols-2 gap-12 items-center">
                {/*Left Side Column - Text Content */}
                <div className = "space-y-8">
                    <div className = "animate-fade-in">
                        <span className = "inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>
                                Computer Science ・ IoT Major                  
                        </span>
                    </div>

                    {/*Headline*/}
                    <div className = "space-y-4">
                        <h1 className = "text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100ms">
                            I LOVE <span className = "text-primary glow-text"> COMPUTAHS</span>
                            <br/>
                                Passion for Technology
                            <br/>
                            <span className = " font-serif italic font-normal text- text-white">
                                <p className="text-sm text-muted-foreground max-w-lg animate-fade-in">
                                    "本当に強くなりたいんなら周りを気にすんな" - 埼玉
                                </p>
                            </span>
                        </h1>
                        <p className = "text-lg text-muted-foreground max-w-lg animate-fade-in text-justify animation-delay-800">
                            Hey, I'm Azfar - some people call me by my online alias Zasha. I'm a Computer Science
                            graduate majoring in IoT and co-majoring in Social Media - Mass Communications major. I have experience in many
                            programming languages and frameworks, which includes Python, C#, Ruby, Kotlin, JavaScript, Laravel, React/Vite React, Next Jsand Node.js. 
                            I have a strong passion for technology and innovation, and I am always eager to learn and explore new ideas. 
                            My interests also extend to cars, motorcycles, music, anime, and movies, which fuel my creativity and inspiration in my work.
                        </p>
                    </div>

                    {/*CTA Buttons*/}
                    <div className = "flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                        <Button size="lg"> 
                            Contact Me <ArrowRight className = "w-5 h-5"/>
                        </Button>
                        <AnimatedBorderButton>
                            <Download className="w-5 h-5" />
                            Download CV
                        </AnimatedBorderButton>
                    </div>

                    {/*Social Media Links*/}
                    <div className = "flex items-center gap-4 animate-fade-in animation-delay-500">
                        <span className = "text-sm text-muted-foreground">Follow: </span>
                        {[
                            { icon: Github, href: "#" },
                            { icon: LinkedIn, href: "#" },
                            { icon: Instagram, href: "#" },
                            { icon: TikTok, href: "#" },

                        ].map((social, idx) => (
                            <a key = {idx} 
                            href = {social.href}
                            className = "p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                            >
                                {<social.icon className = "w-5 h-5"/>}
                            </a>
                        ))}
                        
                    </div>
                    
                </div>
                {/*Right Side Column - Image Content */}
                <div className = "relative animate-fade-in animation-delay-300">
                    {/*Proflie Image*/}
                    <div className = "relative max-w-md mx-auto">
                        <div
                        className = "absolute inset-0 rounded-3xl bg-radient-to-br from-primary/30 via bg-transparent to-primary/10 blur-2xl animate-pulse"
                        />
                        <div className = "relative glass rounded-3xl p-2 glow-border ">
                            <img 
                            src = "../profile-picture.jpg" 
                            alt = "Zasha" 
                            className = "w-full aspect-[4/5] object-cover rounded-2xl"
                            />

                            {/* Floating Badge */}
                            <div className = "absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                <div>
                                   <div />
                                   <span>Available for work</span> 
                                </div>
                            </div>
                            {/*Stats Badge*/}
                        </div>
                    </div>


                </div>
            </div>
        </div>

    </section>
       
    )
};

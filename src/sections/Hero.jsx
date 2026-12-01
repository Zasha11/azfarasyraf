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
        <div>
            <div>
                {/*Left Side Column - Text Content */}
                <div>
                    <div className = "animate-fade-in">
                        <span>
                            <span className="w-2 h-2 bg-primary rounded-full">
                                Computer Scientist ・ IoT Major 
                            </span>
                            <span className="w-2 h-2 bg-primary rounded-full">
                                Social Media Co Major ・ Mass Communication
                            </span>
                        </span>
                    </div>
                </div>
                {/*Right Side Column - Image Content */}
            </div>
        </div>

    </section>
       
    )
};

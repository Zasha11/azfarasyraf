import { Button } from "@/components/Button";
import { Menu } from "lucide-react";
import { X } from "lucide-react";
import { useState } from "react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 py-5 ${isMobileMenuOpen ? "bg-background" : "bg-transparent"}`}
        >
            <nav className="container mx-auto px-6 flex items-center justify-between">
                <a
                    href="#home"
                    aria-label="Azfar Asyraf home"
                    className="text-2xl font-bold tracking-tight hover:text-primary transition-colors duration-300"
                >
                    AZ<span className="text-primary">.</span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-1">
                    <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
                        {navLinks.map((link, index) => (
                            <a
                                href={link.href}
                                key={index}
                                className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* CTA Button */}
                <div className="hidden md:block">
                    <Button
                        size="sm"
                        onClick={() => document.getElementById("contact")?.scrollIntoView()}
                    >
                        Contact Me
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-foreground cursor-pointer"
                    aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile Menu (Dropdown)*/}
            {isMobileMenuOpen && (
                <div
                    id="mobile-menu"
                    className="absolute top-full left-0 right-0 md:hidden glass-strong animate-fade-in"
                >
                    <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
                        {navLinks.map((link, index) => (
                            <a
                                href={link.href}
                                key={index}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg text-muted-foreground hover:text-foreground py-2"
                            >
                                {link.label}
                            </a>
                        ))}

                        <Button
                            className="w-full"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                document.getElementById("contact")?.scrollIntoView();
                            }}
                        >
                            Contact Me
                        </Button>
                    </div>
                </div>
            )}
        </header>
    );
};

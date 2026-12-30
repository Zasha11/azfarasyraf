import { useState } from "react";
import { Mail, MapPin, Send, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { profile } from "@/data/portfolio";

export const Contact = () => {
    const [notice, setNotice] = useState("");
    const hasEmail = Boolean(profile.email.trim());

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!hasEmail) return;
        const data = new FormData(event.currentTarget);
        const subject = `Portfolio enquiry from ${data.get("name")}`;
        const body = `${data.get("message")}\n\nFrom: ${data.get("name")}\nReply to: ${data.get("email")}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setNotice("Your email app will open with a draft. Send it there to complete your message.");
    };

    return (
        <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
            <div
                aria-hidden="true"
                className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"
            />
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary text-sm font-medium tracking-wider uppercase">
                        Get in touch
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-primary">
                        Let's build{" "}
                        <span className="font-serif italic font-normal text-white">
                            something great.
                        </span>
                    </h2>
                    <p className="text-muted-foreground">
                        Have an idea, a question, or an opportunity? Let's start a conversation.
                    </p>
                </div>
                <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto">
                    <div className="glass p-6 md:p-8 rounded-3xl border border-primary/30 min-w-0">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <fieldset
                                disabled={!hasEmail}
                                className="space-y-6 disabled:opacity-60"
                            >
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        autoComplete="name"
                                        required
                                        maxLength={120}
                                        placeholder="Your name"
                                        className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary outline-none"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        maxLength={254}
                                        placeholder="you@example.com"
                                        className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary outline-none"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="block text-sm font-medium mb-2"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        required
                                        rows={5}
                                        maxLength={4000}
                                        placeholder="Tell me about your idea…"
                                        className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary outline-none resize-y"
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={!hasEmail}>
                                    Compose email <Send className="w-5 h-5" />
                                </Button>
                            </fieldset>
                            <p className="text-sm text-muted-foreground" role="status">
                                {notice ||
                                    (hasEmail
                                        ? "Opens your email app with a draft for you to send."
                                        : "Contact details are coming soon. This form will be available once an email address is added.")}
                            </p>
                        </form>
                    </div>
                    <div className="space-y-6">
                        <div className="glass rounded-3xl p-6 md:p-8">
                            <h3 className="text-xl font-semibold mb-6">Let's connect</h3>
                            {hasEmail && (
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="flex items-center gap-4 mb-5 hover:text-primary break-all"
                                >
                                    <Mail className="w-5 h-5 shrink-0 text-primary" />
                                    {profile.email}
                                </a>
                            )}
                            {profile.location && (
                                <p className="flex items-center gap-4 mb-5 text-muted-foreground">
                                    <MapPin className="w-5 h-5 shrink-0 text-primary" />
                                    {profile.location}
                                </p>
                            )}
                            {!hasEmail && (
                                <p className="text-sm text-muted-foreground mb-5">
                                    Email and social links will be added here.
                                </p>
                            )}
                            <div className="flex flex-wrap gap-4">
                                {[
                                    ["GitHub", profile.github],
                                    ["LinkedIn", profile.linkedin],
                                    ["Instagram", profile.instagram],
                                    ["TikTok", profile.tiktok],
                                ]
                                    .filter(([, url]) => url)
                                    .map(([label, url]) => (
                                        <a
                                            key={label}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm hover:text-primary"
                                        >
                                            {label}
                                            <ArrowUpRight className="w-4 h-4" />
                                        </a>
                                    ))}
                            </div>
                        </div>
                        <div className="glass rounded-3xl p-6 md:p-8 border border-primary/30">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                <h3 className="font-medium">Available for work</h3>
                            </div>
                            <p className="text-muted-foreground text-sm">
                                Open to opportunities in software development, connected technology,
                                and creative projects.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

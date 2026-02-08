"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail } from "lucide-react";
import { useState, useEffect } from "react";

export function NewsletterPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [hasSubmitted, setHasSubmitted] = useState(false);

    useEffect(() => {
        const isSubscribed = localStorage.getItem("newsletter_subscribed");
        const hasSeen = sessionStorage.getItem("newsletter_seen");

        if (!isSubscribed && !hasSeen) {
            const timer = setTimeout(() => {
                setIsOpen(true);
                sessionStorage.setItem("newsletter_seen", "true");
            }, 30000); // 30 seconds delay
            return () => clearTimeout(timer);
        }
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setHasSubmitted(true);
        localStorage.setItem("newsletter_subscribed", "true");
        setTimeout(() => setIsOpen(false), 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9 }}
                        className="fixed bottom-4 left-4 right-4 md:bottom-10 md:left-10 md:right-auto md:w-[450px] bg-[#1a1a1a] border border-[#D4AF37]/30 rounded-2xl z-[61] overflow-hidden shadow-2xl"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="p-8">
                            {!hasSubmitted ? (
                                <>
                                    <div className="w-12 h-12 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-6">
                                        <Mail className="text-[#D4AF37]" size={24} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2">Get 10% Off</h3>
                                    <p className="text-white/60 mb-6 leading-relaxed">
                                        Join our exclusive community and receive a 10% discount code for your first premium order.
                                    </p>
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <input
                                            type="email"
                                            placeholder="Enter your email address"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-[#D4AF37] transition-colors"
                                        />
                                        <button
                                            type="submit"
                                            className="w-full bg-[#D4AF37] text-black font-bold py-3 rounded-lg hover:bg-[#E4BF47] transition-colors"
                                        >
                                            Subscribe & Get Code
                                        </button>
                                        <div className="flex items-center gap-2">
                                            <input type="checkbox" id="no-show" className="rounded border-white/20 bg-transparent text-[#D4AF37]"
                                                onChange={(e) => {
                                                    if (e.target.checked) localStorage.setItem("newsletter_subscribed", "true");
                                                }}
                                            />
                                            <label htmlFor="no-show" className="text-xs text-white/40 cursor-pointer">Don't show this again</label>
                                        </div>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-8">
                                    <h3 className="text-2xl font-bold text-white mb-2">Welcome to the Club!</h3>
                                    <p className="text-white/60 mb-6">Here is your discount code:</p>
                                    <div className="bg-[#D4AF37]/20 border border-[#D4AF37] rounded-lg p-4 font-mono text-xl text-[#D4AF37] font-bold tracking-widest">
                                        ROYAL10
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

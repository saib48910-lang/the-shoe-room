"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { X, Clock } from "lucide-react";

// Mock Data - In real app, read from localStorage
const RECENT = [
    { id: 101, image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
    { id: 102, image: "/images/pexels-perfect-lens-11776782.jpg" },
    { id: 103, image: "/images/pexels-mallonymedia-10657971.jpg" },
];

export function RecentlyViewed() {
    const [isVisible, setIsVisible] = useState(false);

    // Simulate appearance after scrolling down
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 800) setIsVisible(true);
            else setIsVisible(false);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const [isDismissed, setIsDismissed] = useState(false);

    if (isDismissed) return null;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className="fixed bottom-0 left-0 right-0 z-40 bg-[#1a1a1a]/95 backdrop-blur-md border-t border-[#D4AF37]/30 h-[80px] hidden md:flex items-center justify-center px-4"
                >
                    <div className="max-w-7xl w-full flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
                                <Clock size={14} /> Recently Viewed
                            </div>
                            <div className="flex items-center gap-3">
                                {RECENT.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        whileHover={{ scale: 1.1, y: -4 }}
                                        className="relative w-12 h-12 rounded-md overflow-hidden border border-white/10 cursor-pointer"
                                    >
                                        <Image src={item.image} alt="Recent" fill className="object-cover" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-xs text-[#D4AF37]">Sign in to save your history</span>
                            <button onClick={() => setIsDismissed(true)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/50 hover:text-white">
                                <X size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

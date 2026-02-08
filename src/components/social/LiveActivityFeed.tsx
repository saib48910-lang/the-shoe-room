"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

const MESSAGES = [
    { name: "Sarah from Mumbai", action: "just purchased", time: "2m ago", item: "Velvet Night Elite", image: "/images/pexels-perfect-lens-11776782.jpg" },
    { name: "Rahul from Bangalore", action: "just purchased", time: "5m ago", item: "Urban Drift Pro", image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
    { name: "Priya from Delhi", action: "just purchased", time: "12m ago", item: "Crimson Runner", image: "/images/Colorful-Sneaker-Close-Up.jpg" },
    { name: "Amit from Chennai", action: "just viewed", time: "now", item: "Golden Horizon", image: "/images/shoe-texture.jpg" },
    { name: "Kunal from Hyderabad", action: "added to cart", time: "1m ago", item: "Velvet Night Elite", image: "/images/pexels-perfect-lens-11776782.jpg" },
];

export function LiveActivityFeed() {
    const [index, setIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const showInterval = setInterval(() => {
            setIndex((prev) => (prev + 1) % MESSAGES.length);
            setIsVisible(true);
            setTimeout(() => setIsVisible(false), 5000); // Show for 5s
        }, 15000); // Trigger every 15s

        return () => clearInterval(showInterval);
    }, []);

    const msg = MESSAGES[index];

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed bottom-6 left-6 z-50 bg-[#1a1a1a]/95 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-2xl flex items-center gap-4 max-w-sm hidden md:flex"
                >
                    <div className="w-12 h-12 rounded bg-white/10 relative overflow-hidden flex-shrink-0">
                        <Image src={msg.image} alt={msg.item} fill className="object-cover" />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-white">
                            {msg.name} <span className="text-[#D4AF37]">{msg.action || "just now"}</span>
                        </div>
                        <div className="text-xs text-white/60">
                            {msg.time} • {msg.item}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

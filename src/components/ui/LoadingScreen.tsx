"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        // Mock loading time - in reality this would listen to something else or be removed when hydration is done
        // For a "premium feel" entrance, we force it once on mount or check session storage
        const hasLoaded = sessionStorage.getItem("hasLoaded");

        if (!hasLoaded) {
            const timer = setTimeout(() => {
                setIsLoading(false);
                sessionStorage.setItem("hasLoaded", "true");
            }, 2500);
            return () => clearTimeout(timer);
        } else {
            setIsLoading(false);
        }
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[9999] bg-[#0a0a0a] flex flex-col items-center justify-center p-4"
                >
                    <div className="relative">
                        {/* Logo - Assuming text for now if image isn't handy, or use a placeholder */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-6xl font-bold text-white tracking-widest mb-8 text-center"
                        >
                            THE SHOE ROOM
                        </motion.h1>

                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
                            className="h-[2px] bg-[#D4AF37] mx-auto"
                        />

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] text-center mt-4"
                        >
                            Crafted for Royalty
                        </motion.p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export function ScrollIndicator() {
    const { scrollY } = useScroll();
    const opacity = useTransform(scrollY, [0, 100], [1, 0]);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const unsubscribe = scrollY.on("change", (latest) => {
            setIsVisible(latest < 100);
        });
        return () => unsubscribe();
    }, [scrollY]);

    if (!isVisible) return null;

    return (
        <motion.div
            style={{ opacity }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
            <div className="w-[30px] h-[50px] border-2 border-white/30 rounded-full p-2 flex justify-center">
                <motion.div
                    animate={{
                        y: [0, 12, 0],
                    }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full"
                />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-light">
                Scroll to Explore
            </span>
        </motion.div>
    );
}

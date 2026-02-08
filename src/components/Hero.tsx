"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ScrollIndicator } from "./ui/ScrollIndicator";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

    const taglineWords = ["STEP", "INTO", "A", "WORLD", "OF", "UNMATCHED", "ELEGANCE"];

    return (
        <div ref={ref} id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#050505]">

            {/* 1A. Background with Parallax & Grain */}
            <motion.div style={{ y: parallaxY }} className="absolute inset-0 z-0 select-none">
                <Image
                    src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2671&auto=format&fit=crop"
                    alt="Luxury Shoes Background"
                    fill
                    className="object-cover scale-105" // Scale up slightly to prevent whitespace during parallax
                    priority
                    sizes="100vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />

                {/* Grain Texture */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
                    style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
                />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4 w-full">

                {/* 1B. Logo Animation */}
                <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                        duration: 1.2,
                        delay: 0.3,
                        ease: [0.16, 1, 0.3, 1]
                    }}
                    className="relative mb-12"
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="w-[280px] md:w-[500px] lg:w-[600px] h-auto rounded-xl overflow-hidden shadow-2xl border border-white/5"
                    >
                        <Image
                            src="/images/logo1.jpg"
                            alt="The Shoe Room"
                            width={1200}
                            height={600}
                            className="w-full h-auto object-cover"
                            priority
                        />
                    </motion.div>
                </motion.div>

                {/* 1C. Tagline Animation */}
                <div className="relative">
                    <div className="flex flex-wrap justify-center gap-x-2 md:gap-x-3 overflow-hidden text-center max-w-4xl">
                        {taglineWords.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.8,
                                    delay: 0.6 + (i * 0.1),
                                    ease: "easeOut"
                                }}
                                className="text-lg md:text-xl lg:text-2xl text-white/90 font-light tracking-[0.25em] inline-block"
                            >
                                {word}
                            </motion.span>
                        ))}
                    </div>

                    {/* Gold Underline under ELEGANCE (Visual only, centered) */}
                    <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 2, ease: "easeInOut" }}
                        className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-[#D4AF37]"
                    />
                </div>
            </div>

            {/* 1D. Scroll Indicator */}
            <ScrollIndicator />
        </div>
    );
}

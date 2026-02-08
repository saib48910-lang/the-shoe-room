"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={ref} id="hero" className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Parallax */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1460353581641-37baddab0fa2?q=80&w=2671&auto=format&fit=crop"
                    alt="Luxury Shoes Background"
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/60" />
            </motion.div>

            {/* Content */}
            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4"
            >
                <div className="flex flex-col items-center justify-center text-center w-full mb-8">
                    <div className="relative z-10 mx-auto w-[90%] md:w-[600px] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
                        <Image
                            src="/images/logo1.jpg"
                            alt="The Shoe Room Collection"
                            width={1200}
                            height={600}
                            className="object-cover w-full h-auto"
                            priority
                        />
                    </div>
                </div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="w-24 h-1 bg-primary mb-8"
                />

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                    className="text-lg md:text-2xl text-white/70 font-light tracking-[0.2em] max-w-2xl mt-4"
                >
                    STEP INTO A WORLD OF UNMATCHED ELEGANCE
                </motion.p>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce"
            >
                <div className="w-[1px] h-16 bg-gradient-to-b from-white to-transparent mx-auto" />
            </motion.div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function FeatureCards() {
    const cards = [
        {
            title: "ELEGANCE",
            desc: "Refined styles for every occasion.",
            img: "/images/pexels-nathanjhilton-4277507.jpg",
            direction: -100 // From Left
        },
        {
            title: "DURABILITY",
            desc: "Built to last a lifetime.",
            img: "/images/pexels-perfect-lens-12891493.jpg",
            direction: 0 // Fade/Scale only
        },
        {
            title: "COMFORT",
            desc: "Engineered for your journey.",
            img: "/images/Stylish-Sneaker-on-Solid-Background.jpg",
            direction: 100 // From Right
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((item, i) => (
                <motion.div
                    key={i}
                    className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer border-2 border-transparent hover:border-[#D4AF37] transition-colors duration-300"
                    initial={{
                        opacity: 0,
                        x: item.direction,
                        scale: item.direction === 0 ? 0.8 : 1
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                        scale: 1
                    }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: i * 0.1 // Slight stagger for natural feel even with directional entry
                    }}
                    viewport={{ once: true, amount: 0.4 }}
                >
                    <motion.div
                        className="h-full w-full"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                        <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            className="object-cover transition-all duration-500 group-hover:brightness-110"
                            sizes="(max-width: 768px) 100vw, 33vw"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 flex flex-col items-center justify-center text-center p-6">
                        <motion.h4
                            className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                        >
                            {item.title}
                        </motion.h4>
                        <motion.p
                            className="text-white/80 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100"
                        >
                            {item.desc}
                        </motion.p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

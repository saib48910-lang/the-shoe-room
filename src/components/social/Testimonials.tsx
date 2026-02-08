"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Image from "next/image";
import { useState, useEffect } from "react";

const TESTIMONIALS = [
    {
        id: 1,
        text: "Best shoe shopping experience I've ever had! The AI size finder was spot on and the delivery was super fast.",
        author: "Priya M.",
        location: "Bangalore",
        rating: 5,
        image: "/images/pexels-perfect-lens-11776782.jpg" // Placeholder
    },
    {
        id: 2,
        text: "Incredible quality. The unboxing experience felt truly premium. Will definitely buy again.",
        author: "Rahul V.",
        location: "Mumbai",
        rating: 5,
        image: "/images/Stylish-Sneakers-on-Solid-Background.jpg"
    },
    {
        id: 3,
        text: "Finally found sneakers that look good and feel great. The customer support team was very helpful.",
        author: "Sneha K.",
        location: "Delhi",
        rating: 5,
        image: "/images/Colorful-Sneaker-Close-Up.jpg"
    }
];

export function Testimonials() {
    const [index, setIndex] = useState(0);

    // Auto-play
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="py-20 bg-black relative overflow-hidden">
            {/* Background accents */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-white mb-12">What Our Customers Say</h2>

                <div className="relative min-h-[300px] flex items-center justify-center">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="bg-[#1a1a1a] border border-white/5 p-8 md:p-12 rounded-2xl relative max-w-2xl"
                    >
                        <Quote className="absolute top-6 left-6 text-[#D4AF37]/20 rotate-180" size={48} />

                        <div className="flex justify-center mb-6">
                            {[...Array(TESTIMONIALS[index].rating)].map((_, i) => (
                                <Star key={i} size={20} fill="#D4AF37" strokeWidth={0} />
                            ))}
                        </div>

                        <p className="text-xl md:text-2xl text-white italic mb-8 relative z-10">
                            "{TESTIMONIALS[index].text}"
                        </p>

                        <div className="flex items-center justify-center gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 relative">
                                {/* Using placeholder images as mock avatars */}
                                <Image src={TESTIMONIALS[index].image} alt={TESTIMONIALS[index].author} fill className="object-cover" />
                            </div>
                            <div className="text-left">
                                <div className="font-bold text-white">{TESTIMONIALS[index].author}</div>
                                <div className="text-xs text-white/50">{TESTIMONIALS[index].location}</div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Indicators */}
                <div className="flex justify-center gap-2 mt-8">
                    {TESTIMONIALS.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`w-2 h-2 rounded-full transition-all ${index === i ? "bg-[#D4AF37] w-6" : "bg-white/20 hover:bg-white/40"}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

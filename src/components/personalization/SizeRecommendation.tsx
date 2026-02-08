"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { SizeQuizModal } from "./SizeQuizModal";

export function SizeRecommendation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.button
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full relative overflow-hidden group py-4 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] shadow-lg shadow-[#D4AF37]/20 flex items-center justify-between"
            >
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-black/10 rounded-full">
                        <Sparkles className="text-black" size={20} />
                    </div>
                    <div className="text-left">
                        <div className="text-black font-bold text-sm leading-tight">Find Your Perfect Size</div>
                        <div className="text-black/70 text-xs">95% accurate AI sizing</div>
                    </div>
                </div>
                <div className="text-black font-medium text-sm group-hover:translate-x-1 transition-transform">
                    Start Quiz →
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-white/30 skew-x-12 -translate-x-full group-hover:animate-shine" />
            </motion.button>
            <SizeQuizModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}

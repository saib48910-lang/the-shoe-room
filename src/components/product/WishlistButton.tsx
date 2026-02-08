"use client";

import { motion, useAnimation } from "framer-motion";
import { Heart } from "lucide-react";
import { useState } from "react";

export function WishlistButton() {
    const [isLiked, setIsLiked] = useState(false);
    const controls = useAnimation();

    const handleClick = async (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsLiked(!isLiked);

        if (!isLiked) {
            // Confetti burst animation logic would go here or be a separate component
            // For now, simpler scale animation
            await controls.start({
                scale: [1, 1.4, 1],
                transition: { duration: 0.4 }
            });
        }
    };

    return (
        <motion.button
            onClick={handleClick}
            animate={controls}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
        >
            <Heart
                size={20}
                className={`transition-colors duration-300 ${isLiked ? "fill-[#D4AF37] text-[#D4AF37]" : "text-white"
                    }`}
            />
            {isLiked && (
                // Simple particle simulation using divs
                <>
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                            animate={{ opacity: 0, scale: 1, x: (Math.random() - 0.5) * 40, y: (Math.random() - 0.5) * 40 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#D4AF37] rounded-full pointer-events-none"
                        />
                    ))}
                </>
            )}
        </motion.button>
    );
}

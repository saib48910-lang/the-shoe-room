"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, ShoppingBag } from "lucide-react";
import { useState } from "react";

export function AddToCartButton() {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

    const handleClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (status !== "idle") return;

        setStatus("loading");

        // Simulate API call
        setTimeout(() => {
            setStatus("success");
            setTimeout(() => setStatus("idle"), 2000);
        }, 1500);
    };

    return (
        <motion.button
            onClick={handleClick}
            layout
            className={`
        relative px-6 py-3 rounded-md text-sm font-medium transition-colors duration-300 overflow-hidden
        ${status === "success"
                    ? "bg-green-500/20 text-green-400 border border-green-500/50"
                    : "bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-[#D4AF37]"}
      `}
            whileHover={status === "idle" ? { scale: 1.02 } : {}}
            whileTap={status === "idle" ? { scale: 0.98 } : {}}
        >
            <AnimatePresence mode="wait">
                {status === "idle" && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                    >
                        <ShoppingBag size={16} />
                        <span>Add to Cart</span>
                    </motion.div>
                )}

                {status === "loading" && (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                    >
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Adding...</span>
                    </motion.div>
                )}

                {status === "success" && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="flex items-center gap-2"
                    >
                        <Check size={16} />
                        <span>Added!</span>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.button>
    );
}

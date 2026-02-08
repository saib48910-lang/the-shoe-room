"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    // Close on ESC
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-start justify-center pt-32"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ duration: 0.4, type: "spring", damping: 25, stiffness: 300 }}
                        className="w-full max-w-2xl px-4 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={onClose}
                            className="absolute -top-12 right-0 text-white/50 hover:text-[#D4AF37] transition-colors"
                        >
                            <X size={32} />
                        </button>

                        <div className="relative mb-8">
                            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-[#D4AF37]" size={32} />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search for shoes, brands, or styles..."
                                className="w-full bg-transparent border-b-2 border-white/20 py-4 pl-12 text-3xl font-light text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors"
                                autoComplete="off"
                            />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-medium text-white/50 uppercase tracking-widest">Popular Searches</h3>
                            <div className="flex flex-wrap gap-3">
                                {["Nike", "Running Shoes", "Sneakers", "Leather Boots", "Accessories"].map((tag) => (
                                    <button
                                        key={tag}
                                        className="px-6 py-2 rounded-full border border-white/10 text-white/70 hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

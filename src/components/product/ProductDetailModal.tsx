"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Smartphone, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { ProductDetailLayout } from "./ProductDetailLayout";

interface ProductDetailModalProps {
    isOpen: boolean;
    onClose: () => void;
    product: {
        name: string;
        price: string;
        description: string;
        images?: string[]; // Optional 360 images
        image: string; // Fallback main image
    };
}

export function ProductDetailModal({ isOpen, onClose, product }: ProductDetailModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-4 md:inset-10 z-[101] m-auto max-w-6xl h-fit max-h-[90vh] bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row relative"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-white/20 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <ProductDetailLayout product={product} />

                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface CartDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

// Temporary mock data
const MOCK_CART = [
    {
        id: 1,
        name: "Royal Oxford",
        price: 12999,
        size: "42",
        image: "/images/pexels-nathanjhilton-4277507.jpg",
        quantity: 1
    },
    {
        id: 2,
        name: "Urban Runner X",
        price: 8499,
        size: "43",
        image: "/images/Stylish-Sneaker-on-Solid-Background.jpg",
        quantity: 2
    }
];

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
    // Local state for basic interaction in Phase 1
    const [items, setItems] = useState(MOCK_CART);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isOpen]);

    const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 bottom-0 z-[101] w-full max-w-[400px] bg-[#1A1A1A] shadow-2xl flex flex-col border-l border-white/10"
                    >
                        {/* Header */}
                        <div className="p-6 flex items-center justify-between border-b border-white/10">
                            <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                Shopping Cart <span className="text-[#D4AF37] text-sm font-normal">({items.length} items)</span>
                            </h2>
                            <button
                                onClick={onClose}
                                className="text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                                    <ShoppingBag size={48} className="text-white/30" />
                                    <p className="text-lg text-white/50">Your cart is empty</p>
                                    <button onClick={onClose} className="text-[#D4AF37] hover:underline">
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-20 h-20 bg-black/50 rounded-md overflow-hidden flex-shrink-0">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-medium text-white">{item.name}</h3>
                                                <button className="text-white/30 hover:text-red-400 transition-colors">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <p className="text-sm text-white/50">Size: {item.size}</p>
                                            <div className="flex justify-between items-end mt-2">
                                                <p className="text-[#D4AF37] font-medium">₹{item.price.toLocaleString()}</p>
                                                <div className="flex items-center gap-3 bg-black/30 rounded-full px-2 py-1 border border-white/10">
                                                    <button className="text-white/50 hover:text-white"><Minus size={14} /></button>
                                                    <span className="text-sm text-white w-4 text-center">{item.quantity}</span>
                                                    <button className="text-white/50 hover:text-white"><Plus size={14} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 bg-black/20 border-t border-white/10 space-y-4">
                                <div className="flex justify-between text-lg font-medium text-white">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-center text-white/40">Shipping and taxes calculated at checkout.</p>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={onClose}
                                        className="px-4 py-3 border border-white/20 text-white rounded hover:bg-white/10 transition-colors font-medium">
                                        View Cart
                                    </button>
                                    <button className="px-4 py-3 bg-[#D4AF37] text-black rounded hover:bg-[#b89628] transition-colors font-bold shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                                        Checkout
                                    </button>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

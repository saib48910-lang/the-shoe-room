"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Minus, Plus, Trash2, Heart } from "lucide-react";
import { useState } from "react";

interface CartItemProps {
    item: {
        id: number;
        name: string;
        price: number;
        image: string;
        size: string;
        color: string;
        quantity: number;
    };
    onUpdateQuantity: (id: number, newQty: number) => void;
    onRemove: (id: number) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    const [isRemoving, setIsRemoving] = useState(false);

    const handleRemove = () => {
        setIsRemoving(true);
        setTimeout(() => onRemove(item.id), 300); // Allow animation to play
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className={`flex gap-4 p-4 bg-white/5 rounded-xl border border-white/10 ${isRemoving ? "pointer-events-none" : ""}`}
        >
            {/* Image */}
            <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-white/5">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-white text-lg">{item.name}</h3>
                        <p className="text-sm text-white/50">{item.color} • {item.size}</p>
                    </div>
                    <div className="text-right">
                        <div className="font-bold text-[#D4AF37] text-lg">₹{(item.price * item.quantity).toLocaleString()}</div>
                        {item.quantity > 1 && <div className="text-xs text-white/40">₹{item.price.toLocaleString()} each</div>}
                    </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 bg-black/40 rounded-lg p-1 border border-white/10">
                        <button
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="p-1 hover:bg-white/10 rounded-md transition-colors text-white/70 hover:text-white"
                            disabled={item.quantity <= 1}
                        >
                            <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button
                            onClick={() => onUpdateQuantity(item.id, Math.min(10, item.quantity + 1))}
                            className="p-1 hover:bg-white/10 rounded-md transition-colors text-white/70 hover:text-white"
                        >
                            <Plus size={14} />
                        </button>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-xs text-white/50 hover:text-white transition-colors group">
                            <Heart size={14} className="group-hover:text-red-500 transition-colors" /> Save
                        </button>
                        <button
                            onClick={handleRemove}
                            className="flex items-center gap-1 text-xs text-white/50 hover:text-red-400 transition-colors"
                        >
                            <Trash2 size={14} /> Remove
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ColorOption {
    id: string;
    name: string;
    hex: string;
}

interface ColorSwitcherProps {
    colors: ColorOption[];
    selectedColor: string;
    onSelect: (id: string) => void;
}

export function ColorSwitcher({ colors, selectedColor, onSelect }: ColorSwitcherProps) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white/80">Available Colors:</span>
                <span className="text-xs text-[#D4AF37] font-medium">
                    {colors.find(c => c.id === selectedColor)?.name}
                </span>
            </div>
            <div className="flex gap-3">
                {colors.map((color) => {
                    const isSelected = selectedColor === color.id;
                    return (
                        <motion.button
                            key={color.id}
                            onClick={() => onSelect(color.id)}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={`relative w-10 h-10 rounded-full border-2 transition-all duration-300 ${isSelected ? "border-[#D4AF37]" : "border-transparent"
                                }`}
                        >
                            <div
                                className="w-full h-full rounded-full border border-white/10"
                                style={{ backgroundColor: color.hex }}
                            />
                            {isSelected && (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Check size={14} className={color.id === "white" ? "text-black" : "text-white"} />
                                </div>
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}

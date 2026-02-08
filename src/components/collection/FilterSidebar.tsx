"use client";

import { useState, useEffect } from "react";
import { Check, Search, Star, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Mock Filter Data
const BRANDS = ["Nike", "Adidas", "Puma", "Reebok", "New Balance", "Asics", "Under Armour"];
const SIZES = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];
const COLORS = ["#1a1a1a", "#ffffff", "#5D4037", "#1A237E", "#B71C1C", "#2E7D32", "#FBC02D"];
const CATEGORIES = ["All Shoes", "Running", "Casual", "Formal", "Sports", "Sneakers", "Boots"];

export function FilterSidebar() {
    const [priceRange, setPriceRange] = useState([2500, 15000]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("All Shoes");
    const [brandSearch, setBrandSearch] = useState("");

    // Toggle logic helpers
    const toggleSelection = (item: string, list: string[], setList: any) => {
        if (list.includes(item)) {
            setList(list.filter((i) => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const clearAll = () => {
        setSelectedSizes([]);
        setSelectedColors([]);
        setSelectedBrands([]);
        setSelectedCategory("All Shoes");
        setPriceRange([2500, 15000]);
    };

    const hasActiveFilters = selectedSizes.length > 0 || selectedColors.length > 0 || selectedBrands.length > 0 || selectedCategory !== "All Shoes";

    return (
        <div className="w-full space-y-8 p-1">
            {/* Active Filters Header */}
            {hasActiveFilters && (
                <div className="space-y-3 pb-6 border-b border-white/10">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-white/50">Active Filters:</span>
                        <button onClick={clearAll} className="text-xs text-[#D4AF37] hover:underline">Clear All</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {selectedCategory !== "All Shoes" && (
                            <Badge label={selectedCategory} onClick={() => setSelectedCategory("All Shoes")} />
                        )}
                        {selectedSizes.map(s => <Badge key={s} label={s} onClick={() => toggleSelection(s, selectedSizes, setSelectedSizes)} />)}
                        {selectedBrands.map(b => <Badge key={b} label={b} onClick={() => toggleSelection(b, selectedBrands, setSelectedBrands)} />)}
                    </div>
                </div>
            )}

            {/* Price Range */}
            <div>
                <h3 className="text-sm font-bold text-white mb-4">Price Range</h3>
                <div className="px-2">
                    <input
                        type="range"
                        min="999"
                        max="49999"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                    />
                    <div className="flex justify-between text-xs text-white/60 mt-2">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                    </div>
                </div>
            </div>

            {/* Size Filter */}
            <div>
                <h3 className="text-sm font-bold text-white mb-4">Size</h3>
                <div className="grid grid-cols-2 gap-2">
                    {SIZES.map((size) => (
                        <label key={size} className="flex items-center gap-2 cursor-pointer group">
                            <div
                                className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${selectedSizes.includes(size) ? "bg-[#D4AF37] border-[#D4AF37]" : "border-white/20 group-hover:border-white/50"
                                    }`}
                                onClick={() => toggleSelection(size, selectedSizes, setSelectedSizes)}
                            >
                                {selectedSizes.includes(size) && <Check size={10} className="text-black" />}
                            </div>
                            <span className={`text-sm ${selectedSizes.includes(size) ? "text-white" : "text-white/60"}`}>{size}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Color Filter */}
            <div>
                <h3 className="text-sm font-bold text-white mb-4">Color</h3>
                <div className="flex flex-wrap gap-3">
                    {COLORS.map((color) => {
                        const isSelected = selectedColors.includes(color);
                        return (
                            <button
                                key={color}
                                onClick={() => toggleSelection(color, selectedColors, setSelectedColors)}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? "border-[#D4AF37] scale-110" : "border-transparent hover:scale-105"
                                    }`}
                                style={{ backgroundColor: color }}
                            >
                                {isSelected && <Check size={14} className={color === "#ffffff" ? "text-black" : "text-white"} />}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Brand Filter */}
            <div>
                <h3 className="text-sm font-bold text-white mb-4">Brand</h3>
                <div className="relative mb-3">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                        type="text"
                        placeholder="Search brands..."
                        value={brandSearch}
                        onChange={(e) => setBrandSearch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-md py-2 pl-9 pr-3 text-xs text-white focus:border-[#D4AF37] outline-none"
                    />
                </div>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                    {BRANDS.filter(b => b.toLowerCase().includes(brandSearch.toLowerCase())).map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                            <div
                                className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${selectedBrands.includes(brand) ? "bg-[#D4AF37] border-[#D4AF37]" : "border-white/20 group-hover:border-white/50"
                                    }`}
                                onClick={() => toggleSelection(brand, selectedBrands, setSelectedBrands)}
                            >
                                {selectedBrands.includes(brand) && <Check size={10} className="text-black" />}
                            </div>
                            <span className={`text-sm ${selectedBrands.includes(brand) ? "text-white" : "text-white/60"}`}>{brand}</span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Rating */}
            <div>
                <h3 className="text-sm font-bold text-white mb-4">Rating</h3>
                <div className="space-y-2">
                    {[4, 3, 2].map((rating) => (
                        <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                            <div className="w-4 h-4 border border-white/20 rounded flex items-center justify-center group-hover:border-white/50"></div>
                            <div className="flex items-center gap-1 text-sm text-white/60">
                                <span className="flex text-[#D4AF37]">
                                    {[...Array(rating)].map((_, i) => <Star key={i} size={12} fill="#D4AF37" />)}
                                </span>
                                & Up
                            </div>
                        </label>
                    ))}
                </div>
            </div>
        </div>
    );
}

function Badge({ label, onClick }: { label: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-1 px-2 py-1 bg-[#D4AF37]/10 border border-[#D4AF37] rounded-md text-[10px] text-white hover:bg-[#D4AF37]/20 transition-colors"
        >
            {label} <X size={10} />
        </button>
    );
}

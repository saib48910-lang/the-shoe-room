"use client";

import { motion } from "framer-motion";
import { ProductCard } from "../product/ProductCard";
import { useState } from "react";
import { LayoutGrid, List } from "lucide-react";

// Mock Data (Expanded)
const PRODUCTS = [
    { id: 1, name: "Velvet Night Elite", price: "₹14,299", image: "/images/pexels-perfect-lens-11776782.jpg" },
    { id: 2, name: "Urban Drift Pro", price: "₹16,499", image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
    { id: 3, name: "Gold Standard", price: "₹18,999", image: "/images/pexels-mallonymedia-10657971.jpg" },
    { id: 4, name: "Crimson Runner", price: "₹13,499", image: "/images/Colorful-Sneaker-Close-Up.jpg" },
    { id: 5, name: "Midnight Voyager", price: "₹15,499", image: "/images/pexels-perfect-lens-11776782.jpg" }, // Reusing image for demo
    { id: 6, name: "Solar Flare", price: "₹12,499", image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
    { id: 7, name: "Stealth Ops", price: "₹17,999", image: "/images/pexels-mallonymedia-10657971.jpg" },
    { id: 8, name: "Azure Glide", price: "₹11,999", image: "/images/Colorful-Sneaker-Close-Up.jpg" },
];

export function ProductGrid() {
    const [view, setView] = useState<"grid" | "list">("grid");
    const [sortBy, setSortBy] = useState("featured");

    return (
        <div>
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 pb-4 border-b border-white/10 gap-4">
                <p className="text-white/50 text-sm">Showing <span className="text-white font-bold">{PRODUCTS.length}</span> products</p>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-white/70">Sort by:</span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-black border border-white/20 rounded px-2 py-1 text-sm text-white focus:border-[#D4AF37] outline-none"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="newest">Newest First</option>
                        </select>
                    </div>

                    <div className="flex items-center bg-white/5 rounded-lg p-1 border border-white/10">
                        <button
                            onClick={() => setView("grid")}
                            className={`p-1.5 rounded ${view === "grid" ? "bg-[#D4AF37] text-black" : "text-white/50 hover:text-white"}`}
                        >
                            <LayoutGrid size={16} />
                        </button>
                        <button
                            onClick={() => setView("list")}
                            className={`p-1.5 rounded ${view === "list" ? "bg-[#D4AF37] text-black" : "text-white/50 hover:text-white"}`}
                        >
                            <List size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className={`grid gap-6 ${view === "grid" ? "grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
                {PRODUCTS.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
                <button className="px-8 py-3 border border-white/20 rounded-full text-white hover:bg-white/5 transition-colors text-sm font-medium">
                    Load More Products
                </button>
            </div>
        </div>
    );
}

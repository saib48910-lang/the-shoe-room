"use client";

import { motion } from "framer-motion";
import { FilterSidebar } from "@/components/collection/FilterSidebar";
import { ProductGrid } from "@/components/collection/ProductGrid";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { Search } from "lucide-react";
import { useState } from "react";
import { MobileFilter } from "@/components/collection/MobileFilter";

export default function CollectionPage() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* Header */}
            <div className="relative h-[40vh] bg-black flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[url('/images/shoe-texture.jpg')] opacity-30 bg-cover bg-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />

                <div className="relative z-10 text-center space-y-4 px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold text-white uppercase tracking-wider"
                    >
                        The <span className="text-[#D4AF37]">Collection</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-white/60 max-w-xl mx-auto"
                    >
                        Explore our exclusive range of premium footwear, crafted for those who walk their own path.
                    </motion.p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-[1400px] mx-auto px-4 py-12 flex flex-col md:flex-row gap-8">
                {/* Sidebar (Desktop) */}
                <aside className="hidden md:block w-[280px] flex-shrink-0 sticky top-24 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar">
                    <FilterSidebar />
                </aside>

                {/* Product Grid */}
                <div className="flex-1">
                    <ProductGrid />
                </div>
            </div>

            {/* Mobile Filter Trigger */}
            <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
                <MobileFilter />
            </div>

            <Footer />
        </main>
    );
}

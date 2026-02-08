"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MegaMenuProps {
    isOpen: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export function MegaMenu({ isOpen, onMouseEnter, onMouseLeave }: MegaMenuProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="absolute left-0 right-0 top-full bg-[#1a1a1a]/98 backdrop-blur-md border-t-2 border-[#D4AF37] shadow-xl z-40"
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                >
                    <div className="container mx-auto grid grid-cols-12 gap-8 py-12 px-6">

                        {/* Column 1: Categories */}
                        <div className="col-span-3 space-y-6">
                            <h3 className="text-[#D4AF37] font-serif text-lg tracking-wider border-b border-white/10 pb-2">CATEGORIES</h3>
                            <ul className="space-y-3">
                                {["Running", "Casual", "Formal", "Sports", "Boots"].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm tracking-wide"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 2: Brands */}
                        <div className="col-span-3 space-y-6">
                            <h3 className="text-[#D4AF37] font-serif text-lg tracking-wider border-b border-white/10 pb-2">BRANDS</h3>
                            <ul className="space-y-3">
                                {["Nike", "Adidas", "Puma", "Reebok"].map((brand) => (
                                    <li key={brand}>
                                        <Link
                                            href="#"
                                            className="text-white/70 hover:text-white hover:pl-2 transition-all duration-300 block text-sm tracking-wide"
                                        >
                                            {brand}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3: Featured (Wider) */}
                        <div className="col-span-6 relative group overflow-hidden rounded-lg cursor-pointer">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                            <Image
                                src="/images/pexels-nathanjhilton-4277507.jpg"
                                alt="Featured Collection"
                                width={600}
                                height={400}
                                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute bottom-6 left-6 z-20">
                                <span className="bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">NEW ARRIVAL</span>
                                <h4 className="text-white text-2xl font-bold font-serif">The Royal Oxford</h4>
                                <p className="text-white/80 text-sm mt-1">Handcrafted luxury for the modern gentleman.</p>
                            </div>
                        </div>

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

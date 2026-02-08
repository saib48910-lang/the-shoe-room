"use client";

import { Search, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { SearchModal } from "./SearchModal";
import { CartDrawer } from "./CartDrawer";
import { motion, AnimatePresence } from "framer-motion";

export function HeaderIcons() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartCount, setCartCount] = useState(3); // Mock count

    return (
        <>
            <div className="flex items-center gap-6">
                {/* Search */}
                <button
                    onClick={() => setIsSearchOpen(true)}
                    className="text-white hover:text-[#D4AF37] transition-colors duration-300"
                    aria-label="Search"
                >
                    <Search size={20} />
                </button>

                {/* User */}
                <div className="relative group">
                    <button className="text-white hover:text-[#D4AF37] transition-colors duration-300">
                        <User size={20} />
                    </button>

                    {/* Tooltip */}
                    <div className="absolute top-full right-0 mt-2 w-32 bg-[#1a1a1a] border border-[#D4AF37]/20 rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right scale-95 group-hover:scale-100 flex flex-col p-1 z-50">
                        <a href="#" className="text-sm text-white/80 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] px-3 py-2 rounded">Login</a>
                        <a href="#" className="text-sm text-white/80 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37] px-3 py-2 rounded">Sign Up</a>
                    </div>
                </div>

                {/* Cart */}
                <button
                    onClick={() => setIsCartOpen(true)}
                    className="relative text-white hover:text-[#D4AF37] transition-colors duration-300"
                    aria-label="Cart"
                >
                    <ShoppingBag size={20} />
                    <AnimatePresence>
                        {cartCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0 }}
                                className="absolute -top-2 -right-2 bg-[#D4AF37] text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full"
                            >
                                {cartCount}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
}

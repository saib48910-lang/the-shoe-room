"use client";

import { useState } from "react";
import { Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FilterSidebar } from "./FilterSidebar";

export function MobileFilter() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-[#D4AF37] text-black font-bold rounded-full shadow-lg hover:shadow-[#D4AF37]/20 transition-all active:scale-95"
            >
                <Filter size={18} /> Filters
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="absolute bottom-0 left-0 right-0 h-[85vh] bg-[#1a1a1a] rounded-t-2xl overflow-hidden flex flex-col"
                        >
                            <div className="flex items-center justify-between p-4 border-b border-white/10">
                                <h2 className="text-lg font-bold text-white">Filters</h2>
                                <button onClick={() => setIsOpen(false)} className="p-2 text-white/50 hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                                <FilterSidebar />
                            </div>

                            <div className="p-4 border-t border-white/10 flex gap-4">
                                <button onClick={() => setIsOpen(false)} className="flex-1 py-3 text-sm font-bold text-white/60 hover:text-white border border-white/10 rounded-lg">
                                    Close
                                </button>
                                <button onClick={() => setIsOpen(false)} className="flex-1 py-3 text-sm font-bold bg-[#D4AF37] text-black rounded-lg">
                                    Apply Filters
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

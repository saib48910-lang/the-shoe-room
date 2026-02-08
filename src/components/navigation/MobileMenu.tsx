"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import { X, Menu } from "lucide-react";
import { useState, useEffect } from "react";

export function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    const menuVariants: Variants = {
        closed: { x: "100%" },
        open: {
            x: 0,
            transition: {
                type: "spring",
                stiffness: 300,
                damping: 30,
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        closed: { x: 50, opacity: 0 },
        open: { x: 0, opacity: 1 }
    };

    return (
        <div className="md:hidden">
            <button
                onClick={() => setIsOpen(true)}
                className="text-white hover:text-[#D4AF37] transition-colors"
            >
                <Menu size={28} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 top-0 left-0 bg-black z-[100] flex flex-col p-8 border-l-2 border-[#D4AF37]"
                    >
                        <div className="flex justify-end mb-12">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-white/50 hover:text-[#D4AF37] transition-colors"
                            >
                                <X size={32} />
                            </button>
                        </div>

                        <nav className="flex flex-col gap-8 text-center">
                            {["Home", "Collection", "About", "Contact"].map((item) => (
                                <motion.div key={item} variants={itemVariants}>
                                    <Link
                                        href={`#${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                                        className="text-3xl font-serif text-white hover:text-[#D4AF37] transition-colors"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div variants={itemVariants} className="mt-auto text-center space-y-4">
                            <Link href="#" className="block py-3 border border-white/20 rounded text-white hover:bg-white/10">
                                Log In
                            </Link>
                            <Link href="#" className="block py-3 bg-[#D4AF37] text-black rounded font-bold hover:bg-[#b89628]">
                                Sign Up
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

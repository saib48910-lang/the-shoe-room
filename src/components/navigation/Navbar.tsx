"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { NavLinks } from "./NavLinks";
import { HeaderIcons } from "./HeaderIcons";
import { MobileMenu } from "./MobileMenu";
import { MegaMenu } from "./MegaMenu";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isCollectionOpen, setIsCollectionOpen] = useState(false);
    const { scrollY } = useScroll();

    useEffect(() => {
        const updateScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", updateScroll);
        return () => window.removeEventListener("scroll", updateScroll);
    }, []);

    return (
        <motion.header
            initial={{ height: 100, backgroundColor: "rgba(0,0,0,0)" }}
            animate={{
                height: isScrolled ? 70 : 100,
                backgroundColor: isScrolled ? "rgba(0, 0, 0, 0.85)" : "rgba(0, 0, 0, 0)",
                backdropFilter: isScrolled ? "blur(16px)" : "blur(0px)",
                boxShadow: isScrolled ? "0 4px 6px rgba(0,0,0,0.3)" : "none"
            }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center border-b border-transparent transition-colors"
            style={{
                borderBottomColor: isScrolled ? "rgba(255,255,255,0.05)" : "transparent"
            }}
            onMouseLeave={() => setIsCollectionOpen(false)}
        >
            <div className="container mx-auto px-6 flex items-center justify-between h-full">
                {/* Logo */}
                <Link href="/" className="relative z-50">
                    <motion.div
                        animate={{ scale: isScrolled ? 0.85 : 1 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="origin-left"
                    >
                        <h1 className="text-2xl font-bold tracking-widest text-white">
                            THE SHOE ROOM
                            <span className="text-[#D4AF37] block text-[0.6rem] tracking-[0.4em] font-light">CRAFTED FOR ROYALTY</span>
                        </h1>
                    </motion.div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:block">
                    <NavLinks
                        onCollectionEnter={() => setIsCollectionOpen(true)}
                        onCollectionLeave={() => setIsCollectionOpen(false)}
                    />
                </div>

                {/* Right Icons */}
                <div className="hidden md:block">
                    <HeaderIcons />
                </div>

                {/* Mobile Menu Trigger */}
                <MobileMenu />
            </div>

            {/* Mega Menu */}
            <MegaMenu
                isOpen={isCollectionOpen}
                onMouseEnter={() => setIsCollectionOpen(true)}
                onMouseLeave={() => setIsCollectionOpen(false)}
            />
        </motion.header>
    );
}

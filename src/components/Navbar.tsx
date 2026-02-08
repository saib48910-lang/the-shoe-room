"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image"; // Added Image
import Link from "next/link"; // Added Link
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Collection", href: "#collection" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#footer" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            // We can use lenis.scrollTo here if we pass the instance or just use standard behavior if lenis is global.
            // Assuming lenis is handling global scroll, manual scrollIntoView might fight with it.
            // Better approach: dispatch a custom event or rely on lenis data attributes.
            // For simplicity with the hook approach in page.tsx, we'll try to use standard scrolling but controlled.
            // Actually, let's just use window.scrollTo and let lenis intercept or handle it.
            // Lenis documentation says: lenis.scrollTo(target).
            // For now, let's stick to standard anchor behavior but prevent default to avoid jump.
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setIsOpen(false);
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b border-white/5"
        >
            <div className="relative w-[150px] md:w-[200px] h-12">
                {/* Logo - assuming logo.jpg is in public/ */}
                <Link href="#hero">
                    <Image
                        src="/images/logo.jpg"
                        alt="The Shoe Room"
                        fill
                        className="object-contain object-left mix-blend-screen invert grayscale brightness-200"
                        priority
                    />
                </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => handleScroll(e, link.href)}
                        className="text-sm font-medium tracking-wide text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                    >
                        {link.name}
                    </a>
                ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
                className="md:hidden text-foreground"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-background border-b border-white/5 p-6 flex flex-col gap-6 md:hidden shadow-xl">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-muted-foreground hover:text-primary transition-colors"
                            onClick={(e) => handleScroll(e, link.href)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </motion.nav>
    );
}

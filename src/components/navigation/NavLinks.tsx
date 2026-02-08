"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NavLinksProps {
    onCollectionEnter: () => void;
    onCollectionLeave: () => void;
}

export function NavLinks({ onCollectionEnter, onCollectionLeave }: NavLinksProps) {
    const pathname = usePathname();

    const links = [
        { name: "Home", href: "/" },
        { name: "Collection", href: "#collection", isTrigger: true },
        { name: "About", href: "#about" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
                <div
                    key={link.name}
                    className="relative group py-4" // Added py-4 to increase hover hit area
                    onMouseEnter={link.isTrigger ? onCollectionEnter : undefined}
                    onMouseLeave={link.isTrigger ? onCollectionLeave : undefined}
                >
                    <Link
                        href={link.href}
                        className={cn(
                            "text-sm font-medium tracking-[0.5px] transition-colors duration-300 relative z-10 font-[family-name:var(--font-inter)]",
                            pathname === link.href ? "text-white" : "text-white/80 hover:text-white"
                        )}
                    >
                        {link.name}
                    </Link>

                    {/* Animated Underline */}
                    <span className="absolute left-0 bottom-3 w-0 h-[2px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full ease-out" />

                    {/* Active Dot */}
                    {pathname === link.href && (
                        <motion.span
                            layoutId="activeDot"
                            className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#D4AF37] rounded-full"
                        />
                    )}
                </div>
            ))}
        </nav>
    );
}

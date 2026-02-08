"use client";

import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Breadcrumbs() {
    const pathname = usePathname();

    // Don't show on home page
    if (pathname === "/") return null;

    const segments = pathname.split("/").filter(Boolean);

    return (
        <nav className="flex items-center gap-2 text-sm text-white/50 mb-6 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-[#D4AF37] transition-colors flex items-center gap-1">
                <Home size={14} /> Home
            </Link>
            {segments.map((segment, index) => {
                const href = `/${segments.slice(0, index + 1).join("/")}`;
                const isLast = index === segments.length - 1;
                const title = segment.replace(/-/g, " ").replace(/^\w/, c => c.toUpperCase());

                return (
                    <div key={href} className="flex items-center gap-2">
                        <ChevronRight size={14} className="text-white/30" />
                        {isLast ? (
                            <span className="text-white font-medium">{title}</span>
                        ) : (
                            <Link href={href} className="hover:text-[#D4AF37] transition-colors">
                                {title}
                            </Link>
                        )}
                    </div>
                );
            })}
        </nav>
    );
}

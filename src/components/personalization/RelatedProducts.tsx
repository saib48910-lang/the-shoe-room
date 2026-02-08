"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const RELATED = [
    { id: 101, name: "Urban Drift Pro", price: "₹16,499", image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
    { id: 102, name: "Velvet Night Elite", price: "₹14,299", image: "/images/pexels-perfect-lens-11776782.jpg" },
    { id: 103, name: "Gold Standard", price: "₹18,999", image: "/images/pexels-mallonymedia-10657971.jpg" },
    { id: 104, name: "Crimson Runner", price: "₹13,499", image: "/images/Colorful-Sneaker-Close-Up.jpg" },
];

export function RelatedProducts() {
    return (
        <div className="py-8">
            <h3 className="text-lg font-bold text-white mb-6 flex flex-col gap-1">
                <span>You May Also Like</span>
                <span className="text-xs font-normal text-white/50">Based on your styling preferences</span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {RELATED.map((item, i) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="group cursor-pointer relative aspect-[4/5] rounded-lg overflow-hidden border border-white/5 bg-white/5"
                    >
                        <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="(max-width: 768px) 50vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="absolute bottom-3 left-3 right-3">
                            <h4 className="text-sm font-medium text-white truncate">{item.name}</h4>
                            <p className="text-xs text-[#D4AF37]">{item.price}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

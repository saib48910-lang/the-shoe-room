"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { WishlistButton } from "./WishlistButton";
import { AddToCartButton } from "./AddToCartButton";
import { Eye } from "lucide-react";
import { ProductDetailModal } from "./ProductDetailModal";

interface ProductCardProps {
    product: {
        id: number;
        name: string;
        price: string;
        image: string;
        secondaryImage?: string; // Optional for now
    };
    index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // 3D Tilt Logic
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;

        const xPct = mouseXPos / width - 0.5;
        const yPct = mouseYPos / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: (index % 4) * 0.1
            }}
            viewport={{ once: true, amount: 0.1 }} // Trigger earlier
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative h-[420px] w-full cursor-pointer perspective-1000"
        >
            <motion.div
                className="relative h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]/60 backdrop-blur-md shadow-lg"
                whileHover={{
                    y: -20,
                    boxShadow: "0 25px 50px -12px rgba(212, 175, 55, 0.25)",
                    borderColor: "rgba(212, 175, 55, 0.3)"
                }}
                transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            >
                {/* Wishlist Button */}
                <WishlistButton />

                {/* Badge (Mock) */}
                {index < 2 && (
                    <div className="absolute top-4 left-4 z-30 px-3 py-1 bg-[#D4AF37] text-black text-xs font-bold rounded-sm shadow-lg animate-pulse">
                        NEW ARRIVAL
                    </div>
                )}

                {/* Image Container */}
                <div className="relative h-full w-full overflow-hidden">
                    <motion.div
                        className="h-full w-full"
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover object-center"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                    </motion.div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/90 to-transparent translate-y-[40%] group-hover:translate-y-0 transition-transform duration-500 ease-out flex flex-col justify-end p-6 z-20">
                    <div className="space-y-1 mb-4">
                        <h3 className="text-xl font-bold text-white leading-tight">{product.name}</h3>
                        <div className="flex items-center justify-between">
                            <p className="text-2xl font-bold text-[#D4AF37]">{product.price}</p>
                            <div className="text-xs text-white/50 flex items-center gap-1">
                                <span className="text-[#D4AF37]">★★★★★</span> (4.8)
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 transform translate-y-4 group-hover:translate-y-0">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsModalOpen(true);
                            }}
                            className="flex items-center justify-center gap-2 py-3 bg-[#D4AF37] text-black font-bold rounded-md hover:bg-[#E4BF47] transition-colors text-sm"
                        >
                            <Eye size={16} /> Quick View
                        </button>
                        <AddToCartButton />
                    </div>
                </div>

            </motion.div>
            <ProductDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                product={{
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    description: "Experience the epitome of luxury with our handcrafted footwear. Designed for the modern connoisseur, this piece blends timeless elegance with contemporary comfort.",
                }}
            />
        </motion.div>
    );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

// Mapped Real Inventory
const PRODUCTS = [
    {
        id: 1,
        name: "Retro High OG",
        price: "₹19,999",
        image: "/images/pexels-ox-street-3848035-6540992.jpg",
    },
    {
        id: 2,
        name: "Verdant Stride",
        price: "₹14,499",
        image: "/images/Stylish-Green-and-White-Sneakers.jpg",
    },
    {
        id: 3,
        name: "Obsidian Loafer",
        price: "₹12,999",
        image: "/images/pexels-introspectivedsgn-7543639.jpg",
    },
    {
        id: 4,
        name: "Golden Stride",
        price: "₹15,499",
        image: "/images/pexels-mallonymedia-10657971.jpg",
    },
    {
        id: 5,
        name: "Royal Oxford",
        price: "₹18,999",
        image: "/images/pexels-nathanjhilton-4277507.jpg",
    },
    {
        id: 6,
        name: "Velvet Night",
        price: "₹14,299",
        image: "/images/pexels-perfect-lens-11776782.jpg",
    },
    {
        id: 7,
        name: "Crimson Runner",
        price: "₹13,499",
        image: "/images/Colorful-Sneaker-Close-Up.jpg",
    },
    {
        id: 8,
        name: "Classic Slate",
        price: "₹11,999",
        image: "/images/Stylish-Sneaker-on-Solid-Background.jpg",
    },
    {
        id: 9,
        name: "Urban Drift",
        price: "₹16,499",
        image: "/images/Stylish-Sneakers-on-Solid-Background.jpg",
    },
    {
        id: 10,
        name: "Midnight Runner",
        price: "₹14,999",
        image: "/images/StylishSneakeronSolidBackground(1).jpg",
    },
    {
        id: 11,
        name: "Street Legend",
        price: "₹17,499",
        image: "/images/pexels-hipkicks-24037520-6726160.jpg",
    },
    {
        id: 12,
        name: "Canvas Classic",
        price: "₹9,999",
        image: "/images/pexels-basiciggy-9565802.jpg",
    }
];

export function CollectionGrid() {
    const handleWhatsAppEnquiry = (productName: string, productPrice: string) => {
        const message = `Hello, I am interested in the *${productName}* priced at *${productPrice}*. Is it available at your Tirupati store?`;
        // Using the specific number provided: +91 8466865874
        const url = `https://wa.me/918466865874?text=${encodeURIComponent(message)}`;

        console.log(`WhatsApp enquiry initiated for ${productName}`);
        window.open(url, "_blank");
    };

    return (
        // Responsive Grid: 2 columns on mobile, 3 on desktop, 4 on large screens
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {PRODUCTS.map((product) => (
                <motion.div
                    key={product.id}
                    className="group relative cursor-pointer overflow-hidden rounded-lg bg-black/50"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    viewport={{ once: true }}
                >
                    {/* Image Container with Fixed Aspect Ratio 4:5 */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-transparent transition-colors duration-300 group-hover:border-[#D4AF37]">
                        <motion.div
                            className="h-full w-full"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                                priority={product.id <= 4}
                            />
                        </motion.div>

                        {/* Overlay & Quick View - Harvest Gold Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#D4AF37]/10 z-10 click-through-none">
                            <button
                                onClick={() => handleWhatsAppEnquiry(product.name, product.price)}
                                className="flex items-center gap-2 px-4 md:px-6 py-2 bg-[#25D366] backdrop-blur-md border border-white/20 rounded-full text-white font-medium hover:bg-[#128C7E] transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-xl text-xs md:text-sm animate-pulse hover:animate-none"
                            >
                                <MessageCircle size={16} />
                                <span>Enquire</span>
                            </button>
                        </div>

                        {/* Product Info Slide-up */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black via-black/80 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 delay-100 z-20 pointer-events-none">
                            <h3 className="text-sm md:text-lg font-bold text-white mb-1 tracking-wide truncate">{product.name}</h3>
                            <p className="text-[#D4AF37] font-medium text-xs md:text-base">{product.price}</p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}

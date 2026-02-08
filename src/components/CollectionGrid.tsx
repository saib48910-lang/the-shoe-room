"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./product/ProductCard";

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
    return (
        // Responsive Grid: 2 columns on mobile, 3 on desktop, 4 on large screens
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {PRODUCTS.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
            ))}
        </div>
    );
}

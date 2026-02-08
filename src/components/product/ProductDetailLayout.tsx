"use client";

import { useState } from "react";
import { Product360Viewer } from "./Product360Viewer";
import { ColorSwitcher } from "./ColorSwitcher";
import { AddToCartButton } from "./AddToCartButton";
import { SizeRecommendation } from "../personalization/SizeRecommendation";
import { RelatedProducts } from "../personalization/RelatedProducts";
import { UrgencyIndicators } from "../social/UrgencyIndicators";
import { ReviewList } from "../reviews/ReviewList";
import { Smartphone } from "lucide-react";
import Link from "next/link";

interface ProductDetailLayoutProps {
    product: {
        name: string;
        price: string;
        description: string;
        images?: string[];
        image: string;
    };
}

const COLORS = [
    { id: "black", name: "Midnight Black", hex: "#1a1a1a" },
    { id: "white", name: "Classic White", hex: "#ffffff" },
    { id: "red", name: "Crimson Red", hex: "#ef4444" },
    { id: "gold", name: "Royal Gold", hex: "#D4AF37" },
];

export function ProductDetailLayout({ product }: ProductDetailLayoutProps) {
    const [selectedColor, setSelectedColor] = useState("black");
    const [selectedSize, setSelectedSize] = useState("US 9");

    const images = product.images || Array.from({ length: 36 }).map((_, i) => product.image);

    return (
        <div className="flex flex-col md:flex-row h-full">
            {/* Left: 360 Viewer */}
            <div className="w-full md:w-[60%] bg-[#f0f0f0] relative flex items-center justify-center p-8 min-h-[500px] md:min-h-auto">
                <Product360Viewer images={images} autoRotate={true} />

                {/* AR Placeholder */}
                <div className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-auto">
                    <button className="flex items-center gap-3 px-4 py-3 bg-white/90 backdrop-blur-md rounded-lg shadow-lg hover:shadow-xl transition-all border border-[#D4AF37]/30 group w-full md:w-auto justify-center">
                        <div className="p-2 bg-[#D4AF37]/10 rounded-full group-hover:bg-[#D4AF37]/20 transition-colors">
                            <Smartphone size={20} className="text-[#D4AF37]" />
                        </div>
                        <div className="text-left">
                            <div className="text-xs font-bold text-gray-900">View in Your Space</div>
                            <div className="text-[10px] text-gray-500">Augmented Reality</div>
                        </div>
                    </button>
                </div>
            </div>

            {/* Right: Product Details */}
            <div className="w-full md:w-[40%] bg-[#1a1a1a] p-6 md:p-10 overflow-y-auto border-l border-white/5">
                <div className="space-y-6">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{product.name}</h1>
                        <div className="flex items-center justify-between">
                            <span className="text-2xl text-[#D4AF37] font-medium">{product.price}</span>
                            <span className="text-sm text-white/60">★★★★★ (4.8)</span>
                        </div>
                    </div>

                    <p className="text-white/70 leading-relaxed text-sm md:text-base">
                        {product.description}
                    </p>

                    <div className="space-y-4">
                        <ColorSwitcher
                            colors={COLORS}
                            selectedColor={selectedColor}
                            onSelect={setSelectedColor}
                        />
                    </div>

                    {/* Size Selector */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-white/80">Select Size</span>
                            <button className="text-xs text-[#D4AF37] hover:underline">Size Guide</button>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"].map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-2 rounded-md text-sm border transition-all ${selectedSize === size
                                        ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]"
                                        : "border-white/10 text-white/60 hover:border-white/30"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                        {/* AI Size Recommendation */}
                        <div className="pt-2">
                            <SizeRecommendation />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                        <Link href="/checkout">
                            <AddToCartButton />
                        </Link>
                        <p className="text-xs text-white/40 text-center mt-3">
                            Free shipping on all premium orders.
                        </p>
                        <UrgencyIndicators />
                    </div>

                    {/* Related Products */}
                    <div className="pt-6 border-t border-white/10">
                        <RelatedProducts />
                    </div>

                    {/* Reviews */}
                    <div className="pt-6 border-t border-white/10">
                        <ReviewList />
                    </div>
                </div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface ReviewSummaryProps {
    rating: number;
    totalReviews: number;
    distribution: { [key: number]: number }; // e.g., { 5: 159, 4: 52 ... }
}

export function ReviewSummary({ rating, totalReviews, distribution }: ReviewSummaryProps) {
    const recommendedPercent = 93; // Could be calculated or passed in

    return (
        <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Customer Reviews</h2>

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                {/* Big Rating */}
                <div className="text-center md:text-left min-w-[140px]">
                    <div className="text-6xl font-bold text-white leading-none mb-2">{rating.toFixed(1)}</div>
                    <div className="flex justify-center md:justify-start gap-1 mb-2 text-[#D4AF37]">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={20} fill={s <= Math.round(rating) ? "#D4AF37" : "transparent"} strokeWidth={s <= Math.round(rating) ? 0 : 1} />
                        ))}
                    </div>
                    <div className="text-sm text-white/50">Based on {totalReviews} reviews</div>
                </div>

                {/* Bars */}
                <div className="flex-1 w-full space-y-3">
                    {[5, 4, 3, 2, 1].map((star) => {
                        const count = distribution[star] || 0;
                        const percent = (count / totalReviews) * 100;
                        return (
                            <div key={star} className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1 w-8 text-white">
                                    {star} <Star size={12} fill="white" className="text-white" />
                                </div>
                                <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${percent}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="h-full bg-[#D4AF37]"
                                    />
                                </div>
                                <div className="w-20 text-right text-white/40">
                                    {Math.round(percent)}% ({count})
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Recommendation */}
                <div className="hidden md:flex flex-col items-center justify-center border-l border-white/10 pl-8 min-w-[140px]">
                    <div className="text-4xl font-bold text-green-500 mb-1">{recommendedPercent}%</div>
                    <div className="text-xs text-white/60 text-center uppercase tracking-wide">of customers recommend this</div>
                </div>
            </div>
        </div>
    );
}

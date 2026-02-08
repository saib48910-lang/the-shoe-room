"use client";

import { useState } from "react";
import { ReviewSummary } from "./ReviewSummary";
import { ReviewCard } from "./ReviewCard";
import { WriteReviewModal } from "./WriteReviewModal";
import { Filter, Star } from "lucide-react";

// Mock Data
const REVIEWS = [
    {
        id: 1,
        author: "Amit S.",
        date: "2 weeks ago",
        rating: 5,
        title: "Perfect for daily wear!",
        content: "These shoes exceeded my expectations. The fit is true to size and incredibly comfortable even after 8 hours of continuous wear. The leather quality is premium and the finish is flawless. Highly recommended for anyone looking for style and comfort.",
        verified: true,
        helpful: 45,
        unhelpful: 2,
        meta: { size: "UK 9", fit: "True to Size", quality: "Excellent" },
        photos: ["/images/Stylish-Sneakers-on-Solid-Background.jpg", "/images/Colorful-Sneaker-Close-Up.jpg"],
        reply: "Thank you for your wonderful feedback, Amit! We're thrilled to hear you're enjoying the comfort and quality."
    },
    {
        id: 2,
        author: "Sarah J.",
        date: "1 month ago",
        rating: 4,
        title: "Great style, runs slightly small",
        content: "Absolutely love the design. The gold accents are stunning. However, I found them to run a bit tight around the toe box. I'd initiate an exchange for a half size up if available, but they loosened up after a week.",
        verified: true,
        helpful: 12,
        unhelpful: 0,
        meta: { size: "UK 7", fit: "Runs Small", quality: "Very Good" }
    }
];

export function ReviewList() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState("all");
    const [sort, setSort] = useState("recent");

    return (
        <div className="py-12 bg-black/50">
            <div className="max-w-4xl mx-auto px-4">
                <ReviewSummary
                    rating={4.6}
                    totalReviews={234}
                    distribution={{ 5: 159, 4: 52, 3: 18, 2: 4, 1: 1 }}
                />

                {/* Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-center mt-12 mb-8 gap-4 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-4">
                        <select
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All Stars</option>
                            <option value="5">5 Stars</option>
                            <option value="4">4 Stars</option>
                            <option value="3">3 Stars</option>
                        </select>
                        <select
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] outline-none"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="recent">Most Recent</option>
                            <option value="highest">Highest Rated</option>
                            <option value="lowest">Lowest Rated</option>
                        </select>
                    </div>

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="px-6 py-2 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] transition-colors flex items-center gap-2"
                    >
                        <Star size={16} fill="black" /> Write a Review
                    </button>
                </div>

                {/* Reviews */}
                <div className="space-y-4">
                    {REVIEWS.map(review => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </div>
            </div>

            <WriteReviewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}

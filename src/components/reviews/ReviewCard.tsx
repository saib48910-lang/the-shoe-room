"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle, ThumbsUp, ThumbsDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface Review {
    id: number;
    author: string;
    avatar?: string;
    date: string;
    rating: number;
    title: string;
    content: string;
    photos?: string[];
    verified: boolean;
    helpful: number;
    unhelpful: number;
    meta: {
        size: string;
        fit: string;
        quality: string;
    };
    reply?: string;
}

export function ReviewCard({ review }: { review: Review }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [vote, setVote] = useState<"up" | "down" | null>(null);

    const handleVote = (type: "up" | "down") => {
        if (vote === type) setVote(null);
        else setVote(type);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="border-b border-white/10 py-8 last:border-0"
        >
            <div className="flex flex-col md:flex-row gap-6">
                {/* Author Info */}
                <div className="md:w-48 flex-shrink-0 flex md:flex-col items-center md:items-start gap-3">
                    <div className="flex items-center gap-3 md:gap-0 md:flex-col md:items-start">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B59230] flex items-center justify-center text-black font-bold text-lg">
                            {review.avatar ? (
                                <Image src={review.avatar} alt={review.author} width={48} height={48} className="rounded-full" />
                            ) : (
                                review.author.split(" ").map(n => n[0]).join("")
                            )}
                        </div>
                        <div className="mt-0 md:mt-2">
                            <div className="font-bold text-white text-sm">{review.author}</div>
                            <div className="text-xs text-white/50">{review.date}</div>
                        </div>
                    </div>
                    {review.verified && (
                        <div className="flex items-center gap-1 text-[10px] text-green-500 font-bold mt-1 bg-green-500/10 px-2 py-1 rounded-full">
                            <CheckCircle size={10} /> Verified Purchase
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="flex text-[#D4AF37]">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={16} fill={i < review.rating ? "#D4AF37" : "transparent"} strokeWidth={i < review.rating ? 0 : 1} />
                            ))}
                        </div>
                    </div>

                    <h3 className="font-bold text-white text-lg">{review.title}</h3>

                    <div className={`text-white/70 text-sm leading-relaxed ${!isExpanded ? "line-clamp-3" : ""}`}>
                        {review.content}
                    </div>
                    {review.content.length > 150 && (
                        <button onClick={() => setIsExpanded(!isExpanded)} className="text-xs text-[#D4AF37] hover:underline font-bold">
                            {isExpanded ? "Show Less" : "Read More"}
                        </button>
                    )}

                    {/* Photos */}
                    {review.photos && review.photos.length > 0 && (
                        <div className="flex gap-2 mt-4">
                            {review.photos.map((photo, i) => (
                                <div key={i} className="w-20 h-20 rounded-lg overflow-hidden relative cursor-pointer hover:opacity-80 transition-opacity border border-white/10">
                                    <Image src={photo} alt="Review" fill className="object-cover" />
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Meta */}
                    <div className="flex flex-wrap gap-4 mt-4 py-3 border-y border-white/5 text-xs text-white/60">
                        <div><span className="text-white/40">Purchased:</span> {review.meta.size}</div>
                        <div className="flex items-center gap-2"><span className="text-white/40">Fit:</span> <div className="w-2 h-2 rounded-full bg-green-500" /> {review.meta.fit}</div>
                        <div><span className="text-white/40">Quality:</span> {review.meta.quality}</div>
                    </div>

                    {/* Helpful & Reply */}
                    <div className="flex justify-between items-center pt-2">
                        <div className="flex gap-4">
                            <button onClick={() => handleVote("up")} className={`flex items-center gap-1 text-xs transition-colors ${vote === "up" ? "text-[#D4AF37]" : "text-white/40 hover:text-white"}`}>
                                <ThumbsUp size={14} /> Helpful ({review.helpful + (vote === "up" ? 1 : 0)})
                            </button>
                            <button onClick={() => handleVote("down")} className={`flex items-center gap-1 text-xs transition-colors ${vote === "down" ? "text-red-400" : "text-white/40 hover:text-white"}`}>
                                <ThumbsDown size={14} /> ({review.unhelpful + (vote === "down" ? 1 : 0)})
                            </button>
                        </div>
                    </div>

                    {/* Admin Reply */}
                    {review.reply && (
                        <div className="mt-4 bg-white/5 p-4 rounded-xl border-l-2 border-[#D4AF37]">
                            <div className="text-xs font-bold text-[#D4AF37] mb-1">The Shoe Room replied:</div>
                            <div className="text-xs text-white/70 italic">"{review.reply}"</div>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

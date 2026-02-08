"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Upload, Check } from "lucide-react";
import { useState } from "react";

export function WriteReviewModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [form, setForm] = useState({
        title: "",
        content: "",
        size: "",
        fit: "True to size",
        recommend: true
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setRating(0);
                setForm({ title: "", content: "", size: "", fit: "True to size", recommend: true });
            }, 2000);
        }, 1500);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-4 md:inset-auto md:top-10 md:left-1/2 md:-translate-x-1/2 md:w-[600px] bg-[#1a1a1a] border border-white/10 rounded-2xl z-[101] overflow-hidden"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h2 className="text-xl font-bold text-white">Write a Review</h2>
                            <button onClick={onClose} className="text-white/50 hover:text-white"><X size={20} /></button>
                        </div>

                        {/* Content */}
                        <div className="p-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                            {isSuccess ? (
                                <div className="text-center py-10 space-y-4">
                                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                                        <Check size={40} className="text-green-500" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white">Thank You!</h3>
                                    <p className="text-white/60">Your review has been submitted and is pending approval.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Star Rating */}
                                    <div className="text-center space-y-2">
                                        <div className="text-sm text-white/60">How would you rate your purchase?</div>
                                        <div className="flex justify-center gap-2">
                                            {[1, 2, 3, 4, 5].map((s) => (
                                                <button
                                                    key={s}
                                                    type="button"
                                                    onMouseEnter={() => setHoverRating(s)}
                                                    onMouseLeave={() => setHoverRating(0)}
                                                    onClick={() => setRating(s)}
                                                    className="transition-transform hover:scale-110"
                                                >
                                                    <Star
                                                        size={32}
                                                        fill={s <= (hoverRating || rating) ? "#D4AF37" : "transparent"}
                                                        strokeWidth={s <= (hoverRating || rating) ? 0 : 1}
                                                        className={s <= (hoverRating || rating) ? "text-[#D4AF37]" : "text-white/30"}
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                        <div className="text-[#D4AF37] text-sm font-bold min-h-[20px]">
                                            {["", "Poor", "Fair", "Average", "Good", "Excellent"][hoverRating || rating]}
                                        </div>
                                    </div>

                                    {/* Text Fields */}
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-white mb-2">Review Title</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="Short summary of your experience"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-[#D4AF37]"
                                                value={form.title}
                                                onChange={e => setForm({ ...form, title: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-white mb-2">Your Review</label>
                                            <textarea
                                                required
                                                rows={4}
                                                minLength={50}
                                                placeholder="What did you like or dislike? How was the fit?"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-[#D4AF37]"
                                                value={form.content}
                                                onChange={e => setForm({ ...form, content: e.target.value })}
                                            />
                                            <div className="text-right text-xs text-white/30 mt-1">{form.content.length} / 500</div>
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-white mb-2">Size Purchased</label>
                                            <select
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                                                value={form.size}
                                                onChange={e => setForm({ ...form, size: e.target.value })}
                                            >
                                                <option value="">Select Size</option>
                                                {["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"].map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-white mb-2">Fit</label>
                                            <select
                                                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none"
                                                value={form.fit}
                                                onChange={e => setForm({ ...form, fit: e.target.value })}
                                            >
                                                <option>Runs Small</option>
                                                <option>True to Size</option>
                                                <option>Runs Large</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Photo Upload Placeholder */}
                                    <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center hover:border-[#D4AF37]/50 transition-colors cursor-pointer group">
                                        <Upload size={24} className="mx-auto text-white/30 group-hover:text-[#D4AF37] mb-2" />
                                        <p className="text-sm text-white/60">Click to upload photos (Optional)</p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={form.recommend}
                                            onChange={e => setForm({ ...form, recommend: e.target.checked })}
                                            className="accent-[#D4AF37]"
                                        />
                                        <span className="text-sm text-white/80">I recommend this product</span>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting || rating === 0}
                                        className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        {isSubmitting ? "Submitting..." : "Submit Review"}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

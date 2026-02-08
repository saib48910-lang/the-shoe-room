"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ShieldCheck, CreditCard } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { TrustBadges } from "@/components/social/TrustBadges";

interface OrderSummaryProps {
    subtotal: number;
    discount: number;
    shipping: number;
}

export function OrderSummary({ subtotal, discount, shipping }: OrderSummaryProps) {
    const [promoCode, setPromoCode] = useState("");
    const [isApplied, setIsApplied] = useState(false);

    const handleApplyPromo = () => {
        if (promoCode.trim().toUpperCase() === "NEW10") {
            setIsApplied(true);
        } else {
            alert("Invalid Code"); // Ideally utilize toast
        }
    };

    const gst = Math.round((subtotal - discount) * 0.18);
    const total = subtotal - discount + shipping + gst;

    return (
        <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 space-y-6 sticky top-24">
            <h2 className="text-xl font-bold text-white">Order Summary</h2>

            {/* Calculations */}
            <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                </div>
                {isApplied && (
                    <div className="flex justify-between text-green-500">
                        <span>Discount (NEW10)</span>
                        <span>-₹{(2850).toLocaleString()}</span>
                    </div>
                )}
                <div className="flex justify-between text-white/60">
                    <span>Shipping</span>
                    <span className="text-green-500">{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between text-white/60">
                    <span>GST (18%)</span>
                    <span>₹{gst.toLocaleString()}</span>
                </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                <span className="text-white font-bold">Total</span>
                <span className="text-2xl font-bold text-[#D4AF37]">₹{total.toLocaleString()}</span>
            </div>

            {/* Promo Code */}
            <div className="space-y-2">
                <label className="text-xs text-white/50 uppercase font-bold tracking-wider">Promo Code</label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-[#D4AF37] outline-none placeholder-white/30 uppercase"
                        disabled={isApplied}
                    />
                    <button
                        onClick={handleApplyPromo}
                        disabled={!promoCode || isApplied}
                        className="px-4 bg-white/10 text-white text-sm font-bold rounded-lg hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isApplied ? <Check size={16} className="text-green-500" /> : "Apply"}
                    </button>
                </div>
                {isApplied && <p className="text-xs text-green-500">Code applied successfully!</p>}
            </div>

            {/* Checkout Button */}
            <Link href="/checkout" className="block w-full">
                <button className="w-full py-4 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] transition-all transform active:scale-[0.98] flex items-center justify-center gap-2">
                    Proceed to Checkout <ArrowRight size={18} />
                </button>
            </Link>

            {/* Trust Badges */}
            <div className="space-y-3 pt-4">
                <div className="flex items-center gap-2 text-xs text-white/50">
                    <ShieldCheck size={14} className="text-green-500" /> Secure Checkout
                </div>
                <div className="flex items-center gap-2 text-xs text-white/50">
                    <CreditCard size={14} className="text-[#D4AF37]" /> Accepted: VISA, MasterCard, UPI
                </div>
            </div>
            {/* Trust Badges */}
            <TrustBadges />
        </div>
    );
}

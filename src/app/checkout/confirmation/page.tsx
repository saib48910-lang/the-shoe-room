"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Truck, Package, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { useEffect } from "react";

// Confetti Component (Basic Implementation)
const Confetti = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: -10, x: Math.random() * 100 + "%", opacity: 1, rotate: 0 }}
                    animate={{ y: "110vh", rotate: 360 }}
                    transition={{ duration: Math.random() * 2 + 2, delay: Math.random() * 0.5, repeat: Infinity }}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                        backgroundColor: ["#D4AF37", "#ffffff", "#000000"][Math.floor(Math.random() * 3)],
                        left: Math.random() * 100 + "%"
                    }}
                />
            ))}
        </div>
    );
};

export default function OrderConfirmationPage() {
    useEffect(() => {
        // Play success sound
        const audio = new Audio("/sounds/success.mp3"); // Ensure this file exists or remove
        // audio.play().catch(e => console.log("Audio play failed", e));
    }, []);

    return (
        <main className="min-h-screen bg-background text-foreground relative overflow-hidden">
            <Navbar />

            <Confetti />

            <div className="max-w-2xl mx-auto px-4 py-20 md:py-32 relative z-10 text-center">
                <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                >
                    <CheckCircle size={48} className="text-black" />
                </motion.div>

                <h1 className="text-4xl font-bold text-white mb-4">Order Placed Successfully!</h1>
                <p className="text-white/60 text-lg mb-8">Thank you for your purchase. Your order <span className="text-[#D4AF37] font-bold">#TS-4523</span> has been confirmed.</p>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-8 text-left">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 bg-white/10 rounded-full">
                            <Truck className="text-[#D4AF37]" size={24} />
                        </div>
                        <div>
                            <div className="text-sm text-white/50">Estimated Delivery</div>
                            <div className="font-bold text-white text-lg">Feb 11, 2026</div>
                        </div>
                    </div>

                    <div className="space-y-4 border-t border-white/10 pt-6">
                        <div className="flex justify-between">
                            <span className="text-white/60">Email Confirmation</span>
                            <span className="text-white">rajesh.kumar@email.com</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-white/60">Payment Method</span>
                            <span className="text-white">Visa ending in 4242</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-white/60">Total Amount</span>
                            <span className="text-[#D4AF37] font-bold">₹30,359</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="/account">
                        <button className="px-8 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-all flex items-center gap-2">
                            <Package size={18} /> Track Order
                        </button>
                    </Link>
                    <Link href="/collection">
                        <button className="px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] transition-all flex items-center gap-2 shadow-lg hover:shadow-[#D4AF37]/20">
                            Continue Shopping <ArrowRight size={18} />
                        </button>
                    </Link>
                </div>
            </div>

            <Footer />
        </main>
    );
}

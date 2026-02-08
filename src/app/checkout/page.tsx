"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Truck, CreditCard, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
    const [step, setStep] = useState(1);
    const [selectedAddress, setSelectedAddress] = useState(1);
    const [selectedDelivery, setSelectedDelivery] = useState("express");
    const [selectedPayment, setSelectedPayment] = useState("card");

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <div className="max-w-[1000px] mx-auto px-4 py-12 md:py-20 text-white">
                <CheckoutSteps currentStep={step} />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Form Area */}
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                    <h2 className="text-2xl font-bold mb-6">Select Delivery Address</h2>

                                    <div className="space-y-4">
                                        {[1, 2].map((id) => (
                                            <div
                                                key={id}
                                                onClick={() => setSelectedAddress(id)}
                                                className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedAddress === id ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-white/10 bg-white/5 hover:border-white/30"
                                                    }`}
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="flex gap-3">
                                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-1 ${selectedAddress === id ? "border-[#D4AF37]" : "border-white/30"}`}>
                                                            {selectedAddress === id && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold flex items-center gap-2">
                                                                Rajesh Kumar {id === 1 && <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/60">HOME</span>}
                                                            </div>
                                                            <p className="text-sm text-white/60 mt-1">#123, MG Road, Koramangala, Bangalore, Karnataka 560034</p>
                                                            <p className="text-sm text-white/60 mt-1">+91 98765 43210</p>
                                                        </div>
                                                    </div>
                                                    <button className="text-xs text-[#D4AF37] hover:underline">Edit</button>
                                                </div>
                                            </div>
                                        ))}

                                        <button className="w-full py-3 border border-dashed border-white/20 rounded-xl text-white/60 hover:text-white hover:border-white/40 transition-colors">
                                            + Add New Address
                                        </button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                    <h2 className="text-2xl font-bold mb-6">Delivery Options</h2>
                                    <div className="space-y-4">
                                        {[
                                            { id: "standard", label: "Standard Delivery", price: "FREE", eta: "Feb 15", desc: "5-7 business days" },
                                            { id: "express", label: "Express Delivery", price: "₹99", eta: "Feb 11", desc: "2-3 business days", popular: true },
                                            { id: "sameday", label: "Same Day Delivery", price: "₹199", eta: "Today 9 PM", desc: "Available in Bangalore" }
                                        ].map((opt) => (
                                            <div
                                                key={opt.id}
                                                onClick={() => setSelectedDelivery(opt.id)}
                                                className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedDelivery === opt.id ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-white/10 bg-white/5 hover:border-white/30"
                                                    }`}
                                            >
                                                <div className="flex justify-between items-center">
                                                    <div className="flex gap-3">
                                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedDelivery === opt.id ? "border-[#D4AF37]" : "border-white/30"}`}>
                                                            {selectedDelivery === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold flex items-center gap-2">
                                                                {opt.label} {opt.popular && <span className="text-[10px] bg-[#D4AF37] text-black px-2 py-0.5 rounded font-bold">POPULAR</span>}
                                                            </div>
                                                            <p className="text-sm text-white/60">{opt.desc}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <div className="font-bold text-[#D4AF37]">{opt.price}</div>
                                                        <div className="text-xs text-white/40">By {opt.eta}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                    <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                                    <div className="space-y-4">
                                        {[
                                            { id: "card", label: "Credit / Debit Card", icon: <CreditCard size={18} /> },
                                            { id: "upi", label: "UPI (Google Pay, PhonePe)", icon: <ShieldCheck size={18} /> },
                                            { id: "cod", label: "Cash on Delivery", icon: <Truck size={18} /> }
                                        ].map((opt) => (
                                            <div
                                                key={opt.id}
                                                onClick={() => setSelectedPayment(opt.id)}
                                                className={`p-4 border rounded-xl cursor-pointer transition-all ${selectedPayment === opt.id ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-white/10 bg-white/5 hover:border-white/30"
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPayment === opt.id ? "border-[#D4AF37]" : "border-white/30"}`}>
                                                        {selectedPayment === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />}
                                                    </div>
                                                    <div className="flex items-center gap-2 font-bold">
                                                        {opt.icon} {opt.label}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {selectedPayment === "card" && (
                                        <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded-xl space-y-4 animate-in fade-in slide-in-from-top-2">
                                            <input type="text" placeholder="Card Number" className="w-full bg-black/40 border border-white/10 rounded-lg p-3 outline-none focus:border-[#D4AF37]" />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input type="text" placeholder="MM/YY" className="bg-black/40 border border-white/10 rounded-lg p-3 outline-none focus:border-[#D4AF37]" />
                                                <input type="text" placeholder="CVV" className="bg-black/40 border border-white/10 rounded-lg p-3 outline-none focus:border-[#D4AF37]" />
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                    <h2 className="text-2xl font-bold mb-6">Review Order</h2>
                                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 space-y-6">
                                        <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                            <div>
                                                <h3 className="text-neutral-400 text-sm mb-1">Shipping To</h3>
                                                <p className="font-bold">Rajesh Kumar</p>
                                                <p className="text-sm text-white/60">#123, MG Road, Bangalore</p>
                                            </div>
                                            <button onClick={() => setStep(1)} className="text-xs text-[#D4AF37] hover:underline">Change</button>
                                        </div>

                                        <div className="flex justify-between items-start border-b border-white/10 pb-4">
                                            <div>
                                                <h3 className="text-neutral-400 text-sm mb-1">Delivery Method</h3>
                                                <p className="font-bold">Express Delivery (₹99)</p>
                                                <p className="text-sm text-white/60">Expected: Feb 11</p>
                                            </div>
                                            <button onClick={() => setStep(2)} className="text-xs text-[#D4AF37] hover:underline">Change</button>
                                        </div>

                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-neutral-400 text-sm mb-1">Payment</h3>
                                                <p className="font-bold">Credit Card ending in 4242</p>
                                            </div>
                                            <button onClick={() => setStep(3)} className="text-xs text-[#D4AF37] hover:underline">Change</button>
                                        </div>
                                    </div>

                                    <div className="mt-6 flex items-start gap-3">
                                        <input type="checkbox" className="mt-1 accent-[#D4AF37]" />
                                        <p className="text-sm text-white/60">I agree to the <span className="text-[#D4AF37] underline">Terms and Conditions</span> and <span className="text-[#D4AF37] underline">Privacy Policy</span>.</p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <div className="flex gap-4 pt-8 border-t border-white/10 mt-8">
                            {step > 1 && (
                                <button
                                    onClick={prevStep}
                                    className="px-6 py-3 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors font-bold"
                                >
                                    Back
                                </button>
                            )}

                            {step < 4 ? (
                                <button
                                    onClick={nextStep}
                                    className="flex-1 px-6 py-3 bg-[#D4AF37] text-black rounded-lg hover:bg-[#E4BF47] transition-colors font-bold"
                                >
                                    Continue
                                </button>
                            ) : (
                                <Link href="/account" className="flex-1 text-center">
                                    <button className="w-full px-6 py-3 bg-green-500 text-black rounded-lg hover:bg-green-400 transition-colors font-bold shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                                        Place Order
                                    </button>
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Order Summary Recap */}
                    <div className="bg-[#1a1a1a] border border-white/10 rounded-xl p-6 h-fit sticky top-24">
                        <h3 className="font-bold text-white mb-4">Order Details</h3>
                        <div className="space-y-3 mb-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex gap-3">
                                    <div className="w-12 h-12 bg-white/10 rounded-md overflow-hidden relative">
                                        <img src="/images/Stylish-Sneakers-on-Solid-Background.jpg" className="object-cover w-full h-full" alt="shoe" />
                                        <div className="absolute top-0 right-0 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-bl">1</div>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-bold text-white">Velvet Night Elite</div>
                                        <div className="text-xs text-white/50">UK 9 • Black</div>
                                    </div>
                                    <div className="text-sm font-bold text-white">₹14,299</div>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-2 pt-4 border-t border-white/10 text-sm">
                            <div className="flex justify-between text-white/60"><span>Subtotal</span><span>₹44,297</span></div>
                            <div className="flex justify-between text-white/60"><span>Shipping</span><span>{selectedDelivery === "express" ? "₹99" : "FREE"}</span></div>
                            <div className="flex justify-between text-white font-bold text-lg pt-2 border-t border-white/10"><span>Total</span><span className="text-[#D4AF37]">₹44,396</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

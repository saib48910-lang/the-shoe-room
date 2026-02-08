"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Ruler, Activity, Check } from "lucide-react";
import { useState } from "react";

interface SizeQuizModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SizeQuizModal({ isOpen, onClose }: SizeQuizModalProps) {
    const [step, setStep] = useState(1);
    const totalSteps = 4;

    // Quiz State
    const [currentSize, setCurrentSize] = useState("9");
    const [fit, setFit] = useState<"tight" | "perfect" | "loose" | null>(null);
    const [width, setWidth] = useState<"narrow" | "standard" | "wide">("standard");
    const [brands, setBrands] = useState<string[]>([]);

    const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps + 1));
    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const toggleBrand = (brand: string) => {
        if (brands.includes(brand)) {
            setBrands(brands.filter(b => b !== brand));
        } else {
            setBrands([...brands, brand]);
        }
    };

    // Mock Recommendation Result
    const recommendedSize = fit === "tight" ? parseFloat(currentSize) + 0.5 : currentSize;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/90 backdrop-blur-md z-[110]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto z-[111] max-w-lg h-fit bg-[#1a1a1a] border border-[#D4AF37]/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <span className="text-2xl">🤖</span> AI Fit Finder
                                </h3>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="text-xs text-[#D4AF37]">Step {Math.min(step, totalSteps)} of {totalSteps}</div>
                                    <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-[#D4AF37]"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(Math.min(step, totalSteps) / totalSteps) * 100}%` }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors"><X size={20} className="text-white" /></button>
                        </div>

                        {/* Content */}
                        <div className="p-8 min-h-[300px] flex flex-col justify-center">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <h4 className="text-lg font-medium text-white mb-6">What's your usual shoe size?</h4>
                                        <div className="grid grid-cols-3 gap-3 mb-6">
                                            {["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"].map(s => (
                                                <button
                                                    key={s}
                                                    onClick={() => setCurrentSize(s)}
                                                    className={`py-3 rounded-lg border transition-all ${currentSize === s ? "bg-[#D4AF37] text-black border-[#D4AF37] font-bold" : "bg-transparent text-white border-white/20 hover:border-[#D4AF37]"}`}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <h4 className="text-lg font-medium text-white mb-6">How do they typically fit?</h4>
                                        <div className="grid grid-cols-3 gap-4">
                                            {[
                                                { id: "tight", label: "Too Tight", icon: "😣" },
                                                { id: "perfect", label: "Perfect", icon: "😊" },
                                                { id: "loose", label: "Too Loose", icon: "😐" }
                                            ].map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    onClick={() => setFit(opt.id as any)}
                                                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${fit === opt.id ? "bg-[#D4AF37]/20 border-[#D4AF37]" : "border-white/10 hover:border-white/30"}`}
                                                >
                                                    <span className="text-3xl">{opt.icon}</span>
                                                    <span className={`text-sm ${fit === opt.id ? "text-[#D4AF37]" : "text-white/70"}`}>{opt.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <h4 className="text-lg font-medium text-white mb-6">How wide are your feet?</h4>
                                        <div className="space-y-3">
                                            {["narrow", "standard", "wide"].map((w) => (
                                                <button
                                                    key={w}
                                                    onClick={() => setWidth(w as any)}
                                                    className={`w-full text-left px-5 py-4 rounded-xl border flex items-center justify-between transition-all ${width === w ? "bg-[#D4AF37]/10 border-[#D4AF37]" : "border-white/10 hover:border-white/30"}`}
                                                >
                                                    <span className="capitalize text-white">{w}</span>
                                                    {width === w && <Check size={18} className="text-[#D4AF37]" />}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="mt-6 p-4 bg-white/5 rounded-lg flex items-center gap-3 text-sm text-white/60">
                                            <Ruler size={16} />
                                            <span className="underline cursor-pointer hover:text-[#D4AF37]">How to measure your feet guide</span>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 4 && (
                                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                                        <h4 className="text-lg font-medium text-white mb-6">Which brands fit you well?</h4>
                                        <div className="grid grid-cols-2 gap-3 mb-6">
                                            {["Nike", "Adidas", "Puma", "New Balance"].map(brand => (
                                                <button
                                                    key={brand}
                                                    onClick={() => toggleBrand(brand)}
                                                    className={`px-4 py-3 rounded-lg border text-sm transition-all text-left flex justify-between items-center ${brands.includes(brand) ? "bg-white text-black border-white" : "border-white/20 text-white/70 hover:border-white/40"}`}
                                                >
                                                    {brand}
                                                    {brands.includes(brand) && <Check size={14} />}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 5 && (
                                    <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                                        <Activity className="mx-auto text-[#D4AF37] mb-4 animate-bounce" size={40} />
                                        <h3 className="text-2xl font-bold text-white mb-2">Perfect Match Found!</h3>
                                        <div className="text-5xl font-bold text-[#D4AF37] mb-2">{recommendedSize} <span className="text-base text-white/50 font-normal">US</span></div>
                                        <p className="text-white/60 text-sm mb-8">94% Confidence based on your inputs.</p>

                                        <div className="bg-white/5 p-4 rounded-xl text-left space-y-2 mb-8">
                                            <div className="flex items-center gap-2 text-sm text-white/80"><Check size={14} className="text-green-500" /> Based on {fit === "tight" ? "your need for more room" : "standard sizing"}</div>
                                            <div className="flex items-center gap-2 text-sm text-white/80"><Check size={14} className="text-green-500" /> Matched with 2,400+ similar profiles</div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <button onClick={onClose} className="py-3 border border-white/20 rounded-lg text-white hover:bg-white/10">Try Again</button>
                                            <button onClick={onClose} className="py-3 bg-[#D4AF37] rounded-lg text-black font-bold hover:bg-[#E4BF47]">Shop Size {recommendedSize}</button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer (Navigation) */}
                        {step <= totalSteps && (
                            <div className="p-6 border-t border-white/10 flex justify-between">
                                <button
                                    onClick={prevStep}
                                    disabled={step === 1}
                                    className={`flex items-center gap-2 text-sm ${step === 1 ? "text-white/20" : "text-white hover:text-[#D4AF37]"}`}
                                >
                                    <ChevronLeft size={16} /> Back
                                </button>
                                <button
                                    onClick={nextStep}
                                    className="flex items-center gap-2 px-6 py-2 bg-white text-black font-medium rounded-full hover:bg-[#D4AF37] transition-colors"
                                >
                                    {step === totalSteps ? "Get Recommendation" : "Next"} <ChevronRight size={16} />
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

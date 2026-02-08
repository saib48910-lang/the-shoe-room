"use client";

import { Check } from "lucide-react";

interface CheckoutStepsProps {
    currentStep: number;
}

const STEPS = [
    { id: 1, label: "Address" },
    { id: 2, label: "Delivery" },
    { id: 3, label: "Payment" },
    { id: 4, label: "Review" },
];

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
    return (
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4 md:pb-0">
            {STEPS.map((step, index) => {
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;

                return (
                    <div key={step.id} className="flex items-center flex-1 last:flex-none">
                        <div className="flex items-center gap-2 relative z-10">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${isCompleted
                                        ? "bg-green-500 text-white"
                                        : isCurrent
                                            ? "bg-[#D4AF37] text-black"
                                            : "bg-white/10 text-white/50"
                                    }`}
                            >
                                {isCompleted ? <Check size={16} /> : step.id}
                            </div>
                            <span
                                className={`text-sm whitespace-nowrap ${isCurrent ? "text-white font-bold" : "text-white/50"
                                    }`}
                            >
                                {step.label}
                            </span>
                        </div>

                        {index !== STEPS.length - 1 && (
                            <div
                                className={`flex-1 h-[2px] mx-4 transition-colors ${isCompleted ? "bg-green-500" : "bg-white/10"
                                    }`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}

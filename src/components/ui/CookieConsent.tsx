"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function CookieConsent() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("cookie_consent");
        if (!consent) {
            setShow(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie_consent", "accepted");
        setShow(false);
    };

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    className="fixed bottom-0 left-0 right-0 z-[80] bg-[#1a1a1a] border-t border-[#D4AF37]/20 p-4 md:p-6 shadow-2xl"
                >
                    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-center md:text-left">
                            <p className="text-white text-sm">
                                🍪 We use cookies to verify that you are not a robot (unless you are a very stylish robot) and to enhance your shopping experience.
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => setShow(false)} className="text-sm text-white/60 hover:text-white transition-colors">
                                Decline
                            </button>
                            <button
                                onClick={handleAccept}
                                className="px-6 py-2 bg-[#D4AF37] text-black font-bold text-sm rounded hover:bg-[#E4BF47] transition-colors"
                            >
                                Accept
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

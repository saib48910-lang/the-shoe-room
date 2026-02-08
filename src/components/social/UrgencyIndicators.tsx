"use client";

import { Flame, Users, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function UrgencyIndicators() {
    const [viewers, setViewers] = useState(12);

    useEffect(() => {
        const interval = setInterval(() => {
            setViewers(prev => Math.max(8, prev + Math.floor(Math.random() * 5) - 2));
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="space-y-3 mt-4">
            {/* Viewers */}
            <motion.div
                key={viewers}
                initial={{ opacity: 0.8 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-sm text-[#D4AF37] font-bold"
            >
                <Flame size={16} className="animate-pulse" />
                {viewers} people viewing now
            </motion.div>

            {/* Stock Warning */}
            <div className="flex items-center gap-2 text-sm text-red-400 font-bold bg-red-400/10 px-3 py-2 rounded-lg w-fit">
                <Clock size={16} /> Only 3 left in this size!
            </div>

            {/* Sold Count */}
            <div className="flex items-center gap-2 text-sm text-white/50">
                <Users size={14} /> 14 sold in last 24 hours
            </div>
        </div>
    );
}

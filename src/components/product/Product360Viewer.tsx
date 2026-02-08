"use client";

import { motion, useMotionValue, useTransform, useAnimation, PanInfo } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { RotateCw, RefreshCw, ZoomIn, ZoomOut, Move } from "lucide-react";

interface Product360ViewerProps {
    images: string[]; // Array of 36 images
    autoRotate?: boolean;
}

export function Product360Viewer({ images, autoRotate = false }: Product360ViewerProps) {
    const [currentFrame, setCurrentFrame] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    // Drag logic
    const x = useMotionValue(0);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleDrag = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (isZoomed) return; // Disable rotation when zoomed
        const delta = info.delta.x;
        // Sensitivity: 10px drag = 1 frame
        if (Math.abs(delta) > 0) {
            setCurrentFrame((prev) => {
                let next = prev - Math.sign(delta); // Invert direction for natural feel
                if (next < 0) next = images.length - 1;
                if (next >= images.length) next = 0;
                return next;
            });
        }
    };

    // Auto-rotate logic
    useEffect(() => {
        if (!autoRotate || isDragging || isZoomed) return;
        const interval = setInterval(() => {
            setCurrentFrame((prev) => (prev + 1) % images.length);
        }, 100);
        return () => clearInterval(interval);
    }, [autoRotate, isDragging, isZoomed, images.length]);

    return (
        <div
            className="relative w-full aspect-square bg-[#f5f5f5] rounded-xl overflow-hidden cursor-grab active:cursor-grabbing group"
            ref={containerRef}
        >
            {/* Viewer Area */}
            <motion.div
                className="w-full h-full relative"
                drag={isZoomed ? "x" : "x"} // Allow pan if zoomed
                dragConstraints={containerRef}
                dragElastic={0.1}
                onDragStart={() => setIsDragging(true)}
                onDragEnd={() => setIsDragging(false)}
                onDrag={handleDrag}
                style={{ scale: isZoomed ? 2 : 1, cursor: isZoomed ? "move" : "grab" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
                <Image
                    src={images[currentFrame]}
                    alt={`View ${currentFrame * 10}°`}
                    fill
                    className="object-contain pointer-events-none select-none"
                    priority
                />
            </motion.div>

            {/* Controls Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button onClick={() => setCurrentFrame((prev) => (prev + 1) % images.length)} className="p-2 text-white hover:text-[#D4AF37] transition-colors">
                    <RotateCw size={18} />
                </button>
                <div className="w-[1px] h-4 bg-white/20" />
                <button onClick={() => setIsZoomed(!isZoomed)} className="p-2 text-white hover:text-[#D4AF37] transition-colors">
                    {isZoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                </button>
                <div className="w-[1px] h-4 bg-white/20" />
                <button onClick={() => setCurrentFrame(0)} className="p-2 text-white hover:text-[#D4AF37] transition-colors">
                    <RefreshCw size={18} />
                </button>
            </div>

            {/* Instructions */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/20 backdrop-blur-sm rounded-full pointer-events-none">
                <span className="text-xs text-white/80 font-medium tracking-wide flex items-center gap-2">
                    <Move size={12} /> {isZoomed ? "DRAG TO PAN" : "DRAG TO ROTATE"}
                </span>
            </div>
        </div>
    );
}

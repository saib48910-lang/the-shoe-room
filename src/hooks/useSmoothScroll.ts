"use client";

import Lenis from "lenis"; // Check if this import is correct based on installed version, usually 'lenis' or '@studio-freight/lenis' if using old one. The command was 'npm install lenis' so 'lenis' is correct for v1+.
import { useEffect, useState } from "react";

export function useSmoothScroll() {
    const [lenis, setLenis] = useState<Lenis | null>(null);

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        });

        setLenis(lenisInstance);

        function raf(time: number) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenisInstance.destroy();
        };
    }, []);

    return lenis;
}

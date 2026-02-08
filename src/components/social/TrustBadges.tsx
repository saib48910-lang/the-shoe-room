import { ShieldCheck, Truck, RotateCcw, Headphones, Lock } from "lucide-react";

export function TrustBadges() {
    return (
        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
            <div className="flex items-center gap-3 text-xs text-white/60">
                <Lock className="text-green-500" size={18} />
                <span>SSL Secure Checkout</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
                <RotateCcw className="text-[#D4AF37]" size={18} />
                <span>Easy 30-Day Returns</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
                <Truck className="text-[#D4AF37]" size={18} />
                <span>Free Shipping {">"} ₹999</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/60">
                <ShieldCheck className="text-green-500" size={18} />
                <span>Authenticity Guaranteed</span>
            </div>
        </div>
    );
}

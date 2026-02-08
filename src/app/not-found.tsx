import Link from "next/link";
import { AlertTriangle, ArrowLeft } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center p-4">
            <div className="w-24 h-24 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-8">
                <AlertTriangle size={48} className="text-[#D4AF37]" />
            </div>

            <h1 className="text-6xl font-bold text-white mb-4">404</h1>
            <h2 className="text-2xl text-white font-bold mb-4">You seem to have lost your way</h2>
            <p className="text-white/60 max-w-md mb-8">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <Link href="/">
                <button className="px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] transition-colors flex items-center gap-2">
                    <ArrowLeft size={20} /> Return Home
                </button>
            </Link>
        </div>
    );
}

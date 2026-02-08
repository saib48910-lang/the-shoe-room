import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description: string;
    actionLabel?: string;
    actionLink?: string;
}

export function EmptyState({ icon: Icon, title, description, actionLabel, actionLink }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-20 h-20 bg-[#D4AF37]/10 rounded-full flex items-center justify-center mb-6">
                <Icon size={40} className="text-[#D4AF37]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
            <p className="text-white/60 max-w-sm mb-8">{description}</p>

            {actionLabel && actionLink && (
                <Link href={actionLink}>
                    <button className="px-8 py-3 bg-[#D4AF37] text-black font-bold rounded-lg hover:bg-[#E4BF47] transition-colors">
                        {actionLabel}
                    </button>
                </Link>
            )}
        </div>
    );
}

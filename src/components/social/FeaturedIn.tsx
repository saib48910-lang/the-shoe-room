import Image from "next/image";

// Using text for now as we don't have actual logos
const MEDIAS = [
    { name: "Vrogue", id: 1 },
    { name: "GPQ", id: 2 },
    { name: "Forbez", id: 3 },
    { name: "FashionWeek", id: 4 },
    { name: "SneakerHead", id: 5 },
];

export function FeaturedIn() {
    return (
        <section className="py-12 bg-[#0a0a0a] border-y border-white/5">
            <div className="max-w-6xl mx-auto px-4 text-center">
                <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em] mb-8">As Featured In</p>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {MEDIAS.map((media) => (
                        <div key={media.id} className="text-xl md:text-2xl font-serif font-bold text-white/60 hover:text-[#D4AF37] transition-colors cursor-default">
                            {media.name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

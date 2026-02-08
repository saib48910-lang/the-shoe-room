"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { Footer } from "@/components/Footer";
import { CollectionGrid } from "@/components/CollectionGrid";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import Image from "next/image";

export default function Home() {
  useSmoothScroll(); // Initialize smooth scrolling

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <Hero />

      <Section id="about" className="text-center py-32">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-primary">CRAFTED FOR ROYALTY</h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          At The Shoe Room, we believe that footwear is more than just an accessory—it is a statement.
          Situated in the heart of Tirupati, we bring you a curated collection of the finest leather
          and modern designs, tailored for those who walk their own path.
        </p>
      </Section>

      <Section id="collection" className="bg-muted py-32">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">THE EXCLUSIVE COLLECTION</h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our latest arrivals featuring handcrafted excellence and timeless aesthetics.
          </p>
        </div>
        <CollectionGrid />
      </Section>

      <Section className="py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "ELEGANCE", desc: "Refined styles for every occasion.", img: "/images/pexels-nathanjhilton-4277507.jpg" },
            { title: "DURABILITY", desc: "Built to last a lifetime.", img: "/images/pexels-perfect-lens-12891493.jpg" },
            { title: "COMFORT", desc: "Engineered for your journey.", img: "/images/Stylish-Sneaker-on-Solid-Background.jpg" }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="group relative aspect-square overflow-hidden rounded-lg cursor-pointer border-2 border-transparent hover:border-[#D4AF37] transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.div
                className="h-full w-full"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </motion.div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-500 flex flex-col items-center justify-center text-center p-6">
                <h4 className="text-2xl font-bold text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h4>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>


      <Footer />
    </main>
  );
}

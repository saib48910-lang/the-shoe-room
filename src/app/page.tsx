"use client";


import { Hero } from "@/components/Hero";
import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { Footer } from "@/components/Footer";
import { CollectionGrid } from "@/components/CollectionGrid";
import { FeatureCards } from "@/components/FeatureCards";
import { RecentlyViewed } from "@/components/personalization/RecentlyViewed";
import { Testimonials } from "@/components/social/Testimonials";
import { FeaturedIn } from "@/components/social/FeaturedIn";
import { LiveActivityFeed } from "@/components/social/LiveActivityFeed";

import Image from "next/image";

import { ChatWidget } from "@/components/chat/ChatWidget";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Hero />

      <Section id="about" className="text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-primary">CRAFTED FOR ROYALTY</h2>
          <div className="space-y-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              At The Shoe Room, we believe that footwear is more than just an accessory—it is a statement.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Situated in the heart of Tirupati, we bring you a curated collection of the finest leather
              and modern designs, tailored for those who walk their own path.
            </motion.p>
          </div>
        </motion.div>
      </Section>

      <Section id="collection" className="bg-muted py-32">
        <div className="text-center mb-16 overflow-hidden">
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            THE EXCLUSIVE <span className="text-[#D4AF37]">COLLECTION</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Discover our latest arrivals featuring handcrafted excellence and timeless aesthetics.
          </motion.p>
        </div>
        <CollectionGrid />
      </Section>

      <Section className="py-32">
        <FeatureCards />
      </Section>


      <RecentlyViewed />
      <Testimonials />
      <FeaturedIn />
      <LiveActivityFeed />
      <Footer />
      <ChatWidget />
    </main>
  );
}

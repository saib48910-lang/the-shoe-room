"use client";

import { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { Package, Heart, MapPin, CreditCard, User, LogOut, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { EmptyState } from "@/components/ui/EmptyState";

const TABS = [
    { id: "orders", label: "My Orders", icon: <Package size={18} /> },
    { id: "wishlist", label: "Wishlist", icon: <Heart size={18} /> },
    { id: "addresses", label: "Addresses", icon: <MapPin size={18} /> },
    { id: "payments", label: "Payments", icon: <CreditCard size={18} /> },
    { id: "profile", label: "Profile", icon: <User size={18} /> },
];

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState("orders");

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-20 flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-[280px] flex-shrink-0">
                    <div className="bg-[#1a1a1a] rounded-xl border border-white/10 overflow-hidden sticky top-24">
                        <div className="p-6 border-b border-white/10 text-center">
                            <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-3 text-[#D4AF37] text-2xl font-bold border-2 border-[#D4AF37]">
                                RK
                            </div>
                            <h2 className="text-xl font-bold text-white">Rajesh Kumar</h2>
                            <p className="text-sm text-white/50">Platinum Member</p>
                        </div>
                        <nav className="p-2 space-y-1">
                            {TABS.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center justify-between p-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                                        ? "bg-[#D4AF37] text-black shadow-lg"
                                        : "text-white/60 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        {tab.icon} {tab.label}
                                    </div>
                                    {activeTab === tab.id && <ChevronRight size={16} />}
                                </button>
                            ))}
                            <button className="w-full flex items-center gap-3 p-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-500 transition-colors mt-4">
                                <LogOut size={18} /> Logout
                            </button>
                        </nav>
                    </div>
                </aside>

                {/* Content Area */}
                <div className="flex-1">
                    <h1 className="text-2xl font-bold text-white mb-6">
                        {TABS.find(t => t.id === activeTab)?.label}
                    </h1>

                    <AnimatePresence mode="wait">
                        {activeTab === "orders" && (
                            <motion.div key="orders" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
                                {/* Mocking check for empty orders */}
                                {/* <EmptyState icon={Package} title="No Orders Yet" description="You haven't placed any orders yet. Start your collection today." actionLabel="Shop Now" actionLink="/collection" /> */}

                                {[
                                    { id: "TS-4521", date: "Feb 5, 2026", status: "Delivered", statusColor: "text-green-500", items: "Nike Air Max 90", total: "₹8,999" },
                                    { id: "TS-4520", date: "Feb 3, 2026", status: "In Transit", statusColor: "text-yellow-500", items: "Adidas Ultraboost", total: "₹12,999" }
                                ].map((order) => (
                                    <div key={order.id} className="bg-white/5 border border-white/10 rounded-xl p-6">
                                        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4 border-b border-white/10 pb-4">
                                            <div>
                                                <div className="flex items-center gap-3">
                                                    <span className="font-bold text-white">Order #{order.id}</span>
                                                    <span className={`text-xs px-2 py-0.5 rounded bg-white/10 ${order.statusColor}`}>{order.status}</span>
                                                </div>
                                                <div className="text-sm text-white/50 mt-1">Placed on {order.date}</div>
                                            </div>
                                            <button className="px-4 py-2 border border-white/20 rounded-lg text-sm text-white hover:bg-white/5 transition-colors">
                                                View Details
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-16 bg-white/10 rounded-lg relative overflow-hidden">
                                                <Image src="/images/Stylish-Sneakers-on-Solid-Background.jpg" alt="Shoe" fill className="object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-bold text-white">{order.items}</div>
                                                <div className="text-sm text-white/50">Total: {order.total}</div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="text-xs text-[#D4AF37] hover:underline">Track Order</button>
                                                <span className="text-white/20">|</span>
                                                <button className="text-xs text-white/50 hover:text-white">Invoice</button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        )}

                        {activeTab === "wishlist" && (
                            <motion.div key="wishlist" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                                {/* Mock logic for empty wishlist - uncomment to test
                                <EmptyState icon={Heart} title="Your Wishlist is Empty" description="Save items you love so you can come back to them later." actionLabel="Explore Collection" actionLink="/collection" />
                                */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-4">
                                            <div className="w-24 h-24 bg-white/10 rounded-lg relative overflow-hidden">
                                                <Image src="/images/Colorful-Sneaker-Close-Up.jpg" alt="Wishlist Item" fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="font-bold text-white">Crimson Runner</h3>
                                                    <p className="text-[#D4AF37] font-bold">₹13,499</p>
                                                </div>
                                                <div className="flex gap-2 mt-2">
                                                    <button className="flex-1 py-1.5 bg-[#D4AF37] text-black text-xs font-bold rounded hover:bg-[#E4BF47]">Move to Cart</button>
                                                    <button className="p-1.5 border border-white/20 rounded hover:bg-red-500/20 hover:border-red-500 hover:text-red-500 transition-colors">
                                                        <LogOut size={16} className="rotate-180" /> {/* Using LogOut as Remove icon proxy */}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {/* Placeholders for other tabs */}
                        <div className="text-white/30 italic text-center py-20">
                            {/* Example of Empty State for Address/Payment if implemented */}
                            {activeTab === "addresses" && <EmptyState icon={MapPin} title="No Addresses Saved" description="Add your delivery address for faster checkout." />}
                            {activeTab !== "orders" && activeTab !== "wishlist" && activeTab !== "addresses" && "This section is under development."}
                        </div>
                    </AnimatePresence>
                </div>
            </div>

            <Footer />
        </main>
    );
}

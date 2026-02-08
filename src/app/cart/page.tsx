"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/Footer";
import { CartItem } from "@/components/cart/CartItem";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { useState } from "react";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { RecentlyViewed } from "@/components/personalization/RecentlyViewed";
import { EmptyState } from "@/components/ui/EmptyState";

// Mock Cart Data
const INITIAL_CART = [
    { id: 101, name: "Velvet Night Elite", price: 14299, image: "/images/pexels-perfect-lens-11776782.jpg", size: "UK 9", color: "Midnight Black", quantity: 1 },
    { id: 102, name: "Urban Drift Pro", price: 16499, image: "/images/Stylish-Sneakers-on-Solid-Background.jpg", size: "UK 8", color: "Classic White", quantity: 1 },
    { id: 103, name: "Crimson Runner", price: 13499, image: "/images/Colorful-Sneaker-Close-Up.jpg", size: "UK 9", color: "Crimson Red", quantity: 2 },
];

export default function CartPage() {
    const [cartItems, setCartItems] = useState(INITIAL_CART);

    const updateQuantity = (id: number, newQty: number) => {
        setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: newQty } : item));
    };

    const removeItem = (id: number) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const isEmpty = cartItems.length === 0;

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            <div className="max-w-[1200px] mx-auto px-4 py-12 md:py-20">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 flex items-center gap-3">
                    Your Shopping Cart <span className="text-lg font-normal text-white/50">({cartItems.length} items)</span>
                </h1>

                {isEmpty ? (
                    <EmptyState
                        icon={ShoppingBag}
                        title="Your Cart is Empty"
                        description="Looks like you haven't added any premium footwear to your collection yet."
                        actionLabel="Start Shopping"
                        actionLink="/collection"
                    />
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Cart Items List */}
                        <div className="flex-1 space-y-4">
                            <AnimatePresence>
                                {cartItems.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onUpdateQuantity={updateQuantity}
                                        onRemove={removeItem}
                                    />
                                ))}
                            </AnimatePresence>

                            <div className="pt-6">
                                <Link href="/collection" className="inline-flex items-center gap-2 text-[#D4AF37] hover:underline text-sm font-medium">
                                    <ArrowLeft size={16} /> Continue Shopping
                                </Link>
                            </div>
                        </div>

                        {/* Order Summary Sidebar */}
                        <div className="w-full lg:w-[380px] flex-shrink-0">
                            <OrderSummary subtotal={subtotal} discount={0} shipping={0} />
                        </div>
                    </div>
                )}
            </div>

            <RecentlyViewed />
            <Footer />
        </main>
    );
}

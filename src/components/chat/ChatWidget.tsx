"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Minimize2, MapPin, Package, AlertCircle, ShoppingBag } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

type MessageType = "text" | "product-card" | "order-status" | "quick-replies";

interface Message {
    id: number;
    type: MessageType;
    content: any; // Flexible content based on type
    isBot: boolean;
    timestamp: Date;
}

const RESPONSES: Record<string, { reply: string, action?: string, suggestions?: string[] }> = {
    "hi": { reply: "Hi! How can I help you today?", suggestions: ["Find my size", "Track Order", "Returns"] },
    "hello": { reply: "Hello there! Welcome to The Shoe Room.", suggestions: ["Find my size", "Best Sellers"] },
    "size": { reply: "I can help you find the perfect fit! Have you tried our AI Fit Finder?", action: "openSizeQuiz", suggestions: ["Open Fit Finder", "Size Chart"] },
    "track": { reply: "I can help with that. Please enter your Order ID (e.g., #TS-4521).", suggestions: [] },
    "order": { reply: "Checking on an order? Send me the Order ID.", suggestions: [] },
    "return": { reply: "We offer smooth 30-day returns. Would you like to start a return or view the policy?", suggestions: ["Start Return", "View Policy"] },
    "help": { reply: "I'm here to assist! You can ask about sizing, orders, or product recommendations.", suggestions: ["Contact Support", "Store Hours"] },
    "default": { reply: "I'm not sure I understood that correctly. Could you rephrase? or pick a quick action:", suggestions: ["Track Order", "Find Size", "Best Sellers"] }
};

const MOCK_PRODUCTS = [
    { id: 1, name: "Velvet Night Elite", price: "₹14,299", image: "/images/pexels-perfect-lens-11776782.jpg" },
    { id: 2, name: "Urban Drift Pro", price: "₹16,499", image: "/images/Stylish-Sneakers-on-Solid-Background.jpg" },
];

export function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            type: "text",
            content: "Hi! 👋 I'm Sole, your personal shoe expert. How can I help you today?",
            isBot: true,
            timestamp: new Date()
        },
        {
            id: 2,
            type: "quick-replies",
            content: ["Find my size", "Track Order", "Best Sellers"],
            isBot: true,
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [unreadCount, setUnreadCount] = useState(1);

    const toggleChat = () => {
        setIsOpen(!isOpen);
        if (!isOpen) setUnreadCount(0);
    };

    const handleSend = (text: string = inputValue) => {
        if (!text.trim()) return;

        const userMsg: Message = { id: Date.now(), type: "text", content: text, isBot: false, timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        setInputValue("");
        setIsTyping(true);

        // AI Logic
        setTimeout(() => {
            const lowerText = text.toLowerCase();
            let responseMsg: Message | null = null;

            // 1. Order Tracking specific logic
            if (text.startsWith("#TS-")) {
                responseMsg = {
                    id: Date.now() + 1,
                    type: "order-status",
                    content: {
                        id: text,
                        status: "Out for Delivery",
                        eta: "Today, 6:00 PM",
                        location: "Tirupati Hub"
                    },
                    isBot: true,
                    timestamp: new Date()
                };
            }
            // 2. Product Search
            else if (lowerText.includes("running") || lowerText.includes("shoe") || lowerText.includes("recommend")) {
                setMessages(prev => [...prev, { id: Date.now() + 1, type: "text", content: "Here are some top picks for you:", isBot: true, timestamp: new Date() }]);
                responseMsg = {
                    id: Date.now() + 2,
                    type: "product-card",
                    content: MOCK_PRODUCTS[0], // Just showing one for demo
                    isBot: true,
                    timestamp: new Date()
                };
            }
            // 3. Keyword Matching
            else {
                const match = Object.keys(RESPONSES).find(key => lowerText.includes(key));
                const responseData = match ? RESPONSES[match] : RESPONSES["default"];

                responseMsg = {
                    id: Date.now() + 1,
                    type: "text",
                    content: responseData.reply,
                    isBot: true,
                    timestamp: new Date()
                };

                // Add suggestions if available
                if (responseData.suggestions && responseData.suggestions.length > 0) {
                    setTimeout(() => {
                        setMessages(prev => [...prev, {
                            id: Date.now() + 2,
                            type: "quick-replies",
                            content: responseData.suggestions,
                            isBot: true,
                            timestamp: new Date()
                        }]);
                    }, 500);
                }
            }

            if (responseMsg) setMessages(prev => [...prev, responseMsg!]);
            setIsTyping(false);
            // Play notification sound logic here (omitted for browser policy reasons usually)
        }, 1500);
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping, isOpen]);

    return (
        <>
            {/* Floating Toggle Button */}
            {!isOpen && (
                <motion.button
                    onClick={toggleChat}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="fixed bottom-6 right-6 z-[90] w-16 h-16 bg-[#D4AF37] rounded-full shadow-2xl flex items-center justify-center group"
                >
                    <div className="absolute inset-0 bg-[#D4AF37] rounded-full animate-ping opacity-20" />
                    <MessageSquare className="text-black fill-black" size={28} />
                    {unreadCount > 0 && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-[#1a1a1a]">
                            {unreadCount}
                        </div>
                    )}
                </motion.button>
            )}

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className={`fixed bottom-6 right-6 z-[90] w-[350px] bg-[#1a1a1a] border border-[#D4AF37]/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${isMinimized ? "h-[60px]" : "h-[500px]"}`}
                    >
                        {/* Header */}
                        <div
                            className="p-4 bg-gradient-to-r from-[#D4AF37] to-[#B59230] flex items-center justify-between shadow-md cursor-pointer"
                            onClick={() => setIsMinimized(!isMinimized)}
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-black/10 rounded-full relative">
                                    <Bot className="text-black" size={20} />
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-[#B59230] rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-black text-sm">Sole - Shoe Expert</h3>
                                    <div className="text-black/70 text-[10px]">Replies in &lt; 2m</div>
                                </div>
                            </div>
                            <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                                <button onClick={() => setIsMinimized(!isMinimized)} className="p-1.5 hover:bg-black/10 rounded-full transition-colors">
                                    <Minimize2 className="text-black" size={18} />
                                </button>
                                <button onClick={toggleChat} className="p-1.5 hover:bg-black/10 rounded-full transition-colors">
                                    <X className="text-black" size={18} />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages Area */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#121212]">
                                    <div className="text-center text-xs text-white/30 my-2">Today</div>

                                    {messages.map((msg) => (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
                                        >
                                            <div className={`max-w-[85%] space-y-2`}>
                                                {/* Text Message */}
                                                {msg.type === "text" && (
                                                    <div className={`p-3 rounded-2xl text-sm ${msg.isBot ? "bg-white/10 text-white rounded-tl-none" : "bg-[#D4AF37] text-black rounded-tr-none font-medium"}`}>
                                                        {msg.content}
                                                    </div>
                                                )}

                                                {/* Order Status Card */}
                                                {msg.type === "order-status" && (
                                                    <div className="bg-white/10 border border-white/20 p-4 rounded-xl rounded-tl-none space-y-3 w-full">
                                                        <div className="flex items-center gap-2 text-[#D4AF37] font-bold text-sm">
                                                            <Package size={16} /> Order {msg.content.id}
                                                        </div>
                                                        <div className="text-white text-lg font-bold">{msg.content.status}</div>
                                                        <div className="flex items-center gap-2 text-white/60 text-xs">
                                                            <Clock2 size={12} /> Expected: {msg.content.eta}
                                                        </div>
                                                        <div className="w-full bg-white/20 h-1 rounded-full overflow-hidden">
                                                            <div className="bg-green-500 h-full w-[80%]" />
                                                        </div>
                                                        <button className="w-full py-2 bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold rounded hover:bg-[#D4AF37]/30 transition-colors">
                                                            Track on Map
                                                        </button>
                                                    </div>
                                                )}

                                                {/* Product Card */}
                                                {msg.type === "product-card" && (
                                                    <div className="bg-white w-[200px] rounded-xl overflow-hidden shadow-lg">
                                                        <div className="relative h-32 w-full">
                                                            <Image src={msg.content.image} alt={msg.content.name} fill className="object-cover" />
                                                        </div>
                                                        <div className="p-3">
                                                            <div className="font-bold text-black text-sm truncate">{msg.content.name}</div>
                                                            <div className="text-[#D4AF37] text-xs font-bold">{msg.content.price}</div>
                                                            <button className="mt-2 w-full py-1.5 bg-black text-white text-xs font-bold rounded flex items-center justify-center gap-1 hover:bg-black/80">
                                                                <ShoppingBag size={12} /> View
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Quick Replies */}
                                                {msg.type === "quick-replies" && (
                                                    <div className="flex flex-wrap gap-2">
                                                        {msg.content.map((reply: string) => (
                                                            <button
                                                                key={reply}
                                                                onClick={() => handleSend(reply)}
                                                                className="px-3 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] text-xs rounded-full hover:bg-[#D4AF37] hover:text-black transition-colors"
                                                            >
                                                                {reply}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Timestamp */}
                                                <div className={`text-[10px] text-white/30 ${msg.isBot ? "text-left" : "text-right"}`}>
                                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {isTyping && (
                                        <div className="flex justify-start">
                                            <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center h-10">
                                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }} className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input Area */}
                                <div className="p-3 bg-[#1a1a1a] border-t border-white/10">
                                    <form
                                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                                        className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 border border-white/10 focus-within:border-[#D4AF37]/50 transition-colors"
                                    >
                                        <input
                                            type="text"
                                            value={inputValue}
                                            onChange={(e) => setInputValue(e.target.value)}
                                            placeholder="Type a message..."
                                            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-white/40"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!inputValue.trim()}
                                            className="p-2 bg-[#D4AF37] rounded-full text-black hover:bg-[#E4BF47] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            <Send size={16} />
                                        </button>
                                    </form>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function Clock2({ size }: { size: number }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    )
}

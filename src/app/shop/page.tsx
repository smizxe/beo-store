"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ShoppingCart, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ALL_PRODUCTS = [
    { id: "1", name: "Aero X1 Phantom", price: "1,250,000₫", tag: "HOT", style: "Running", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070" },
    { id: "2", name: "Urban Glide V2", price: "950,000₫", tag: "NEW", style: "Street", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964" },
    { id: "3", name: "Neon Street Walk", price: "1,450,000₫", tag: "LIMITED", style: "Street", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070" },
    { id: "4", name: "Cloud Step 300", price: "1,100,000₫", tag: "HOT", style: "Running", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=2070" },
    { id: "5", name: "Core Basics Y2K", price: "850,000₫", tag: "", style: "Vintage", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1998" },
    { id: "6", name: "Cyberpunk 2077 Collab", price: "2,200,000₫", tag: "LIMITED", style: "High-top", image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1925" },
];

export default function ShopPage() {
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
    const [selectedStyle, setSelectedStyle] = useState<string>("All");

    const filteredProducts = selectedStyle === "All"
        ? ALL_PRODUCTS
        : ALL_PRODUCTS.filter(p => p.style === selectedStyle);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
                <div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        THE <span className="text-lime-400">GRAILS</span>.
                    </h1>
                    <p className="text-zinc-400 mt-4 max-w-lg font-medium">
                        Mọi thiết kế chất nhất từ Bèo Store đều hội tụ ở đây.
                    </p>
                </div>

                {/* Mobile Filter Toggle */}
                <button
                    className="md:hidden mt-6 flex items-center gap-2 bg-white/10 px-4 py-2 border border-white/20 uppercase font-bold text-sm"
                    onClick={() => setMobileFilterOpen(true)}
                >
                    <Filter className="w-4 h-4" /> Filters
                </button>
            </div>

            <div className="flex flex-col md:flex-row gap-12 relative">
                {/* Desktop Sidebar */}
                <div className="hidden md:block w-64 shrink-0 space-y-10">
                    <div>
                        <h3 className="text-lg font-bold uppercase tracking-widest mb-4">Style</h3>
                        <div className="space-y-3">
                            {["All", "Street", "Running", "Vintage", "High-top"].map((style) => (
                                <label key={style} className="flex items-center gap-3 cursor-pointer group">
                                    <div className={`w-5 h-5 border flex items-center justify-center ${selectedStyle === style ? 'border-lime-400 bg-lime-400/20' : 'border-zinc-600 bg-zinc-900 group-hover:border-zinc-400'}`}>
                                        {selectedStyle === style && <div className="w-2.5 h-2.5 bg-lime-400" />}
                                    </div>
                                    <span className={`text-sm uppercase font-medium ${selectedStyle === style ? 'text-white' : 'text-zinc-400'}`}>
                                        {style}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold uppercase tracking-widest mb-4">Price</h3>
                        <div className="space-y-4">
                            <input type="range" min="0" max="3000000" className="w-full accent-lime-400" />
                            <div className="flex justify-between text-xs text-zinc-500 font-medium">
                                <span>0₫</span>
                                <span>3,000,000₫+</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold uppercase tracking-widest mb-4">Size (US)</h3>
                        <div className="grid grid-cols-4 gap-2">
                            {[...Array(8)].map((_, i) => (
                                <button key={i} className="h-10 glass-panel text-xs text-zinc-400 hover:bg-white hover:text-black transition-colors">
                                    {i + 6}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="group glass-panel rounded-xl overflow-hidden cursor-pointer flex flex-col h-full"
                            >
                                <div className="relative aspect-square overflow-hidden bg-zinc-900 border-b border-white/10">
                                    <Link href={`/product/${product.id}`}>
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </Link>
                                    {product.tag && (
                                        <div className="absolute top-4 left-4">
                                            <span className={`text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-sm ${product.tag === "HOT" ? "bg-lime-400 text-black" : product.tag === "LIMITED" ? "bg-purple-500 text-white" : "bg-white text-black"
                                                }`}
                                            >
                                                {product.tag}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 flex flex-col flex-1 justify-between">
                                    <div className="mb-4">
                                        <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide group-hover:text-lime-400 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-zinc-400 text-sm">{product.price}</p>
                                    </div>
                                    <button className="w-full py-3 bg-white/5 hover:bg-lime-400 hover:text-black border border-white/10 text-white text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 rounded-sm mt-auto">
                                        <ShoppingCart className="w-4 h-4" /> Add to Cart
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mobile Filter Drawer */}
            <AnimatePresence>
                {mobileFilterOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: -300 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -300 }}
                        className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-xl p-6 overflow-y-auto"
                    >
                        <div className="flex justify-between items-center mb-10">
                            <h2 className="text-2xl font-black uppercase">Filters</h2>
                            <button onClick={() => setMobileFilterOpen(false)}>
                                <X className="w-8 h-8 text-white hover:text-lime-400" />
                            </button>
                        </div>

                        <div className="space-y-10">
                            <div>
                                <h3 className="text-lg font-bold uppercase tracking-widest mb-4 text-lime-400">Style</h3>
                                <div className="flex flex-col gap-4">
                                    {["All", "Street", "Running", "Vintage", "High-top"].map((style) => (
                                        <button
                                            key={style}
                                            onClick={() => { setSelectedStyle(style); setMobileFilterOpen(false); }}
                                            className={`text-left text-xl uppercase font-black ${selectedStyle === style ? 'text-white' : 'text-zinc-500'}`}
                                        >
                                            {style}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <button
                                    onClick={() => setMobileFilterOpen(false)}
                                    className="w-full py-4 bg-lime-400 text-black uppercase font-black tracking-widest"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

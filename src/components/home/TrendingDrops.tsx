"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import Image from "next/image";

const products = [
    {
        id: "1",
        name: "Aero X1 Phantom",
        price: "1,250,000₫",
        tag: "HOT",
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "2",
        name: "Urban Glide V2",
        price: "950,000₫",
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1964&auto=format&fit=crop",
    },
    {
        id: "3",
        name: "Neon Street Walk",
        price: "1,450,000₫",
        tag: "LIMITED",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
    },
    {
        id: "4",
        name: "Cloud Step 300",
        price: "1,100,000₫",
        tag: "HOT",
        image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?q=80&w=2070&auto=format&fit=crop",
    },
];

export function TrendingDrops() {
    return (
        <section className="py-24 relative z-10 border-t border-white/5 bg-zinc-950/50 backdrop-blur-sm shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.5)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                        Hot Drop <span className="text-lime-400">Tuần Này</span> 🔥
                    </h2>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <a href="/shop" className="text-zinc-400 hover:text-white uppercase tracking-widest text-sm font-bold flex items-center gap-2 border-b border-white/20 pb-1">
                            Xem Tất Cả
                        </a>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group glass-panel rounded-xl overflow-hidden cursor-pointer relative"
                        >
                            <div className="relative aspect-square overflow-hidden bg-zinc-900 border-b border-white/10">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay gradient for hover effect */}
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Tags */}
                                <div className="absolute top-4 left-4">
                                    <span
                                        className={`text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-sm ${product.tag === "HOT"
                                                ? "bg-lime-400 text-black"
                                                : product.tag === "LIMITED"
                                                    ? "bg-purple-500 text-white"
                                                    : "bg-white text-black"
                                            }`}
                                    >
                                        {product.tag}
                                    </span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wide group-hover:text-lime-400 transition-colors">
                                            {product.name}
                                        </h3>
                                        <p className="text-zinc-400 text-sm">{product.price}</p>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full py-3 bg-white/5 hover:bg-lime-400 hover:text-black border border-white/10 text-white text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 rounded-sm"
                                >
                                    <ShoppingCart className="w-4 h-4" /> Add to Cart
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

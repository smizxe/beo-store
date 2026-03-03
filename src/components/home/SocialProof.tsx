"use client";

import { motion } from "framer-motion";
import { Instagram, Star, Quote } from "lucide-react";
import Image from "next/image";

const reviews = [
    {
        text: "Giày mang bao êm luôn 😭🔥",
        author: "Minh Quân",
        role: "Sinh viên ĐH KHTN",
    },
    {
        text: "Mua lần 2 rồi vẫn đỉnh. Bèo mãi đỉnh!",
        author: "Bảo Ngọc",
        role: "Freelancer Model",
    },
    {
        text: "Ảnh không lừa tình. Ở ngoài đẹp hơn trong hình x10.",
        author: "Hải Đăng",
        role: "Dancer",
    },
];

const igPosts = [
    "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1974&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop",
];

export function SocialProof() {
    return (
        <section className="py-24 relative overflow-hidden bg-zinc-950">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                {/* Instagram Feed */}
                <div className="order-2 lg:order-1">
                    <div className="flex items-center gap-4 mb-10">
                        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">
                            #<span className="text-lime-400">BeoWalk</span>
                        </h2>
                        <div className="bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 rounded-lg p-2 flex items-center justify-center">
                            <Instagram className="w-6 h-6 text-white" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {igPosts.map((post, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`relative aspect-square rounded-2xl overflow-hidden group ${i % 2 === 1 ? "mt-8 -mb-8" : ""
                                    }`}
                            >
                                <Image
                                    src={post}
                                    alt={`Instagram Post ${i + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Instagram className="w-8 h-8 text-white" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Reviews */}
                <div className="order-1 lg:order-2">
                    <h3 className="text-2xl font-bold uppercase tracking-widest text-zinc-500 mb-8">
                        Lời Đồn Về Bèo
                    </h3>
                    <div className="space-y-6">
                        {reviews.map((review, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.15 }}
                                className="glass-panel p-8 relative rounded-2xl group hover:border-lime-400/50 transition-colors"
                            >
                                <div className="absolute -top-4 -left-3 bg-zinc-900 border border-white/10 w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-lime-400 group-hover:text-black transition-colors">
                                    <Quote className="w-4 h-4" />
                                </div>
                                <div className="flex gap-1 mb-4 text-lime-400">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>
                                <p className="text-xl md:text-2xl font-bold text-white mb-6 leading-relaxed">
                                    "{review.text}"
                                </p>
                                <div>
                                    <p className="font-bold text-lime-400 uppercase tracking-wide text-sm">
                                        {review.author}
                                    </p>
                                    <p className="text-zinc-500 text-xs mt-1 uppercase">
                                        {review.role}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

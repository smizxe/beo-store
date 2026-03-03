"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative min-h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 pt-10 lg:pt-0">

                {/* Hero Copy (Left) */}
                <div className="lg:col-span-6 flex flex-col items-start gap-6 order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="text-lime-400 text-xs font-bold tracking-[0.2em] uppercase border border-lime-400/20 px-4 py-1.5 rounded-full bg-lime-400/10">
                            New Arrival
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter"
                    >
                        WALK <span className="text-transparent bg-clip-text bg-gradient-to-br from-lime-400 to-lime-600">LOUD</span>.<br />
                        OWN IT.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-zinc-400 font-medium text-base md:text-lg max-w-md leading-relaxed"
                    >
                        Sneaker chất - Đậm cá tính. Thiết kế mobile-first mượt mà, hype mindset cho Gen Z. Freeship toàn quốc.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
                    >
                        <Link
                            href="/shop"
                            className="w-full sm:w-auto text-center px-8 py-4 bg-lime-400 text-black text-sm font-black tracking-wide uppercase hover:bg-lime-300 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(212,255,62,0.3)] flex justify-center items-center gap-2"
                        >
                            Shop Ngay <ArrowRight className="w-4 h-4" />
                        </Link>
                        <Link
                            href="/shop?filter=hot"
                            className="w-full sm:w-auto text-center px-8 py-4 glass-panel text-white text-sm font-bold tracking-wide uppercase hover:bg-white/10 transition-all flex items-center justify-center gap-2 group"
                        >
                            <PlayCircle className="w-5 h-5 group-hover:text-lime-400 transition-colors" />
                            Xem Hàng Hot
                        </Link>
                    </motion.div>
                </div>

                {/* Hero Image & 3D Effect (Right) */}
                <div className="lg:col-span-6 relative flex items-center justify-center order-1 lg:order-2 h-[40vh] lg:h-auto group cursor-crosshair perspective-1000">
                    {/* Background Glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-lime-400/20 to-transparent blur-[80px] rounded-full opacity-60"></div>

                    {/* Floating abstract shapes */}
                    <motion.div
                        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-10 right-10 w-24 h-24 bg-lime-400/20 rounded-full blur-xl"
                    />
                    <motion.div
                        animate={{ y: [0, 30, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 left-10 w-32 h-32 bg-blue-500/20 rounded-full blur-xl"
                    />

                    {/* Sneaker Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        className="relative z-20 w-full max-w-[500px]"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1605348532760-6753d2c43329?q=80&w=1974&auto=format&fit=crop"
                            alt="Bèo Store Hero Sneaker"
                            width={600}
                            height={600}
                            className="w-full object-contain filter drop-shadow-[0_20px_40px_rgba(212,255,62,0.15)] sneaker-img mask-image-b"
                            style={{
                                maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                                WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)',
                            }}
                            priority
                        />
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hidden md:flex"
            >
                <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-500">Scroll</span>
                <div className="w-0.5 h-8 bg-gradient-to-b from-zinc-500 to-transparent rounded-full" />
            </motion.div>
        </section>
    );
}

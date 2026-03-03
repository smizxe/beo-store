"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Truck, ShieldCheck, ShoppingBag, ArrowLeft, Ruler, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const MOCK_PRODUCT = {
    id: "1",
    name: "Aero X1 Phantom",
    price: "1,250,000₫",
    description: "Trượt trên phố với Aero X1 Phantom. Thiết kế tối giản nhưng mang vibe tương lai, đế energy-return đẩy bạn về phía trước mỗi bước đi. Không chỉ là giày, đây là statement của bạn.",
    images: [
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070",
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1974",
        "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1974",
    ],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
};

export default function ProductPage() {
    const params = useParams();
    const [activeImage, setActiveImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [showSizeGuide, setShowSizeGuide] = useState(false);

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <Link href="/shop" className="text-zinc-500 hover:text-white flex items-center gap-2 mb-8 uppercase tracking-widest text-xs font-bold transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back to Shop
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Gallery */}
                <div className="space-y-4">
                    <motion.div
                        key={activeImage}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="aspect-square relative bg-zinc-900 rounded-2xl overflow-hidden border border-white/5"
                    >
                        <Image
                            src={MOCK_PRODUCT.images[activeImage]}
                            alt={MOCK_PRODUCT.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </motion.div>
                    <div className="grid grid-cols-3 gap-4">
                        {MOCK_PRODUCT.images.map((img, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveImage(i)}
                                className={`aspect-square relative bg-zinc-900 rounded-xl overflow-hidden border-2 transition-all ${activeImage === i ? "border-lime-400" : "border-transparent opacity-50 hover:opacity-100"
                                    }`}
                            >
                                <Image src={img} alt="" fill className="object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <div className="mb-6">
                        <span className="text-lime-400 text-xs font-black tracking-widest uppercase px-3 py-1.5 rounded-sm bg-lime-400/10 mb-4 inline-block">HOT DROP</span>
                        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-2">
                            {MOCK_PRODUCT.name}
                        </h1>
                        <p className="text-2xl text-zinc-300 font-bold">{MOCK_PRODUCT.price}</p>
                    </div>

                    <div className="flex items-center gap-2 mb-8 text-lime-400">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                        </div>
                        <span className="text-zinc-400 text-sm ml-2 underline cursor-pointer">48 Reviews</span>
                    </div>

                    <p className="text-zinc-400 font-medium leading-relaxed mb-10">
                        {MOCK_PRODUCT.description}
                    </p>

                    <div className="mb-10">
                        <div className="flex justify-between items-end mb-4">
                            <h3 className="text-sm font-bold uppercase tracking-widest">Select Size</h3>
                            <button
                                onClick={() => setShowSizeGuide(true)}
                                className="text-xs text-zinc-500 hover:text-lime-400 flex items-center gap-1 uppercase tracking-wider font-bold transition-colors"
                            >
                                <Ruler className="w-3 h-3" /> Size Guide
                            </button>
                        </div>
                        <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                            {MOCK_PRODUCT.sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`h-12 border rounded-sm flex items-center justify-center text-sm font-bold transition-all ${selectedSize === size
                                            ? "bg-lime-400 text-black border-lime-400 shadow-[0_0_15px_rgba(212,255,62,0.3)]"
                                            : "bg-zinc-900/50 border-white/10 text-zinc-400 hover:border-lime-400/50 hover:text-white"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 mt-auto">
                        <button className="w-full py-5 bg-lime-400 text-black text-sm font-black tracking-widest uppercase hover:bg-lime-300 transition-all active:scale-[0.98] shadow-[0_0_20px_rgba(212,255,62,0.2)] flex items-center justify-center gap-3 rounded-sm">
                            <ShoppingBag className="w-5 h-5" /> Thêm Vào Giỏ
                        </button>

                        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/10">
                            <div className="flex items-center gap-3 text-zinc-400">
                                <Truck className="w-5 h-5 text-lime-400" />
                                <span className="text-xs uppercase font-bold tracking-wider">Freeship Toàn Quốc</span>
                            </div>
                            <div className="flex items-center gap-3 text-zinc-400">
                                <ShieldCheck className="w-5 h-5 text-lime-400" />
                                <span className="text-xs uppercase font-bold tracking-wider">Đổi Trả 7 Ngày</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="mt-32 pt-16 border-t border-white/10">
                <h2 className="text-3xl font-black uppercase tracking-tight mb-10">Lời Đồn Về Siêu Phẩm Này</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="glass-panel p-8 rounded-2xl">
                            <div className="flex gap-1 mb-4 text-lime-400">
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                            </div>
                            <p className="text-white font-medium mb-4">"Chất lừ! Form ôm chân cực kỳ và mang rất nhẹ. Sẽ mua thêm đôi màu đen."</p>
                            <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Bởi Duy Random - 2 ngày trước</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Size Guide Modal */}
            <AnimatePresence>
                {showSizeGuide && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-zinc-950 border border-white/10 p-8 w-full max-w-md rounded-2xl relative"
                        >
                            <button
                                onClick={() => setShowSizeGuide(false)}
                                className="absolute top-4 right-4 text-zinc-500 hover:text-white"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <h3 className="text-2xl font-black uppercase mb-6 text-lime-400">Size Guide</h3>
                            <div className="space-y-4 text-sm font-medium text-zinc-300">
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span>EU 38</span>
                                    <span>24 cm</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span>EU 39</span>
                                    <span>24.5 cm</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span>EU 40</span>
                                    <span>25 cm</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span>EU 41</span>
                                    <span>26 cm</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-2">
                                    <span>EU 42</span>
                                    <span>26.5 cm</span>
                                </div>
                                <div className="flex justify-between pb-2">
                                    <span>EU 43</span>
                                    <span>27.5 cm</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

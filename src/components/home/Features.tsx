"use client";

import { motion } from "framer-motion";
import { Truck, Tag, Zap, ShieldCheck } from "lucide-react";

export function Features() {
    const features = [
        {
            icon: <Truck className="w-8 h-8" />,
            title: "Freeship Toàn Quốc",
            desc: "Không lo phí ship. Bèo lo từ A-Z.",
        },
        {
            icon: <Tag className="w-8 h-8" />,
            title: "Giá Sinh Viên",
            desc: "Chất lượng high-end nhưng giá dành cho buddy.",
        },
        {
            icon: <Zap className="w-8 h-8" />,
            title: "Hàng Hot Liên Tục",
            desc: "Cập nhật trending sneaker đỉnh nhất mỗi tuần.",
        },
        {
            icon: <ShieldCheck className="w-8 h-8" />,
            title: "Đổi Trả 7 Ngày",
            desc: "Không vừa size? Đổi ngay không lằng nhằng.",
        },
    ];

    return (
        <section className="py-24 relative z-10 border-t border-white/5 bg-zinc-950/80">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
                        Why Choose <span className="text-lime-400">Bèo Store</span>?
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="glass-panel p-8 text-center group hover:-translate-y-2 transition-transform duration-500 rounded-2xl"
                        >
                            <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-lime-400 mb-6 group-hover:scale-110 group-hover:bg-lime-400 group-hover:text-black transition-all">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">
                                {feature.title}
                            </h3>
                            <p className="text-zinc-400 font-medium text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

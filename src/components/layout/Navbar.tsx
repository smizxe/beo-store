"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled
                    ? "bg-zinc-950/80 backdrop-blur-md border-b border-white/10"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link
                    href="/"
                    className="text-2xl font-black tracking-tighter text-white uppercase group"
                >
                    Bèo<span className="text-lime-400">.</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400 font-medium">
                    <Link href="/shop" className="hover:text-white transition-colors uppercase tracking-wider">
                        Shop All
                    </Link>
                    <Link href="/shop?filter=new" className="hover:text-white transition-colors uppercase tracking-wider">
                        New Drops
                    </Link>
                    <Link href="/shop?filter=limited" className="hover:text-white transition-colors uppercase tracking-wider">
                        Limited
                    </Link>
                    <Link href="#beowalk" className="hover:text-white transition-colors uppercase tracking-wider">
                        #BeoWalk
                    </Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="hidden md:block text-zinc-400 hover:text-white transition-colors hover:scale-110 active:scale-95">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="text-zinc-400 hover:text-white transition-colors relative hover:scale-110 active:scale-95">
                        <ShoppingBag className="w-5 h-5" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-lime-400 rounded-full animate-pulse"></span>
                    </button>
                    <button
                        className="md:hidden text-zinc-400 hover:text-white ml-2"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-50 bg-zinc-950 flex flex-col items-center justify-center p-6">
                    <button
                        className="absolute top-6 right-6 text-white hover:text-lime-400"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <X className="w-8 h-8" />
                    </button>
                    <div className="flex flex-col items-center gap-8 text-2xl font-black uppercase tracking-widest border-l-4 border-lime-400 pl-8">
                        <Link
                            href="/"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-lime-400 transition-colors w-full text-left"
                        >
                            Trang Chủ
                        </Link>
                        <Link
                            href="/shop"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-lime-400 transition-colors w-full text-left"
                        >
                            Shop All
                        </Link>
                        <Link
                            href="/shop?filter=new"
                            onClick={() => setMobileMenuOpen(false)}
                            className="hover:text-lime-400 transition-colors w-full text-left"
                        >
                            New Drops
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}

import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-zinc-950 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <Link
                            href="/"
                            className="text-4xl font-black tracking-tighter text-white uppercase mb-4 block"
                        >
                            Bèo<span className="text-lime-400">Store</span>.
                        </Link>
                        <p className="text-zinc-400 text-sm font-medium max-w-sm leading-relaxed">
                            Sneaker chất - Đậm cá tính - Giá sinh viên. Walk loud and own the
                            street. Authentic streetwear for the bold.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">
                            Shop
                        </h4>
                        <ul className="space-y-4 text-sm text-zinc-400 font-medium">
                            <li>
                                <Link
                                    href="/shop?filter=new"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Hot Drop
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shop?filter=limited"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Limited
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shop"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    All Sneakers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/accessories"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Accessories
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold uppercase tracking-widest mb-6 text-sm">
                            Support
                        </h4>
                        <ul className="space-y-4 text-sm text-zinc-400 font-medium">
                            <li>
                                <Link
                                    href="/faqs"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    FAQs
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/shipping"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Shipping & Returns
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/size-guide"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Size Guide
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="hover:text-lime-400 transition-colors"
                                >
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-zinc-600 font-medium tracking-wide">
                    <p>© 2024 BÈO STORE. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0 items-center">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                        <div className="flex gap-4 ml-4 text-zinc-400">
                            <Link href="https://instagram.com">
                                <Instagram className="w-5 h-5 hover:text-lime-400 transition-colors" />
                            </Link>
                            <Link href="https://twitter.com">
                                <Twitter className="w-5 h-5 hover:text-lime-400 transition-colors" />
                            </Link>
                            <Link href="https://facebook.com">
                                <Facebook className="w-5 h-5 hover:text-lime-400 transition-colors" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

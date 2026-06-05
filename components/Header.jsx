"use client";

import Link from "next/link";
import { useState } from "react";
import {
    Menu,
    X,
    Phone,
    Mail,
    ChevronDown,
    Factory,
    Package,
    Settings,
} from "lucide-react";
import { products } from "@/data/products";
import { industries } from "@/data/industries";

export default function Header() {
    const [open, setOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "Industries", href: "/industries" },
        { name: "Solutions", href: "/solutions" },
        { name: "Service & Support", href: "/service-support" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div className="bg-[#003f86] text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs md:text-sm">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                            <Phone size={14} />
                            +91 00000 00000
                        </span>

                        <span className="hidden items-center gap-1 md:flex">
                            <Mail size={14} />
                            info@dovicod.com
                        </span>
                    </div>

                    <p className="hidden md:block">
                        Industrial Coding & Marking Solutions
                    </p>
                </div>
            </div>

            <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0057b8] text-2xl font-black text-white shadow-lg">
                        D
                    </div>

                    <div>
                        <h1 className="text-2xl font-black tracking-tight text-[#0057b8]">
                            DOVICOD
                        </h1>
                        <p className="-mt-1 text-xs font-semibold text-gray-500">
                            Coding & Marking
                        </p>
                    </div>
                </Link>

                <div className="hidden items-center gap-7 lg:flex">
                    <Link
                        href="/"
                        className="text-sm font-bold text-gray-700 transition hover:text-[#0057b8]"
                    >
                        Home
                    </Link>

                    <div className="group relative">
                        <button className="flex items-center gap-1 text-sm font-bold text-gray-700 transition hover:text-[#0057b8]">
                            Products <ChevronDown size={16} />
                        </button>

                        <div className="invisible absolute left-0 top-full w-[760px] translate-y-3 rounded-3xl bg-white p-6 opacity-0 shadow-2xl ring-1 ring-gray-100 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                            <div className="grid grid-cols-2 gap-4">
                                {products.slice(0, 6).map((product) => (
                                    <Link
                                        key={product.slug}
                                        href={`/products/${product.slug}`}
                                        className="flex gap-4 rounded-2xl p-4 transition hover:bg-[#eef6ff]"
                                    >
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0057b8]/10 text-[#0057b8]">
                                            <Package size={22} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-950">
                                                {product.name}
                                            </h4>
                                            <p className="mt-1 text-sm text-gray-500">
                                                {product.category}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <button className="flex items-center gap-1 text-sm font-bold text-gray-700 transition hover:text-[#0057b8]">
                            Industries <ChevronDown size={16} />
                        </button>

                        <div className="invisible absolute left-0 top-full w-[560px] translate-y-3 rounded-3xl bg-white p-6 opacity-0 shadow-2xl ring-1 ring-gray-100 transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                            <div className="grid grid-cols-2 gap-3">
                                {industries.map((industry) => (
                                    <Link
                                        key={industry.slug}
                                        href={`/industries/${industry.slug}`}
                                        className="flex gap-3 rounded-2xl p-4 transition hover:bg-[#eef6ff]"
                                    >
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f7941d]/10 text-[#f7941d]">
                                            <Factory size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-950">
                                                {industry.name}
                                            </h4>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/solutions"
                        className="text-sm font-bold text-gray-700 transition hover:text-[#0057b8]"
                    >
                        Solutions
                    </Link>

                    <Link
                        href="/service-support"
                        className="text-sm font-bold text-gray-700 transition hover:text-[#0057b8]"
                    >
                        Service & Support
                    </Link>

                    <Link
                        href="/about"
                        className="text-sm font-bold text-gray-700 transition hover:text-[#0057b8]"
                    >
                        About
                    </Link>
                </div>

                <Link
                    href="/contact"
                    className="hidden rounded-full bg-[#f7941d] px-6 py-3 text-sm font-black text-white shadow-md transition hover:bg-[#e5820d] lg:inline-block"
                >
                    Get Quote
                </Link>

                <button
                    onClick={() => setOpen(!open)}
                    className="rounded-xl border border-gray-200 p-2 lg:hidden"
                    aria-label="Toggle Menu"
                >
                    {open ? <X /> : <Menu />}
                </button>
            </nav>

            {open && (
                <div className="border-t border-gray-100 bg-white px-4 py-5 lg:hidden">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="font-bold text-gray-700"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            href="/contact"
                            onClick={() => setOpen(false)}
                            className="rounded-full bg-[#f7941d] px-6 py-3 text-center font-black text-white"
                        >
                            Get Quote
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
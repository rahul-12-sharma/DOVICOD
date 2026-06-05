"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const aboutCards = [
    {
        title: "Reliable Coding Solutions for Modern Industries",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/misc/ehs/about-videojet-our-people_56753e.png?w=447&quality=80",
        // image: "/about/reliable-coding.jpg",
        href: "/about",
    },
    {
        title: "Our People: Expert Support for Your Success",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/products/thermal-transfer-overprinter/6230/thermal-transfer-printer-6230-controller.png?w=450&quality=80",
        href: "/service-support",
    },
    {
        title: "Innovation: Advanced Printing & Marking Technology",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/misc/ehs/sustainability-environment-image1-trees-sun.jpg?w=500&quality=80",
        href: "/solutions",
    },
    {
        title: "Service Support That Keeps Production Running",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/homepage/onsite-service-image.jpg",
        href: "/service-support",
    },
];

export default function HomeAboutSection() {
    const [startIndex, setStartIndex] = useState(0);

    const visibleCards = [
        aboutCards[startIndex],
        aboutCards[(startIndex + 1) % aboutCards.length],
        aboutCards[(startIndex + 2) % aboutCards.length],
    ];

    const goPrev = () => {
        setStartIndex((prev) =>
            prev === 0 ? aboutCards.length - 1 : prev - 1
        );
    };

    const goNext = () => {
        setStartIndex((prev) =>
            prev === aboutCards.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <section className="bg-gradient-to-r from-[#1f2f73] to-[#2848f0] py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <h2 className="text-2xl font-black text-white">About Dovicod</h2>

                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {visibleCards.map((card) => (
                        <div
                            key={card.title}
                            className="group relative min-h-[360px] overflow-hidden rounded-2xl bg-white shadow-xl"
                        >
                            <img
                                src={card.image}
                                alt={card.title}
                                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-black/10" />

                            <div className="absolute bottom-2 left-2 right-2 rounded-xl bg-white p-6 shadow-2xl md:p-7">
                                <h3 className="text-xl font-black leading-tight text-gray-950 md:text-2xl">
                                    {card.title}
                                </h3>

                                <Link
                                    href={card.href}
                                    className="mt-8 inline-flex items-center gap-4 border-b border-[#2848f0] pb-1 text-sm font-black text-[#2848f0]"
                                >
                                    Read more
                                    <ChevronRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-7 flex items-center gap-5">
                    <button
                        onClick={goPrev}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#06122b] shadow-lg transition hover:scale-105"
                        aria-label="Previous about card"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={goNext}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#06122b] shadow-lg transition hover:scale-105"
                        aria-label="Next about card"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}
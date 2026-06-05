"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const applications = [
    {
        name: "Glass Bottles",
        title: "Printing on Glass Bottles",
        description:
            "Dovicod coding equipment can print and mark directly on glass bottles for batch number, MRP, expiry date and traceability codes.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/glass/videojet-laser-3340-glass-bottle-bottom.jpeg?w=1060&quality=80",
        // image: "/applications/plastic-containers.jpg",
    },
    {
        name: "PET Bottles",
        title: "Printing on PET Bottles",
        description:
            "High-speed coding solutions for PET bottles used in beverages, water, pharma, cosmetics and FMCG packaging.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/cij-pet-bottles-beverage.jpg?w=1060&quality=80",
    },
    {
        name: "Plastic Rigid Containers",
        title: "Printing on Plastic Rigid Containers",
        description:
            "Reliable coding on plastic containers, jars, cans and rigid packaging with clean readable print quality.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/cij-rigid-plastic-personal-care.jpg?w=1060&quality=80",
    },
    {
        name: "Corrugate",
        title: "Printing on Corrugated Boxes",
        description:
            "Large character and high-resolution coding for cartons, corrugated boxes, outer packaging and logistics marking.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/lcm-2380-box-corrugate.jpg?w=1060&quality=80",
    },
    {
        name: "Plastic and Rubber Parts",
        title: "Printing on Plastic and Rubber Parts",
        description:
            "Industrial coding and marking solutions for plastic parts, rubber components and manufacturing traceability.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/cij-rubber-part-hose.jpg?w=1060&quality=80",
    },
    {
        name: "Metal Parts",
        title: "Printing on Metal Parts",
        description:
            "Permanent marking and traceability solutions for metal components, tools, automotive parts and industrial products.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/substrate/laser-metal-part-auto.jpg?w=1060&quality=80",
    },
];

export default function HomeApplications() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeApp = applications[activeIndex];

    const goPrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? applications.length - 1 : prev - 1
        );
    };

    const goNext = () => {
        setActiveIndex((prev) =>
            prev === applications.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4">
                {/* Heading */}
                <div className="max-w-3xl">
                    <h2 className="text-2xl font-black text-gray-950">
                        Our Applications
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-gray-700">
                        Dovicod coding equipment can print and mark directly on glass,
                        plastic, metal, flexible film, cartons and packaging materials.
                    </p>
                </div>

                {/* Tabs */}
                <div className="mt-8">
                    <p className="mb-3 text-base font-medium text-gray-800">
                        Select an application:
                    </p>

                    <div className="overflow-x-auto">
                        <div className="flex min-w-max rounded-full bg-[#dbeafe] p-0.5">
                            {applications.map((app, index) => (
                                <button
                                    key={app.name}
                                    onClick={() => setActiveIndex(index)}
                                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeIndex === index
                                        ? "bg-[#06122b] text-white shadow-md"
                                        : "text-[#111827] hover:bg-white/70"
                                        }`}
                                >
                                    {app.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Big Image Section */}
            <div className="relative mt-5 h-[520px] overflow-hidden border-b-[6px] border-[#0057b8] bg-[#06122b] md:h-[620px]">
                <img
                    src={activeApp.image}
                    alt={activeApp.title}
                    className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/25" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-4 pb-24">
                    {/* Floating Card */}
                    <div className="w-full max-w-[460px] rounded-2xl bg-white p-7 shadow-2xl md:p-8">
                        <p className="text-xs font-semibold text-gray-600">
                            Our Applications
                        </p>

                        <h3 className="mt-2 text-2xl font-black text-gray-950 md:text-3xl">
                            {activeApp.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-gray-600">
                            {activeApp.description}
                        </p>

                        <Link
                            href="/industries"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#0057b8] px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-[#003f86]"
                        >
                            Learn more
                            <ChevronRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Bottom Controls */}
                <div className="absolute bottom-10 left-1/2 z-20 flex w-full max-w-7xl -translate-x-1/2 items-center justify-between px-4">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={goPrev}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#06122b] text-white shadow-xl transition hover:scale-105"
                            aria-label="Previous application"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <button
                            onClick={goNext}
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#06122b] text-white shadow-xl transition hover:scale-105"
                            aria-label="Next application"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2">
                        {applications.map((app, index) => (
                            <button
                                key={app.name}
                                onClick={() => setActiveIndex(index)}
                                className={`h-2.5 w-2.5 rounded-full transition ${activeIndex === index
                                    ? "bg-white"
                                    : "bg-white/50 hover:bg-white/80"
                                    }`}
                                aria-label={`Go to ${app.name}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
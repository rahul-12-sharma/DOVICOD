"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const productTabs = [
    {
        name: "Continuous Inkjet (CIJ)",
        title: "Continuous Inkjet (CIJ)",
        description:
            "Ideal for coding on flat or curved surfaces, continuous inkjet technology is a non-contact print method that utilizes a wide variety of inks to print on almost any substrate and product shape.",
        learnLink: "/products/continuous-inkjet-printer",
        rangeLink: "/products",
        products: [
            {
                category: "Continuous Inkjet (CIJ)",
                name: "DX-400 Continuous Inkjet Printer",
                text: "Engineered to deliver exceptional code quality and unwavering printer reliability, where performance meets speed for high throughput operations.",
                image: "https://dovicod.com/wp-content/uploads/2026/02/Continuous-Inkjet-Printer-Dx-400-430x430.png",
                // image: "/products/cij-printer.png",
                href: "/products/continuous-inkjet-printer",
            },
            {
                category: "Continuous Inkjet (CIJ)",
                name: "DX-600 Continuous Inkjet Printer",
                text: "Remarkable code quality down to 1.2mm in height – ideal for applications where legibility is critical and print space is limited.",
                image: "https://dovicod.com/wp-content/uploads/2026/02/DX-CJI-600-430x430.png",
                href: "/products/continuous-inkjet-printer",
            },
        ],
    },
    {
        name: "Laser Marking Systems",
        title: "Laser Marking Systems",
        description:
            "Permanent, high-quality and ink-free marking technology for metal, plastic, glass and industrial components.",
        learnLink: "/products/laser-marking-machine",
        rangeLink: "/products",
        products: [
            {
                category: "Laser Marking Systems",
                name: "Dovicod Laser 20W",
                text: "Compact laser marking system for permanent codes, logos, batch numbers and serial marking.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/laser-marking-system/uv/7920/7920-uv-laser-equip-1-group-tu440-controller.png?w=1060&quality=80",
                // image: "/products/laser-printer.png",
                href: "/products/laser-marking-machine",
            },
            {
                category: "Laser Marking Systems",
                name: "Dovicod Fiber Laser",
                text: "Best for metal parts, automotive components and traceability applications.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/laser-marking-system/co2/3350/3350-laser-screen-controller-new.jpg?w=1060&quality=80",
                href: "/products/laser-marking-machine",
            },
            {
                category: "Laser Marking Systems",
                name: "Dovicod CO2 Laser",
                text: "Excellent for glass, paper, cartons, plastics and packaging line applications.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/laser-marking-system/fiber/7340-7440/7440-fiber-laser-with-10m-cable-ver-a.jpg?w=1060&quality=80",
                href: "/products/laser-marking-machine",
            },
        ],
    },
    {
        name: "Thermal Transfer",
        title: "Thermal Transfer",
        description:
            "Clean and reliable ribbon-based coding solution for flexible packaging, labels, films and pouches.",
        learnLink: "/products/thermal-transfer-overprinter",
        rangeLink: "/products",
        products: [
            {
                category: "Thermal Transfer",
                name: "Dovicod TTO 32",
                text: "High-quality batch coding for flexible films and packaging machines.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/thermal-transfer-overprinter/6330-6530/6530-107mm-tto-printer-controller.jpg?w=1060&quality=80",
                // image: "/products/tto-printer.png",
                href: "/products/thermal-transfer-overprinter",
            },
            {
                category: "Thermal Transfer",
                name: "Dovicod TTO 53",
                text: "Reliable printing for pouches, labels and high-speed packaging lines.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/thermal-transfer-overprinter/6230/tto-6230-cassette-controller-front-ver-b.jpg?w=1060&quality=80",
                href: "/products/thermal-transfer-overprinter",
            },
        ],
    },
    {
        name: "Thermal Inkjet",
        title: "Thermal Inkjet",
        description:
            "Compact high-resolution printing solution for cartons, labels, QR codes, barcodes and variable data.",
        learnLink: "/products/thermal-inkjet-printer",
        rangeLink: "/products",
        products: [
            {
                category: "Thermal Inkjet",
                name: "Dovicod TIJ 25",
                text: "Simple cartridge-based printer for cartons, labels and secondary packaging.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/thermal-inkjet-printer/8520/thermal-inkjet-8520-overview-pd.jpg?w=1060&quality=80",
                // image: "/products/tij-printer.png",
                href: "/products/thermal-inkjet-printer",
            },
            {
                category: "Thermal Inkjet",
                name: "Dovicod TIJ Pro",
                text: "High-resolution text, logo, barcode and QR code printing solution.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/thermal-inkjet-printer/wolke-m610-oem/wolke-m610-oem-overview-pd.jpg?w=1060&quality=80",
                href: "/products/thermal-inkjet-printer",
            },
        ],
    },
    {
        name: "Case Coding and Labeling",
        title: "Case Coding and Labeling",
        description:
            "Large character and high-resolution coding for cartons, boxes, outer packaging and logistics applications.",
        learnLink: "/products/high-resolution-printer",
        rangeLink: "/products",
        products: [
            {
                category: "Case Coding and Labeling",
                name: "Dovicod HR Printer",
                text: "Large character printing for cartons, corrugated boxes and outer packaging.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/large-character-marking/2380/lcm-2380-printer-and-screen-canister-side-close-up.jpg?w=1060&quality=80",
                // image: "/products/high-resolution-printer.png",
                href: "/products/high-resolution-printer",
            },
            {
                category: "Case Coding and Labeling",
                name: "Dovicod Case Coder",
                text: "Reliable marking system for carton identification and logistics tracking.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/large-character-marking/unicorn/unicorn-production-line-overview-pd.jpg?w=1060&quality=80",
                href: "/products/high-resolution-printer",
            },
            {
                category: "Case Coding and Labeling",
                name: "Dovicod Label Printer",
                text: "Smart label printing solution for product identification and packaging.",
                image: "https://global.videojet.com/wp-content/uploads/dam/image/products/label-printer-applicator/9560/lpa-9560-front.jpg?w=1060&quality=80",
                href: "/products/high-resolution-printer",
            },
        ],
    },
];

export default function HomeProducts() {
    const [activeIndex, setActiveIndex] = useState(0);
    const activeTab = productTabs[activeIndex];

    const goPrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? productTabs.length - 1 : prev - 1
        );
    };

    const goNext = () => {
        setActiveIndex((prev) =>
            prev === productTabs.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4">
                <h2 className="text-xl font-black text-gray-950">Our Products</h2>

                <div className="mt-10">
                    <p className="mb-3 text-base font-medium text-gray-800">
                        Select a technology
                    </p>

                    {/* Tabs */}
                    <div className="overflow-x-auto">
                        <div className="flex min-w-max rounded-full bg-[#dbeafe] p-0.5">
                            {productTabs.map((tab, index) => (
                                <button
                                    key={tab.name}
                                    onClick={() => setActiveIndex(index)}
                                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeIndex === index
                                        ? "bg-[#06122b] text-white shadow-md"
                                        : "text-[#111827] hover:bg-white/70"
                                        }`}
                                >
                                    {tab.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Intro Row */}
                <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_330px]">
                    <div>
                        <h3 className="text-lg font-black text-gray-950">
                            {activeTab.title}
                        </h3>

                        <p className="mt-5 max-w-2xl text-[17px] leading-7 text-gray-800">
                            {activeTab.description}
                        </p>
                    </div>

                    <div className="flex flex-col gap-5 pt-1 text-right">
                        <Link
                            href={activeTab.learnLink}
                            className="inline-flex items-center justify-end gap-3 border-b border-[#1d4fff] pb-2 text-sm font-bold text-[#1d4fff]"
                        >
                            Learn more about {activeTab.title} technology
                            <ChevronRight size={17} />
                        </Link>

                        <Link
                            href={activeTab.rangeLink}
                            className="inline-flex items-center justify-end gap-3 border-b border-[#1d4fff] pb-2 text-sm font-bold text-[#1d4fff]"
                        >
                            View the full {activeTab.name.split(" ")[0]} range
                            <ChevronRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Product Cards */}
                <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {activeTab.products.map((product) => (
                        <div
                            key={product.name}
                            className="flex min-h-[390px] flex-col rounded-[18px] border border-[#b7ccff] bg-white p-5 transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <p className="text-xs font-black text-[#1d4fff]">
                                {product.category}
                            </p>

                            <h3 className="mt-2 text-lg font-black text-gray-950">
                                {product.name}
                            </h3>

                            <p className="mt-5 text-sm leading-6 text-gray-600">
                                {product.text}
                            </p>

                            <Link
                                href={product.href}
                                className="mt-5 inline-flex w-fit items-center gap-3 border-b border-[#1d4fff] pb-1 text-sm font-black text-[#1d4fff]"
                            >
                                Read more <ChevronRight size={16} />
                            </Link>

                            <div className="mt-auto flex justify-center pt-8">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-40 w-full object-contain"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Controls */}
                <div className="mt-7 flex flex-wrap items-center gap-7">
                    <div className="flex items-center gap-5">
                        <button
                            onClick={goPrev}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#06122b] text-white transition hover:scale-105"
                            aria-label="Previous product technology"
                        >
                            <ChevronLeft size={22} />
                        </button>

                        <button
                            onClick={goNext}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#06122b] text-white transition hover:scale-105"
                            aria-label="Next product technology"
                        >
                            <ChevronRight size={22} />
                        </button>
                    </div>

                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-5 rounded-full bg-[#2f55ff] px-6 py-3 text-sm font-black text-white shadow-lg transition hover:bg-[#1d4fff]"
                    >
                        Get a quote <ChevronRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
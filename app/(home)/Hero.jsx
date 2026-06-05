import Link from "next/link";
import { ArrowRight, Factory } from "lucide-react";

const heroImage =
    "https://global.videojet.com/wp-content/uploads/dam/image/homepage/wb-vj-hero-option-2.png?resize=1600,570";

export default function Hero() {
    return (
        <>
            {/* Mobile Hero */}
            <section className="mx-2 mt-2 overflow-hidden rounded-[24px] bg-[#06122b] md:hidden">
                {/* Clear Image */}
                <div className="h-[270px] w-full bg-white">
                    <img
                        src={heroImage}
                        alt="Dovicod Industrial Coding Machine"
                        className="h-full w-full object-cover object-[70%_center] brightness-110 contrast-105 saturate-110"
                    />
                </div>

                {/* Compact Text */}
                <div className="px-5 py-7">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[11px] font-black text-white">
                        <Factory size={14} className="text-[#f7941d]" />
                        Industrial Coding & Marking
                    </span>

                    <h1 className="mt-5 text-[31px] font-black leading-[1.08] text-white">
                        Reliable Coding Solutions for Industries
                    </h1>

                    <p className="mt-4 text-[15px] font-medium leading-7 text-white/85">
                        Batch coding, MRP, expiry date, barcode and QR code printing
                        solutions.
                    </p>

                    <div className="mt-6 grid gap-3">
                        <Link
                            href="/products"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057b8] px-6 py-4 text-sm font-black text-white shadow-xl"
                        >
                            Explore Products <ArrowRight size={17} />
                        </Link>

                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f7941d] px-6 py-4 text-sm font-black text-white shadow-xl"
                        >
                            Talk to Expert <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Desktop Hero */}
            <section className="relative mx-2 mt-2 hidden overflow-hidden rounded-[28px] bg-white md:block">
                <img
                    src={heroImage}
                    alt="Dovicod Industrial Coding Background"
                    className="absolute inset-0 h-full w-full object-cover object-center brightness-110 contrast-105 saturate-110"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-[#06122b]/82 via-[#06122b]/25 to-transparent" />

                <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl items-center px-6 py-20">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm font-black text-white backdrop-blur-md">
                            <Factory size={16} className="text-[#f7941d]" />
                            Industrial Coding & Marking
                        </span>

                        <h1 className="mt-7 text-6xl font-black leading-tight text-white">
                            Reliable Coding Solutions for Modern Industries
                        </h1>

                        <p className="mt-5 max-w-xl text-xl font-medium leading-8 text-white/90">
                            High-performance printers for batch coding, MRP, expiry date,
                            barcode and QR code printing.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 rounded-full bg-[#0057b8] px-8 py-4 font-black text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#003f86]"
                            >
                                Explore Products <ArrowRight size={18} />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-[#f7941d] px-8 py-4 font-black text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#e5820d]"
                            >
                                Talk to Expert <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
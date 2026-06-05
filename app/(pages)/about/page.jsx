import Link from "next/link";
import {
    ArrowRight,
    CheckCircle,
    Factory,
    Headphones,
    PackageCheck,
    ShieldCheck,
    Target,
    Users,
    Zap,
} from "lucide-react";

export const metadata = {
    title: "About Dovicod | Industrial Coding & Marking Solutions",
    description:
        "Dovicod provides industrial coding, marking and printing solutions for food, pharma, cosmetics, packaging and manufacturing industries.",
};

export default function AboutPage() {
    const stats = [
        {
            number: "10+",
            label: "Industrial Applications",
        },
        {
            number: "6+",
            label: "Product Categories",
        },
        {
            number: "24/7",
            label: "Support Focus",
        },
        {
            number: "100%",
            label: "Industrial Solutions",
        },
    ];

    const values = [
        {
            icon: <ShieldCheck />,
            title: "Reliable Technology",
            text: "We focus on dependable coding and marking systems built for continuous industrial production.",
        },
        {
            icon: <Target />,
            title: "Right Recommendation",
            text: "We help businesses choose the right printer based on product, packaging, line speed and print requirement.",
        },
        {
            icon: <Headphones />,
            title: "Expert Support",
            text: "From product selection to installation guidance, our team supports your coding and marking needs.",
        },
        {
            icon: <Zap />,
            title: "Efficient Production",
            text: "Our solutions help manufacturers print clean, readable and accurate codes with better efficiency.",
        },
    ];

    const industries = [
        "Food & Beverage",
        "Pharmaceuticals",
        "Cosmetics",
        "Packaging",
        "Automotive",
        "Manufacturing",
        "Cartons & Corrugated Boxes",
        "Plastic, Glass & Metal Products",
    ];

    return (
        <main className="bg-[#f7fafc]">
            {/* Hero Section */}
            <section className="relative mx-2 mt-2 overflow-hidden rounded-[28px] bg-[#06122b]">
                <img
                    src="/hero/factory-bg.jpg"
                    alt="Dovicod Industrial Background"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-[#06122b]/75" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#06122b]/95 via-[#003f86]/70 to-[#06122b]/35" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06122b]/90 via-transparent to-[#06122b]/40" />

                <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl items-center px-4 py-20">
                    <div className="max-w-4xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-black text-white shadow-lg backdrop-blur-md">
                            <Factory size={16} className="text-[#f7941d]" />
                            About Dovicod
                        </span>

                        <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl">
                            Industrial Coding & Marking Solutions for Modern Businesses
                        </h1>

                        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/85 md:text-xl">
                            Dovicod helps industries print batch codes, MRP, expiry date,
                            barcodes, QR codes and traceability information with reliable
                            industrial printing solutions.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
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
                                Contact Us <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="relative z-20 mx-auto -mt-12 max-w-7xl px-4">
                <div className="grid gap-5 rounded-[2rem] bg-white p-5 shadow-2xl ring-1 ring-gray-100 md:grid-cols-4">
                    {stats.map((item) => (
                        <div
                            key={item.label}
                            className="rounded-3xl bg-[#eef6ff] p-7 text-center"
                        >
                            <p className="text-4xl font-black text-[#0057b8]">
                                {item.number}
                            </p>
                            <p className="mt-2 font-bold text-gray-600">{item.label}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Who We Are */}
            <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 lg:grid-cols-2">
                <div>
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Who We Are
                    </span>

                    <h2 className="mt-4 text-3xl font-black leading-tight text-gray-950 md:text-5xl">
                        Helping Industries Print Better, Clearer & Faster Codes
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Dovicod provides industrial printers, coders and marking systems for
                        businesses that need reliable product identification and packaging
                        printing. Our solutions are suitable for bottles, pouches, cartons,
                        labels, films, plastic, glass, metal and corrugated boxes.
                    </p>

                    <p className="mt-5 text-lg leading-8 text-gray-600">
                        Whether you need batch number printing, manufacturing date, expiry
                        date, MRP, barcode, QR code or permanent marking, Dovicod helps you
                        choose the right solution for your production line.
                    </p>

                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {[
                            "Batch coding",
                            "Date coding",
                            "MRP printing",
                            "Barcode & QR code",
                            "Product traceability",
                            "Packaging line printing",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-3">
                                <CheckCircle className="shrink-0 text-[#f7941d]" size={20} />
                                <p className="font-bold text-gray-700">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-gray-100">
                        <img
                            src="/about/about-factory.jpg"
                            alt="Dovicod Factory Solution"
                            className="h-[520px] w-full object-cover"
                        />
                    </div>

                    <div className="absolute -bottom-7 left-7 rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-gray-100">
                        <div className="flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                <PackageCheck />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-gray-950">
                                    Smart Coding
                                </p>
                                <p className="font-bold text-gray-500">
                                    For modern production lines
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Vision */}
            <section className="bg-white py-20">
                <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-3">
                    <div className="rounded-[2rem] bg-[#003f86] p-8 text-white shadow-xl">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#f7941d]">
                            <Target />
                        </div>

                        <h3 className="text-2xl font-black">Our Mission</h3>

                        <p className="mt-4 leading-8 text-white/80">
                            To provide reliable, efficient and easy-to-use coding and marking
                            solutions that help industries improve product identification and
                            traceability.
                        </p>
                    </div>

                    <div className="rounded-[2rem] bg-[#f7941d] p-8 text-white shadow-xl">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                            <Zap />
                        </div>

                        <h3 className="text-2xl font-black">Our Vision</h3>

                        <p className="mt-4 leading-8 text-white/90">
                            To become a trusted name for industrial printing, coding and
                            marking solutions across manufacturing and packaging industries.
                        </p>
                    </div>

                    <div className="rounded-[2rem] bg-[#06122b] p-8 text-white shadow-xl">
                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#f7941d]">
                            <Users />
                        </div>

                        <h3 className="text-2xl font-black">Our Approach</h3>

                        <p className="mt-4 leading-8 text-white/80">
                            We understand your product, packaging material and line speed,
                            then recommend the right coding machine for your application.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="mx-auto max-w-7xl px-4 py-20">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Why Businesses Choose Us
                    </span>

                    <h2 className="mt-4 text-3xl font-black leading-tight text-gray-950 md:text-5xl">
                        Built for Industrial Reliability
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-gray-600">
                        We focus on practical, reliable and production-ready coding
                        solutions for different industries and packaging formats.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {values.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-[2rem] bg-white p-7 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                {item.icon}
                            </div>

                            <h3 className="text-xl font-black text-gray-950">
                                {item.title}
                            </h3>

                            <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Industries */}
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                            Industries We Serve
                        </span>

                        <h2 className="mt-4 text-3xl font-black leading-tight text-gray-950 md:text-5xl">
                            Coding Solutions for Multiple Industries
                        </h2>

                        <p className="mt-5 text-lg leading-8 text-gray-600">
                            Dovicod machines are suitable for various surfaces and packaging
                            materials used across modern industries.
                        </p>

                        <Link
                            href="/industries"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0057b8] px-7 py-4 font-black text-white shadow-lg transition hover:bg-[#003f86]"
                        >
                            Explore Industries <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {industries.map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
                            >
                                <CheckCircle className="shrink-0 text-[#f7941d]" size={20} />
                                <p className="font-black text-gray-800">{item}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="mx-auto max-w-7xl px-4 py-20">
                <div className="relative overflow-hidden rounded-[2rem] bg-[#003f86] p-10 text-white md:p-16">
                    <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#f7941d]/20 blur-3xl" />

                    <div className="relative max-w-3xl">
                        <span className="font-black uppercase tracking-[0.2em] text-[#f7941d]">
                            Need Expert Help?
                        </span>

                        <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                            Not sure which coding machine is right for your production line?
                        </h2>

                        <p className="mt-5 text-lg leading-8 text-white/80">
                            Share your product, packaging type, production speed and printing
                            requirement. Our team will recommend the right solution.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f7941d] px-8 py-4 font-black text-white shadow-lg"
                        >
                            Request Consultation <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
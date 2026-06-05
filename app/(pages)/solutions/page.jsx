import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { Barcode, CalendarDays, QrCode, Tag, PackageCheck, ScanLine } from "lucide-react";

export const metadata = {
    title: "Solutions | Dovicod",
    description:
        "Dovicod provides batch coding, date coding, MRP printing, barcode, QR code and traceability solutions.",
};

export default function SolutionsPage() {
    const solutions = [
        {
            icon: <CalendarDays />,
            title: "Date Coding",
            text: "Manufacturing date, expiry date and best-before coding for packaging.",
        },
        {
            icon: <Tag />,
            title: "MRP Printing",
            text: "Clear and accurate MRP printing for product packaging and cartons.",
        },
        {
            icon: <Barcode />,
            title: "Barcode Printing",
            text: "Barcode printing for identification, logistics and tracking.",
        },
        {
            icon: <QrCode />,
            title: "QR Code Printing",
            text: "QR code printing for traceability, offers and digital product information.",
        },
        {
            icon: <ScanLine />,
            title: "Batch Coding",
            text: "Batch number and lot number printing for manufacturing compliance.",
        },
        {
            icon: <PackageCheck />,
            title: "Packaging Line Integration",
            text: "Printer integration support for production and packaging lines.",
        },
    ];

    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto max-w-7xl px-4">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Solutions
                    </span>

                    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                        Complete Coding & Marking Solutions
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                        From batch coding to QR code printing, Dovicod helps you print
                        accurate product information on multiple packaging types.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20">
                <SectionHeading
                    eyebrow="What We Provide"
                    title="Solutions for Product Identification"
                    description="Our machines are designed for modern industries that need reliable, readable and traceable product coding."
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {solutions.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-100"
                        >
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                {item.icon}
                            </div>

                            <h3 className="text-2xl font-black text-gray-950">
                                {item.title}
                            </h3>

                            <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <CTA />
        </main>
    );
}
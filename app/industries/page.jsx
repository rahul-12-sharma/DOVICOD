import IndustryCard from "@/components/IndustryCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { industries } from "@/data/industries";

export const metadata = {
    title: "Industries | Dovicod",
    description:
        "Dovicod provides coding and marking solutions for food, pharma, cosmetics, packaging, automotive and manufacturing industries.",
};

export default function IndustriesPage() {
    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto max-w-7xl px-4">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Industries
                    </span>

                    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                        Coding Solutions for Every Industry
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                        Dovicod machines help industries print batch code, MRP, expiry date,
                        barcode, QR code and product traceability information.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20">
                <SectionHeading
                    eyebrow="Applications"
                    title="Industries We Serve"
                    description="Our coding and marking solutions are suitable for different products, surfaces and packaging formats."
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {industries.map((industry) => (
                        <IndustryCard key={industry.slug} industry={industry} />
                    ))}
                </div>
            </section>

            <CTA />
        </main>
    );
}
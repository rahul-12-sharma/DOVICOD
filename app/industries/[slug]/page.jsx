import { industries } from "@/data/industries";
import { notFound } from "next/navigation";
import CTA from "@/components/CTA";
import { CheckCircle } from "lucide-react";

export function generateStaticParams() {
    return industries.map((industry) => ({
        slug: industry.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const industry = industries.find((item) => item.slug === slug);

    if (!industry) {
        return {
            title: "Industry Not Found | Dovicod",
        };
    }

    return {
        title: `${industry.name} Coding Solutions | Dovicod`,
        description: industry.shortDescription,
    };
}

export default async function IndustryDetailPage({ params }) {
    const { slug } = await params;
    const industry = industries.find((item) => item.slug === slug);

    if (!industry) {
        notFound();
    }

    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
                    <div>
                        <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                            Industry Solution
                        </span>

                        <h1 className="mt-4 text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                            {industry.name}
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            {industry.description}
                        </p>
                    </div>

                    <div className="overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-gray-100">
                        <img
                            src={industry.image}
                            alt={industry.name}
                            className="h-[420px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20">
                <h2 className="text-3xl font-black text-gray-950">
                    Recommended Coding Solutions
                </h2>

                <div className="mt-8 grid gap-5 md:grid-cols-2">
                    {industry.solutions.map((solution) => (
                        <div
                            key={solution}
                            className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
                        >
                            <CheckCircle className="mt-1 shrink-0 text-[#f7941d]" />
                            <p className="font-bold text-gray-700">{solution}</p>
                        </div>
                    ))}
                </div>
            </section>

            <CTA />
        </main>
    );
}
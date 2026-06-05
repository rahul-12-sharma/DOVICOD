import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import CTA from "@/components/CTA";
import { CheckCircle } from "lucide-react";

export function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const product = products.find((item) => item.slug === slug);

    if (!product) {
        return {
            title: "Product Not Found | Dovicod",
        };
    }

    return {
        title: `${product.name} | Dovicod`,
        description: product.shortDescription,
    };
}

export default async function ProductDetailPage({ params }) {
    const { slug } = await params;
    const product = products.find((item) => item.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 lg:grid-cols-2">
                    <div>
                        <span className="font-black uppercase tracking-[0.2em] text-[#f7941d]">
                            {product.category}
                        </span>

                        <h1 className="mt-4 text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                            {product.name}
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            {product.description}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                href="/contact"
                                className="rounded-full bg-[#0057b8] px-8 py-4 font-black text-white shadow-lg transition hover:bg-[#003f86]"
                            >
                                Get Quote
                            </Link>

                            <Link
                                href="/products"
                                className="rounded-full border-2 border-[#0057b8] px-8 py-4 font-black text-[#0057b8]"
                            >
                                Back to Products
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-[420px] w-full object-contain"
                        />
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2">
                <div>
                    <h2 className="text-3xl font-black text-gray-950">Key Features</h2>

                    <div className="mt-6 space-y-4">
                        {product.features.map((feature) => (
                            <div
                                key={feature}
                                className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
                            >
                                <CheckCircle className="mt-1 shrink-0 text-[#f7941d]" />
                                <p className="font-bold text-gray-700">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-black text-gray-950">
                        Technical Overview
                    </h2>

                    <div className="mt-6 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100">
                        {product.specs.map((spec) => (
                            <div
                                key={spec.label}
                                className="grid grid-cols-2 border-b border-gray-100 p-5 last:border-b-0"
                            >
                                <p className="font-black text-gray-950">{spec.label}</p>
                                <p className="text-gray-600">{spec.value}</p>
                            </div>
                        ))}
                    </div>

                    <h3 className="mt-10 text-2xl font-black text-gray-950">
                        Applications
                    </h3>

                    <div className="mt-5 flex flex-wrap gap-3">
                        {product.applications.map((item) => (
                            <span
                                key={item}
                                className="rounded-full bg-[#0057b8]/10 px-4 py-2 font-black text-[#0057b8]"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <CTA />
        </main>
    );
}
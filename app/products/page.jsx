import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { products } from "@/data/products";

export const metadata = {
    title: "Products | Dovicod",
    description:
        "Explore Dovicod industrial coding and marking machines including CIJ, TIJ, laser marking, TTO and high resolution printers.",
};

export default function ProductsPage() {
    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto max-w-7xl px-4">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Dovicod Products
                    </span>

                    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                        Industrial Coding & Marking Machines
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                        Explore our range of printers for batch coding, date coding, MRP
                        printing, barcode, QR code and product traceability.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20">
                <SectionHeading
                    eyebrow="Machine Range"
                    title="Choose the Right Printer"
                    description="Every production line has different coding needs. Select a product category to view details."
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <ProductCard key={product.slug} product={product} />
                    ))}
                </div>
            </section>

            <CTA />
        </main>
    );
}
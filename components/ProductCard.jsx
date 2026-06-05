import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ProductCard({ product }) {
    return (
        <div className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="mb-6 flex h-56 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eef6ff] to-white p-5">
                <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-48 object-contain transition duration-300 group-hover:scale-105"
                />
            </div>

            <span className="text-sm font-black uppercase tracking-wide text-[#f7941d]">
                {product.category}
            </span>

            <h3 className="mt-3 text-2xl font-black text-gray-950">
                {product.name}
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
                {product.shortDescription}
            </p>

            <Link
                href={`/products/${product.slug}`}
                className="mt-6 inline-flex items-center gap-2 font-black text-[#0057b8]"
            >
                View Details <ArrowRight size={18} />
            </Link>
        </div>
    );
}
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function IndustryCard({ industry }) {
    return (
        <Link
            href={`/industries/${industry.slug}`}
            className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
        >
            <div className="h-56 overflow-hidden bg-[#eef6ff]">
                <img
                    src={industry.image}
                    alt={industry.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            <div className="p-6">
                <h3 className="text-2xl font-black text-gray-950">{industry.name}</h3>

                <p className="mt-3 leading-7 text-gray-600">
                    {industry.shortDescription}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 font-black text-[#0057b8]">
                    Learn More <ArrowRight size={18} />
                </span>
            </div>
        </Link>
    );
}
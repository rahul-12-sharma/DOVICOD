import Link from "next/link";
import { ChevronRight } from "lucide-react";

const resources = [
    {
        type: "White Papers",
        title: "Preventing coding errors in your production process",
        linkText: "Download white paper",
        href: "/resources",
    },
    {
        type: "Application Notes",
        title: "Best inks for printing bar codes and batch codes",
        linkText: "Download application note",
        href: "/resources",
    },
    {
        type: "Case Studies",
        title: "How coding solutions improve packaging efficiency",
        linkText: "Download case study",
        href: "/resources",
    },
];

const supportCards = [
    {
        title: "Onsite Service by Dovicod Technicians",
        text: "Our trained service team helps with installation, servicing and maintaining your coding equipment.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/homepage/onsite-service-image.jpg",
        // image: "/support/onsite-service.jpg",
        linkText: "",
        href: "/service-support",
    },
    {
        title: "Technical Phone Support",
        text: "Get quick assistance from our support team. Keep your model and serial number ready for faster service.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/homepage/phone-support-service-image.jpg?resize=300,178",
        linkText: "",
        href: "/service-support",
    },
    {
        title: "Product Documentation",
        text: "Access product manuals, consumable details and machine guidance for your coding solutions.",
        image: "https://global.videojet.com/wp-content/uploads/dam/image/homepage/sds-service-image.jpg?resize=300,178",
        linkText: "Download Documents",
        href: "/resources",
    },
];

export default function HomeResourcesSupport() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4">
                {/* Resources Header */}
                <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
                    <div>
                        <h2 className="text-2xl font-black text-gray-950">Resources</h2>

                        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700">
                            Dovicod offers expert advice, tips and useful resources to help
                            manufacturers improve production line coding and marking.
                        </p>
                    </div>

                    <div className="flex flex-col items-start gap-5 lg:items-end">
                        <Link
                            href="/resources"
                            className="inline-flex items-center gap-4 border-b border-[#2848ff] pb-2 text-sm font-black text-[#2848ff]"
                        >
                            Read our Frequently Asked Questions
                            <ChevronRight size={17} />
                        </Link>

                        <Link
                            href="/resources"
                            className="inline-flex items-center gap-4 border-b border-[#2848ff] pb-2 text-sm font-black text-[#2848ff]"
                        >
                            Find a Safety Data Sheet SDS
                            <ChevronRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Resource Cards */}
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {resources.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-2xl bg-[#dbeafe] p-7 transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <p className="text-xs font-semibold text-gray-800">
                                {item.type}
                            </p>

                            <h3 className="mt-6 min-h-[90px] text-2xl font-black leading-tight text-[#2848ff]">
                                {item.title}
                            </h3>

                            <Link
                                href={item.href}
                                className="mt-5 inline-flex items-center gap-4 border-b border-[#2848ff] pb-1 text-sm font-black text-[#2848ff]"
                            >
                                {item.linkText}
                                <ChevronRight size={17} />
                            </Link>
                        </div>
                    ))}
                </div>

                {/* Technical Service Header */}
                <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_360px]">
                    <div>
                        <h2 className="text-2xl font-black text-gray-950">
                            Technical Service and Support
                        </h2>

                        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-700">
                            Rely on Dovicod’s technical experts to help you optimize your
                            coding solution and keep your production line running smoothly.
                        </p>
                    </div>

                    <div className="flex items-start lg:justify-end">
                        <Link
                            href="/service-support"
                            className="inline-flex items-center gap-4 border-b border-[#2848ff] pb-2 text-sm font-black text-[#2848ff]"
                        >
                            Visit the Tech Support page
                            <ChevronRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* Support Cards */}
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {supportCards.map((item) => (
                        <div key={item.title} className="group">
                            <div className="overflow-hidden rounded-2xl bg-[#eef6ff]">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            <h3 className="mt-5 text-base font-black text-gray-950">
                                {item.title}
                            </h3>

                            <p className="mt-5 text-lg leading-8 text-gray-700">
                                {item.text}
                            </p>

                            {item.linkText && (
                                <Link
                                    href={item.href}
                                    className="mt-5 inline-flex items-center gap-4 border-b border-[#2848ff] pb-1 text-sm font-black text-[#2848ff]"
                                >
                                    {item.linkText}
                                    <ChevronRight size={17} />
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
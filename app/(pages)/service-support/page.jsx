import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { Headphones, Wrench, Settings, Package, ShieldCheck, Clock } from "lucide-react";

export const metadata = {
    title: "Service & Support | Dovicod",
    description:
        "Dovicod provides installation, maintenance, consumables and technical support for industrial coding and marking machines.",
};

export default function ServiceSupportPage() {
    const services = [
        {
            icon: <Settings />,
            title: "Installation Support",
            text: "Guidance and support for machine setup on your production line.",
        },
        {
            icon: <Wrench />,
            title: "Maintenance Assistance",
            text: "Support for smooth machine operation and reduced downtime.",
        },
        {
            icon: <Package />,
            title: "Consumables Supply",
            text: "Inks, makeup, cartridges and printer consumables support.",
        },
        {
            icon: <Headphones />,
            title: "Technical Support",
            text: "Expert help for troubleshooting and printer usage guidance.",
        },
        {
            icon: <ShieldCheck />,
            title: "Reliable Service",
            text: "Dependable support for long-term industrial performance.",
        },
        {
            icon: <Clock />,
            title: "Quick Response",
            text: "Fast support for production line requirements.",
        },
    ];

    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto max-w-7xl px-4">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Service & Support
                    </span>

                    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                        Support That Keeps Your Production Running
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                        Dovicod provides support for installation, operation, maintenance,
                        consumables and machine guidance.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-20">
                <SectionHeading
                    eyebrow="Support Services"
                    title="Complete Assistance for Your Coding Machines"
                    description="Our team helps you choose, install and maintain the right solution for your production line."
                />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((item) => (
                        <div
                            key={item.title}
                            className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-100"
                        >
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7941d]/10 text-[#f7941d]">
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
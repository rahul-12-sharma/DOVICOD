import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
    title: "Contact Dovicod | Get Quote",
    description:
        "Contact Dovicod for industrial coding and marking machine enquiry, product recommendation and support.",
};

export default function ContactPage() {
    return (
        <main>
            <section className="bg-[#eef6ff] py-20">
                <div className="mx-auto max-w-7xl px-4">
                    <span className="font-black uppercase tracking-[0.2em] text-[#0057b8]">
                        Contact Us
                    </span>

                    <h1 className="mt-4 max-w-4xl text-4xl font-black leading-tight text-gray-950 md:text-6xl">
                        Need a Coding or Marking Solution?
                    </h1>

                    <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                        Share your product, packaging type and printing requirement. Our
                        team will help you choose the right machine.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-2">
                <div>
                    <h2 className="text-3xl font-black text-gray-950">
                        Get in Touch
                    </h2>

                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        Fill the enquiry form or contact us directly for product guidance,
                        quotation and support.
                    </p>

                    <div className="mt-8 space-y-5">
                        <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                <Phone />
                            </div>
                            <div>
                                <h3 className="font-black">Phone</h3>
                                <p className="mt-1 text-gray-600">+91 00000 00000</p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                <Mail />
                            </div>
                            <div>
                                <h3 className="font-black">Email</h3>
                                <p className="mt-1 text-gray-600">info@dovicod.com</p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                                <MapPin />
                            </div>
                            <div>
                                <h3 className="font-black">Location</h3>
                                <p className="mt-1 text-gray-600">India</p>
                            </div>
                        </div>
                    </div>
                </div>

                <ContactForm />
            </section>
        </main>
    );
}
import Link from "next/link";

export default function CTA() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-20">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#003f86] p-10 text-white md:p-16">
                <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#f7941d]/20 blur-3xl" />

                <div className="relative max-w-3xl">
                    <span className="font-black uppercase tracking-[0.2em] text-[#f7941d]">
                        Need Expert Help?
                    </span>

                    <h2 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                        Not sure which coding machine is right for your production line?
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-white/80">
                        Share your product, packaging type, production speed and printing
                        requirement. Our team will recommend the right solution.
                    </p>

                    <Link
                        href="/contact"
                        className="mt-8 inline-block rounded-full bg-[#f7941d] px-8 py-4 font-black text-white shadow-lg"
                    >
                        Request Consultation
                    </Link>
                </div>
            </div>
        </section>
    );
}
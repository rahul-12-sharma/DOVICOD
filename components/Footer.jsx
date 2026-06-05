import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#111827] text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <h2 className="text-3xl font-black">DOVICOD</h2>

                    <p className="mt-4 leading-7 text-white/70">
                        Industrial coding, marking and printing solutions for modern
                        manufacturing and packaging lines.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-black">Products</h3>

                    <div className="mt-5 space-y-3 text-white/70">
                        <Link href="/products/continuous-inkjet-printer" className="block hover:text-white">
                            Continuous Inkjet Printer
                        </Link>
                        <Link href="/products/thermal-inkjet-printer" className="block hover:text-white">
                            Thermal Inkjet Printer
                        </Link>
                        <Link href="/products/laser-marking-machine" className="block hover:text-white">
                            Laser Marking Machine
                        </Link>
                        <Link href="/products/high-resolution-printer" className="block hover:text-white">
                            High Resolution Printer
                        </Link>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-black">Quick Links</h3>

                    <div className="mt-5 space-y-3 text-white/70">
                        <Link href="/about" className="block hover:text-white">
                            About Us
                        </Link>
                        <Link href="/industries" className="block hover:text-white">
                            Industries
                        </Link>
                        <Link href="/solutions" className="block hover:text-white">
                            Solutions
                        </Link>
                        <Link href="/service-support" className="block hover:text-white">
                            Service & Support
                        </Link>
                        <Link href="/contact" className="block hover:text-white">
                            Contact
                        </Link>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-black">Contact</h3>

                    <div className="mt-5 space-y-4 text-white/70">
                        <p className="flex gap-3">
                            <Phone size={18} className="mt-1 text-[#f7941d]" />
                            +91 00000 00000
                        </p>

                        <p className="flex gap-3">
                            <Mail size={18} className="mt-1 text-[#f7941d]" />
                            info@dovicod.com
                        </p>

                        <p className="flex gap-3">
                            <MapPin size={18} className="mt-1 text-[#f7941d]" />
                            India
                        </p>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
                © {new Date().getFullYear()} Dovicod. All rights reserved.
            </div>
        </footer>
    );
}
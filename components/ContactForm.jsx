"use client";

import { useState } from "react";

export default function ContactForm() {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-gray-100 md:p-8"
        >
            <div className="grid gap-5 md:grid-cols-2">
                <div>
                    <label className="mb-2 block font-bold text-gray-700">Name</label>
                    <input
                        required
                        type="text"
                        placeholder="Your name"
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#0057b8]"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-bold text-gray-700">Phone</label>
                    <input
                        required
                        type="tel"
                        placeholder="+91"
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#0057b8]"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-bold text-gray-700">Email</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#0057b8]"
                    />
                </div>

                <div>
                    <label className="mb-2 block font-bold text-gray-700">Product</label>
                    <select className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#0057b8]">
                        <option>Continuous Inkjet Printer</option>
                        <option>Thermal Inkjet Printer</option>
                        <option>Laser Marking Machine</option>
                        <option>Thermal Transfer Overprinter</option>
                        <option>High Resolution Printer</option>
                        <option>Inks & Consumables</option>
                    </select>
                </div>
            </div>

            <div className="mt-5">
                <label className="mb-2 block font-bold text-gray-700">Message</label>
                <textarea
                    rows="5"
                    placeholder="Tell us about your printing requirement"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 outline-none focus:border-[#0057b8]"
                ></textarea>
            </div>

            <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#0057b8] px-7 py-4 font-black text-white transition hover:bg-[#003f86]"
            >
                Submit Enquiry
            </button>

            {submitted && (
                <p className="mt-4 rounded-2xl bg-green-50 p-4 text-center font-bold text-green-700">
                    Thank you! Your enquiry has been submitted.
                </p>
            )}
        </form>
    );
}
import Hero from "@/app/(home)/Hero";
import ProductCard from "@/components/ProductCard";
import IndustryCard from "@/components/IndustryCard";
import SectionHeading from "@/components/SectionHeading";
import CTA from "@/components/CTA";
import { products } from "@/data/products";
import { industries } from "@/data/industries";
import HomeProducts from "@/app/(home)/HomeProducts";
import HomeApplications from "./(home)/HomeApplications";
import HomeAboutSection from "./(home)/HomeAboutSection";
import HomeResourcesSupport from "./(home)/HomeResourcesSupport";
import { CheckCircle, Headphones, Home, Settings, ShieldCheck, Zap } from "lucide-react";

export default function HomePage() {
  const whyChoose = [
    {
      icon: <Zap />,
      title: "High-Speed Coding",
      text: "Reliable printing solutions for fast production lines.",
    },
    {
      icon: <Settings />,
      title: "Easy Operation",
      text: "User-friendly machines with simple operation and maintenance.",
    },
    {
      icon: <ShieldCheck />,
      title: "Industrial Reliability",
      text: "Built for manufacturing, packaging and continuous production.",
    },
    {
      icon: <Headphones />,
      title: "Expert Support",
      text: "Guidance, installation support and after-sales assistance.",
    },
  ];

  return (
    <main>

      <Hero />

      <HomeProducts />

      <HomeApplications />

      <HomeAboutSection />

      <HomeResourcesSupport />

      <section className="mx-auto max-w-7xl px-4 py-20">
        <SectionHeading
          eyebrow="Why Choose Dovicod"
          title="Reliable Solutions for Modern Production Lines"
          description="From machine selection to installation and support, Dovicod helps you print accurate, clean and reliable codes."
          center
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-gray-100"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0057b8]/10 text-[#0057b8]">
                {item.icon}
              </div>

              <h3 className="text-xl font-black text-gray-950">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#eef6ff] py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Our Process"
            title="Simple Process, Better Recommendation"
            description="We understand your requirement and suggest the right printer for your product and packaging."
          />

          <div className="grid gap-6 md:grid-cols-4">
            {[
              "Share Requirement",
              "Machine Recommendation",
              "Installation Support",
              "After-Sales Service",
            ].map((step, index) => (
              <div key={step} className="rounded-3xl bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#f7941d] text-xl font-black text-white">
                  {index + 1}
                </div>

                <h3 className="text-xl font-black">{step}</h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {index === 0 &&
                    "Tell us your product, packaging and coding needs."}
                  {index === 1 &&
                    "Our expert team suggests the right coding solution."}
                  {index === 2 &&
                    "Get setup guidance for smooth production line use."}
                  {index === 3 &&
                    "We support you with service and consumables."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </main>
  );
}
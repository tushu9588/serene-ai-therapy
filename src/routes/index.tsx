import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { Journeys } from "@/components/landing/Journeys";
import { Practice } from "@/components/landing/Practice";
import { Testimonials } from "@/components/landing/Testimonials";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aurelia — A sanctuary for the modern mind" },
      { name: "description", content: "AI-guided therapy, somatic practice and ancient ritual — designed to bring you home to yourself. Begin your seven-day journey with Aurelia." },
      { property: "og:title", content: "Aurelia — A sanctuary for the modern mind" },
      { property: "og:description", content: "Cinematic, luxury wellness platform for emotional healing." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Journeys />
      <Practice />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}

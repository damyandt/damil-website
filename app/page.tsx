import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Dashboard } from "@/components/dashboard-preview";
import { Pricing } from "@/components/pricing";
import { CTA } from "@/components/cta";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import ThemePreview from "@/components/theme";

export default function Home() {
  return (
    <main className="min-h-screen scroll-smooth">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Dashboard />
      <ThemePreview />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}

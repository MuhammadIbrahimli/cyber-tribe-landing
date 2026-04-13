import { Header } from "@/components/cyber-tribe/Header";
import { Hero } from "@/components/cyber-tribe/Hero";
import { HardwareSection } from "@/components/cyber-tribe/HardwareSection";
import { PricingTabs } from "@/components/cyber-tribe/PricingTabs";
import { KampaniyalarSection } from "@/components/cyber-tribe/KampaniyalarSection";
import { BookingRules } from "@/components/cyber-tribe/BookingRules";
import { Footer } from "@/components/cyber-tribe/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#07070c] text-zinc-200">
        <Hero />
        <HardwareSection />
        <PricingTabs />
        <KampaniyalarSection />
        <BookingRules />
      </main>
      <Footer />
    </>
  );
}

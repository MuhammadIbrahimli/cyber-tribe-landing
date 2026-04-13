import { LoyaltySection } from "./LoyaltySection";
import { CampaignsBlock } from "./CampaignsBlock";

export function KampaniyalarSection() {
  return (
    <section
      id="kampaniyalar"
      className="scroll-mt-24 px-4 py-16 md:py-22"
    >
      <div className="mx-auto max-w-5xl">
        <LoyaltySection />
        <CampaignsBlock />
      </div>
    </section>
  );
}

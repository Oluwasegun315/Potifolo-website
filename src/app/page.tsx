import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { TrustSignals } from "@/components/home/trust-signals";
import { HomeAbout } from "@/components/home/home-about";
import { FullStackSection } from "@/components/home/fullstack-section";
import { WhyHireSection } from "@/components/home/why-hire-section";
import { WorkProcess } from "@/components/home/work-process";
import { IntroSection } from "@/components/home/intro-section";
import { ProofStrip } from "@/components/home/proof-strip";
import { SelectedWork } from "@/components/home/selected-work";
import { CapabilitiesSkills } from "@/components/home/capabilities-skills";
import { NigeriaDeveloper } from "@/components/home/nigeria-developer";
import { ClientPromise } from "@/components/home/client-promise";
import { ProofSection } from "@/components/home/proof-section";
import { GlobalReach } from "@/components/home/global-reach";
import { PricingPreview } from "@/components/home/pricing-preview";
import { DeliverablesSection } from "@/components/home/deliverables-section";
import { ContactStrip } from "@/components/home/contact-strip";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";
import { PageTransition } from "@/components/layout/page-transition";
import { JsonLd } from "@/components/seo/json-ld";
import { faqs } from "@/data/faq";
import { siteConfig } from "@/data/site";
import { buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  keywords: siteConfig.keywords,
});

export default function HomePage() {
  return (
    <PageTransition>
      <JsonLd data={faqJsonLd(faqs)} />
      <Hero />
      <TrustBar />
      <TrustSignals />
      <HomeAbout />
      <NigeriaDeveloper />
      <SelectedWork />
      <CapabilitiesSkills />
      <FullStackSection />
      <GlobalReach />
      <WhyHireSection />
      <DeliverablesSection />
      <WorkProcess />
      <IntroSection />
      <PricingPreview />
      <ProofStrip />
      <ClientPromise />
      <ProofSection />
      <ContactStrip />
      <FaqSection />
      <CtaSection />
    </PageTransition>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/home/Hero';
import { PopularToolsSection } from '@/components/home/PopularToolsSection';
import { CategorySection } from '@/components/home/CategorySection';
import { RecentlyAddedSection } from '@/components/home/RecentlyAddedSection';
import { WhyToolMeow } from '@/components/home/WhyToolMeow';
import { HomeSeoContent } from '@/components/home/HomeSeoContent';
import { AdSlot } from '@/components/ads/AdSlot';
import { buildWebsiteJsonLd, buildOrganizationJsonLd, constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'ToolMeow — 46+ Free Online Tools (PDF, Image, Calculators & Dev)',
  description:
    '46+ free online tools for image compression, PDF merging, BMI, GST, EMI, SIP calculators, JSON formatting, UUID, JWT & QR code generation. 100% browser-based, zero uploads.',
  path: '/',
});

export default function HomePage() {
  const websiteJsonLd = buildWebsiteJsonLd();
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-[#FAFAF9]">
        <Header />
        <main className="flex-1">
          <Hero />
          <PopularToolsSection />
          <AdSlot slot="inContent" className="max-w-[1200px] mx-auto px-4" />
          <CategorySection />
          <RecentlyAddedSection />
          <WhyToolMeow />
          <HomeSeoContent />
          <AdSlot slot="footer" className="max-w-[1200px] mx-auto px-4" />
        </main>
        <Footer />
      </div>
    </>
  );
}

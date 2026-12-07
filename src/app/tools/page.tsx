import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { ToolsPageClient } from '@/components/tools/ToolsPageClient';
import { TOOLS } from '@/config/tools';
import { siteConfig } from '@/config/site';
import { constructMetadata, buildBreadcrumbJsonLd, buildCollectionJsonLd } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'All 46+ Free Online Browser Tools — Zero Uploads',
  description:
    'Browse 46+ free online tools on ToolMeow: image compressor, PDF merger, EMI & GST calculators, JSON formatter, QR code, JWT decoder, and more. 100% private in-browser.',
  path: '/tools',
});

export default function ToolMeowPage() {
  const activeTools = TOOLS.filter((t) => t.status === 'active');
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: siteConfig.url },
    { name: 'All Tools', url: `${siteConfig.url}/tools` },
  ]);
  const collectionJsonLd = buildCollectionJsonLd({
    name: 'All Browser-Based Tools',
    description: 'Complete directory of free client-side tools on ToolMeow.',
    url: `${siteConfig.url}/tools`,
    items: activeTools.map((t) => ({ name: t.name, url: `${siteConfig.url}/tools/${t.slug}` })),
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Header />
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8">
        <Breadcrumbs items={[{ label: 'All Tools' }]} className="mb-6" />

        <div className="max-w-2xl mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B0B0F] tracking-tight mb-2">
            All Browser-Based Tools
          </h1>
          <p className="text-sm text-[#5B5B66]">
            Every tool runs 100% locally on your computer or phone. No file uploads, no accounts, and zero daily limits.
          </p>
        </div>

        <ToolsPageClient />
      </main>
      <Footer />
    </div>
  );
}

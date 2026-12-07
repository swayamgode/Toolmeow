import React from 'react';
import Link from 'next/link';

export const HomeSeoContent: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-[1000px] mx-auto text-[#5B5B66] text-sm leading-relaxed space-y-6">
      <div className="border-t border-[#E7E7E4] pt-12">
        <h2 className="text-2xl font-bold text-[#0B0B0F] mb-4">
          All-in-One Online Productivity Suite: Built for Speed, Privacy, and Precision
        </h2>
        <p>
          In today&apos;s fast-paced digital workplace, creators, engineers, accountants, students, and remote professionals constantly handle diverse file formats, complex tax computations, and data transformations. Traditional online tool portals frequently introduce friction: mandatory registration forms, paywalls after two uses, invasive file logging, and lengthy upload wait times over mobile networks.
        </p>
        <p className="mt-4">
          ToolMeow takes a fundamentally different engineering approach. By taking advantage of modern browser capabilities—including the WebAssembly runtime, HTML5 OffscreenCanvas, standard Web Workers, and the Web Cryptography API—all heavy processing takes place directly inside your client browser. Whether you are compressing high-resolution photos, merging multi-page agreements, computing GST liability, or formatting JSON schemas, your confidential source data never touches remote servers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 text-xs bg-white p-6 rounded-2xl border border-[#E7E7E4]">
          <div>
            <h3 className="font-bold text-sm text-[#0B0B0F] mb-2">
              High-Performance <Link href="/category/image" className="text-[#4F46E5] hover:underline">Image</Link> &amp; <Link href="/category/pdf" className="text-[#4F46E5] hover:underline">PDF Tools</Link>
            </h3>
            <p>
              Use our <Link href="/tools/image-compressor" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">Image Compressor</Link> to shrink files by up to 80%, scale dimensions with the <Link href="/tools/image-resizer" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">Image Resizer</Link>, build crisp vector <Link href="/tools/qr-code-generator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">QR Codes</Link>, convert <Link href="/tools/jpg-to-pdf" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">JPG to PDF</Link>, or combine documents using our private <Link href="/tools/pdf-merger" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">PDF Merger</Link>.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#0B0B0F] mb-2">
              <Link href="/category/finance" className="text-[#4F46E5] hover:underline">Financial Calculators</Link> &amp; <Link href="/category/text-dev" className="text-[#4F46E5] hover:underline">Developer Utilities</Link>
            </h3>
            <p>
              Compute <Link href="/tools/percentage-calculator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">Percentages</Link>, <Link href="/tools/emi-calculator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">Loan EMIs</Link>, <Link href="/tools/sip-calculator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">SIP Returns</Link>, <Link href="/tools/gst-calculator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">GST Splits</Link>, and <Link href="/tools/bmi-calculator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">BMI</Link>. Developers can inspect tokens in the <Link href="/tools/jwt-decoder" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">JWT Decoder</Link>, validate syntax in our <Link href="/tools/json-formatter" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">JSON Formatter</Link>, or generate <Link href="/tools/uuid-generator" className="text-[#0B0B0F] font-medium hover:text-[#4F46E5] underline decoration-[#E7E7E4]">UUID v4</Link> IDs offline.
            </p>
          </div>
        </div>
        <p>
          Explore <Link href="/category/converters" className="text-[#4F46E5] font-medium hover:underline">Unit &amp; Temperature Converters</Link>, <Link href="/category/date-time" className="text-[#4F46E5] font-medium hover:underline">Date &amp; Time Timers</Link>, or read step-by-step tutorials in our <Link href="/blog" className="text-[#4F46E5] font-medium hover:underline">Guides &amp; Knowledge Base</Link>. Zero logins, zero subscriptions, and zero server uploads.
        </p>
      </div>
    </section>
  );
};


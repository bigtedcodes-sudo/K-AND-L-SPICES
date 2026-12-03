'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Navbar } from '@/components/Navbar';
import { LuxuryHero } from '@/components/LuxuryHero';
import { FarmToKitchenStrip } from '@/components/FarmToKitchenStrip';
import { AnimatedCatalog } from '@/components/AnimatedCatalog';
import { Footer } from '@/components/Footer';
import { ProductSKU } from '@/data/catalog';

const CustomSpiceBox = dynamic(
  () => import('@/components/CustomSpiceBox').then((m) => m.CustomSpiceBox),
  { ssr: true }
);
const BrandHeritage = dynamic(
  () => import('@/components/BrandHeritage').then((m) => m.BrandHeritage),
  { ssr: true }
);
const AboutSection = dynamic(
  () => import('@/components/AboutSection').then((m) => m.AboutSection),
  { ssr: true }
);
const CartDrawer = dynamic(
  () => import('@/components/CartDrawer').then((m) => m.CartDrawer),
  { ssr: false }
);
const WhatsAppSimulator = dynamic(
  () => import('@/components/WhatsAppSimulator').then((m) => m.WhatsAppSimulator),
  { ssr: false }
);
const ProductDetailModal = dynamic(
  () => import('@/components/ProductDetailModal').then((m) => m.ProductDetailModal),
  { ssr: false }
);

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductSKU | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#173A22] via-[#215231] to-[#14321D] text-white flex flex-col font-sans selection:bg-[#6B1713] selection:text-white overflow-x-clip">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Areas */}
      <main className="flex-1">
        {/* Section 1: Kinetic Hero & Tasting Stage */}
        <LuxuryHero />

        {/* Agricultural Provenance Strip: Farm-to-Kitchen Bridge */}
        <FarmToKitchenStrip />

        {/* Section 2: Floating Plate Product Catalog (13 SKUs across 3 tiers) */}
        <AnimatedCatalog onSelectProduct={(prod) => setSelectedProduct(prod)} />

        {/* Section 3: Interactive Custom Gift Box Studio (Trio & Grand Vault) */}
        <CustomSpiceBox />

        {/* Section 4: Heritage Stone-Milling & B2B Commodity Export Desk */}
        <BrandHeritage />

        {/* Section 5: Corporate Story, Core Values, Management Team & Board of Directors */}
        <AboutSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Overlays */}
      <CartDrawer />
      <WhatsAppSimulator />
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

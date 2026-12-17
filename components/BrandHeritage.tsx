'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Send, SunMedium, Sparkles, ShieldCheck, Waves, Layers } from 'lucide-react';
import { useCart } from '@/lib/cartStore';
import { useLanguage } from '@/lib/i18n';
import { buildB2BInquiryUrl, DISPLAY_PHONE_NUMBER } from '@/lib/whatsapp';

export function BrandHeritage() {
  const { openSimulator } = useCart();
  const { t, language } = useLanguage();
  const [selectedCommodity, setSelectedCommodity] = useState('Dried Ginger Slices');

  const handleB2BSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = buildB2BInquiryUrl(selectedCommodity, language);
    openSimulator({
      url: data.url,
      rawText: data.rawText,
      title: `B2B: ${selectedCommodity}`,
    });
  };

  const processSteps = [
    {
      num: '01',
      icon: SunMedium,
      title: t.heritage.processStep1Title,
      desc: t.heritage.processStep1Desc,
    },
    {
      num: '02',
      icon: Waves,
      title: t.heritage.processStep2Title,
      desc: t.heritage.processStep2Desc,
    },
    {
      num: '03',
      icon: Layers,
      title: t.heritage.processStep3Title,
      desc: t.heritage.processStep3Desc,
    },
  ];

  return (
    <section
      id="heritage"
      className="py-20 md:py-28 bg-transparent border-t border-white/12 relative overflow-hidden"
    >
      {/* Ambient background kinetic lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-[#6B1713]/15 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heritage Story Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-20">
          {/* Left Column: Philosophy & Metrics Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <span className="text-xs uppercase tracking-widest text-[#A8D5B5] font-bold font-montserrat block mb-2">
                {t.heritage.kicker}
              </span>
              <h2 className="font-montserrat text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                {t.heritage.title}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mt-4">
                {t.heritage.p1}
              </p>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed mt-3">
                {t.heritage.p2}
              </p>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="block font-montserrat text-2xl sm:text-3xl font-bold text-white">100%</span>
                <span className="text-xs text-[#A8D5B5] font-medium">{t.heritage.metric1Label}</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className="block font-montserrat text-2xl sm:text-3xl font-bold text-white">0%</span>
                <span className="text-xs text-[#A8D5B5] font-medium">{t.heritage.metric2Label}</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <span className="block font-montserrat text-2xl sm:text-3xl font-bold text-white">&lt;24h</span>
                <span className="text-xs text-[#A8D5B5] font-medium">{t.heritage.metric3Label}</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Cascading Stone-Milling Process Imagery Reveal */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Main Stone-Milling Process Card */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                type: 'spring',
                stiffness: 110,
                damping: 22,
              }}
              className="relative w-full aspect-[5/4] sm:aspect-auto sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden border-2 border-[#E7DAC8] shadow-[0_20px_50px_-15px_rgba(53,22,14,0.18)] bg-[#14321D] group"
            >
              <div className="w-full h-full relative">
                <Image
                  src="/assets/aistudio/Chef_Sprinkling_Habanero_into_Stew_d11047c1.png"
                  alt="K&L Chef seasoning stew with Dried Yellow Habanero Pepper"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  quality={82}
                  referrerPolicy="no-referrer"
                  className="object-cover object-[50%_15%] transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Ceramic glaze lighting and depth gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Process Badge 1 (Cascades from top-right) */}
              <motion.div
                initial={{ opacity: 0, x: 45, y: -15, scale: 0.85 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 110,
                  damping: 18,
                  delay: 0.25,
                }}
                className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF4E8]/95 backdrop-blur-md border border-[#E7DAC8] text-[#6B1713] text-[11px] font-bold shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#6B1713]" />
                <span>{t.heritage.badgeColdMilled}</span>
              </motion.div>

              {/* Floating Process Badge 2 (Cascades from bottom-right) */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: 20, scale: 0.85 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: 'spring',
                  stiffness: 110,
                  damping: 18,
                  delay: 0.4,
                }}
                className="absolute top-16 right-4 z-20 hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#35160E]/90 backdrop-blur-md border border-[#E7DAC8]/30 text-[#FAF4E8] text-[11px] font-semibold shadow-md"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.heritage.badgeTerpenes}</span>
              </motion.div>

              {/* Banner Text Overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-6 sm:p-8 text-[#FAF4E8]">
                <span className="text-xs uppercase tracking-widest font-semibold block text-[#FAF4E8]/85 font-montserrat mb-1">
                  {t.heritage.bannerSub}
                </span>
                <h3 className="font-montserrat text-xl sm:text-2xl lg:text-3xl font-bold leading-snug">
                  {t.heritage.bannerTitle}
                </h3>
              </div>
            </motion.div>

            {/* Cascading 3-Step Stone-Milling Process Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {processSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.num}
                    initial={{ opacity: 0, x: 45, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      type: 'spring',
                      stiffness: 100,
                      damping: 20,
                      delay: 0.25 + idx * 0.15,
                    }}
                    className="p-4 rounded-2xl bg-white border border-white/25 hover:border-[#A8D5B5] transition-all group shadow-md"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-8 h-8 rounded-xl bg-[#EBF2EC] border border-[#2C5E3B]/20 flex items-center justify-center text-[#2C5E3B] group-hover:bg-[#2C5E3B] group-hover:text-[#FAF4E8] transition-colors shadow-xs">
                        <StepIcon className="w-4 h-4" />
                      </div>
                      <span className="font-montserrat text-xs font-bold text-[#2C5E3B]/70">
                        {step.num}
                      </span>
                    </div>

                    <h4 className="font-montserrat text-xs sm:text-sm font-bold text-[#35160E] group-hover:text-[#2C5E3B] transition-colors leading-snug mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[11px] text-[#35160E]/70 leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Wholesale & B2B Export Inquiries Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          id="wholesale"
          className="bg-white/10 backdrop-blur-md text-white rounded-3xl p-6 sm:p-12 border border-white/20 shadow-xl"
        >
          <div className="max-w-3xl mx-auto text-center mb-8">
            <span className="text-xs uppercase tracking-widest text-[#A8D5B5] font-bold font-montserrat block mb-2">
              {t.heritage.b2bKicker}
            </span>
            <h3 className="font-montserrat text-2xl sm:text-3xl font-bold text-white">
              {t.heritage.b2bTitle}
            </h3>
            <p className="mt-2 text-sm text-white/85">
              {t.heritage.b2bDesc}
            </p>
          </div>

          {/* Official Full-Range K&L Botanical Collection Visual */}
          <div className="max-w-4xl mx-auto mb-6 rounded-2xl overflow-hidden border border-white/20 shadow-lg bg-[#14321D] relative aspect-[2/1]">
            <Image
              src="/assets/aistudio/K_L_fde72945.png"
              alt="K&L Spices Full Pantry Range — Pepper Soup, Yaji Suya, Nigerian Native Soup & Dried Yellow Habanero"
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              quality={82}
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>

          {/* Authentic Nigerian Farm-Gate Bulk Commodities Showcase */}
          <div className="max-w-4xl mx-auto mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                commodity: 'Sun-Dried Red Chili Pods (Bulk Sack Kg)',
                title: 'Kano Bulk Chili Sacks',
                region: 'Kano & Jigawa Harvest Plains',
                tag: 'Farm-Gate Sacks',
                image: '/assets/aistudio/image_d287834d.png',
                imgClass: 'object-cover object-[18%_55%] scale-[1.16] origin-left group-hover:scale-[1.22]',
              },
              {
                commodity: 'Sun-Dried Red Chili Pods (Bulk Sack Kg)',
                title: 'Whole Sun-Dried Red Chilies',
                region: 'Northern Bird’s Eye & Shombo Lots',
                tag: 'High Capsaicin',
                image: '/assets/aistudio/MR_NELSON_FOR_K_AND_L_SITE_3_156616a6.jpeg',
                imgClass: 'object-cover object-center group-hover:scale-105',
              },
              {
                commodity: 'Dried Hibiscus Petals / Zobo (Bulk Sack Kg)',
                title: 'Dried Hibiscus Petals (Zobo)',
                region: 'Katsina & Kano Botanical Plains',
                tag: 'Export Calyces',
                image: '/assets/aistudio/MR_NELSON_FOR_K_AND_L_SITE_1_a7611adf.jpeg',
                imgClass: 'object-cover object-center group-hover:scale-105',
              },
            ].map((item) => {
              const isSelected = selectedCommodity === item.commodity;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedCommodity(item.commodity)}
                  className={`group text-left rounded-2xl overflow-hidden bg-[#14321D] border transition-all shadow-md ${
                    isSelected
                      ? 'border-[#FAF4E8] ring-2 ring-[#6B1713] shadow-xl'
                      : 'border-white/20 hover:border-[#A8D5B5]'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 290px"
                      quality={80}
                      referrerPolicy="no-referrer"
                      className={`${item.imgClass} transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-[#6B1713] text-[#FAF4E8] text-[10px] font-bold uppercase tracking-wider font-montserrat shadow-xs">
                      {item.tag}
                    </span>
                    <div className="absolute bottom-2.5 left-3 right-3 text-[#FAF4E8]">
                      <span className="block text-[10px] text-[#A8D5B5] font-semibold">
                        {item.region}
                      </span>
                      <span className="block font-montserrat text-xs sm:text-sm font-bold leading-snug">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleB2BSubmit}
            className="max-w-xl mx-auto bg-white text-[#35160E] rounded-2xl p-6 border border-white/30 shadow-lg space-y-4"
          >
            <div>
              <label
                htmlFor="b2b-commodity"
                className="block text-xs font-semibold uppercase tracking-wider text-[#35160E] mb-2 font-montserrat"
              >
                {t.heritage.b2bSelectLabel}
              </label>
              <select
                id="b2b-commodity"
                value={selectedCommodity}
                onChange={(e) => setSelectedCommodity(e.target.value)}
                className="w-full rounded-xl border border-[#E7DAC8] bg-white p-3 text-xs sm:text-sm text-[#35160E] focus:outline-hidden focus:ring-2 focus:ring-[#6B1713]/30"
              >
                <option value="Dried Ginger Slices (Bulk Sack Kg)">Dried Ginger Slices (Bulk Sack Kg)</option>
                <option value="Sun-Dried Red Chili Pods (Bulk Sack Kg)">Sun-Dried Red Chili Pods (Bulk Sack Kg)</option>
                <option value="Dried Hibiscus Petals / Zobo (Bulk Sack Kg)">Dried Hibiscus Petals / Zobo (Bulk Sack Kg)</option>
                <option value="White Pepper Seeds (Bulk Sack Kg)">White Pepper Seeds (Bulk Sack Kg)</option>
                <option value="Black Pepper Seeds (Bulk Sack Kg)">Black Pepper Seeds (Bulk Sack Kg)</option>
                <option value="Whole Turmeric Roots (Bulk Sack Kg)">Whole Turmeric Roots (Bulk Sack Kg)</option>
                <option value="Jollof Rice Spice Mix (Commercial Foodservice Buckets)">Jollof Rice Spice Mix (Foodservice Buckets)</option>
                <option value="Yaji Suya Pepper (Bulk Restaurant Packs)">Yaji Suya Pepper (Bulk Restaurant Packs)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#6B1713] text-[#FAF4E8] font-bold text-xs sm:text-sm shadow-md hover:bg-[#55120F] transition-all"
            >
              <Send className="w-4 h-4" />
              <span>{t.heritage.b2bButton}</span>
            </button>

            <p className="text-center text-[11px] text-[#35160E]/60">
              {t.heritage.b2bFooter} ({DISPLAY_PHONE_NUMBER})
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

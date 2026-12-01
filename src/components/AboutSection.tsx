import { BookOpen } from 'lucide-react';
import { useState } from 'react';
import { ABOUT_TABS } from '../data/portfolioData';

export default function AboutSection() {
  const [activeTabId, setActiveTabId] = useState(ABOUT_TABS[0].id);
  const [imgError, setImgError] = useState(false);

  const currentTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];

  return (
    <section id="tentang" className="py-16 sm:py-20 bg-[#FFF9FA] border-b border-[#F3D9E4]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#B23666] mb-2">01. Tentang Saya</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F151A]">
            Mengenal Latar Belakang &amp; Cara Berpikir Komunikasi
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl overflow-hidden bg-[#FCECF2] border border-[#F2D2DF] aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/about_pr_workspace_1796131890839.jpg"
                  alt="Meja kerja minimalis bernuansa putih dan pink muda untuk riset audiens dan perencanaan konten"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FFF4F8] to-[#FCE7F0]">
                  <BookOpen className="w-8 h-8 text-[#C94678] mb-3" />
                  <p className="font-display text-base font-semibold text-[#1F151A]">
                    Ruang Riset &amp; Editorial
                  </p>
                  <p className="text-sm text-[#614B54] mt-1">D4 Humas &amp; Komunikasi Digital</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between bg-white rounded-2xl border border-[#F2D2DF] p-6 sm:p-8">
            <div>
              <div
                role="tablist"
                aria-label="Informasi Tentang Virgie Issabel"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFF2F6] border border-[#F4D8E4] rounded-xl mb-6"
              >
                {ABOUT_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        isActive
                          ? 'bg-white text-[#9D2C58] shadow-xs border border-[#F2D2DF]'
                          : 'text-[#614B54] hover:text-[#1F151A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1F151A] leading-snug">
                {currentTab.heading}
              </h3>

              <div className="mt-4 space-y-4 text-sm sm:text-base text-[#523E47] leading-relaxed">
                {currentTab.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F4DCE6] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#745763]">
              <span>Universitas Negeri Jakarta</span>
              <span aria-hidden="true">·</span>
              <span>Sarjana Terapan (D4)</span>
              <span aria-hidden="true">·</span>
              <span>Humas &amp; Komunikasi Digital</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

const HERO_HIGHLIGHTS = [
  {
    label: 'Program Studi',
    value: 'D4 Humas & Komunikasi Digital',
  },
  {
    label: 'Institusi',
    value: 'Universitas Negeri Jakarta',
  },
  {
    label: 'Fokus Strategi',
    value: 'Audiens · Jadwal · Evaluasi',
  },
  {
    label: 'Pendekatan',
    value: 'Riset Data & Narasi Publik',
  },
];

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="beranda" className="bg-white border-b border-[#F3D9E4]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-[#8C4563] mb-4">
              <span>D4 Hubungan Masyarakat &amp; Komunikasi Digital</span>
              <span aria-hidden="true">·</span>
              <span>Universitas Negeri Jakarta</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#1F151A] leading-[1.12]">
              Virgie Issabel
            </h1>

            <p className="mt-3 font-serif text-xl sm:text-2xl italic text-[#B23666] leading-snug max-w-2xl">
              Merancang komunikasi digital yang hangat, terarah, dan terukur dari data audiens.
            </p>

            <p className="mt-5 text-base sm:text-[17px] text-[#523E47] leading-relaxed max-w-[60ch]">
              Halo, saya Virgie. Sebagai mahasiswa kehumasan digital di UNJ, saya memadukan kepekaan
              bercerita dengan analisis perilaku audiens, perencanaan jadwal konten yang terstruktur,
              serta evaluasi performa berbasis metrik interaksi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C94678] hover:bg-[#B23666] rounded-xl transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                <span>Lihat Karya &amp; Alur Kerja</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#tentang"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#6F2B47] bg-[#FCECF2] hover:bg-[#F9DCE8] rounded-xl transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                Tentang Saya
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#FCECF2] border border-[#F2D2DF] aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_virgie_portrait_1796131891379.jpg"
                  alt="Potret Virgie Issabel, mahasiswa D4 Hubungan Masyarakat dan Komunikasi Digital Universitas Negeri Jakarta"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#FFF4F8] via-[#FCE7F0] to-[#F7D4E3]">
                  <Sparkles className="w-8 h-8 text-[#C94678] mb-3" />
                  <p className="font-display text-lg font-semibold text-[#1F151A]">Virgie Issabel</p>
                  <p className="text-sm text-[#614B54] mt-1">
                    Humas &amp; Komunikasi Digital · UNJ
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 pt-8 border-t border-[#F3D9E4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="text-xs font-medium text-[#8C4563]">{item.label}</span>
              <span className="text-sm sm:text-[15px] font-semibold text-[#1F151A]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

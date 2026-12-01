import { BarChart3, CalendarClock, ChevronRight, Users } from 'lucide-react';
import { useState } from 'react';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICONS: Record<string, typeof Users> = {
  'analisis-audiens': Users,
  'perencanaan-penjadwalan': CalendarClock,
  'monitoring-evaluasi': BarChart3,
};

export default function SkillsSection() {
  const [selectedSkillId, setSelectedSkillId] = useState(SKILLS_DATA[0].id);

  const selectedSkill = SKILLS_DATA.find((s) => s.id === selectedSkillId) ?? SKILLS_DATA[0];

  return (
    <section id="keahlian" className="py-16 sm:py-20 bg-white border-b border-[#F3D9E4]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B23666] mb-2">02. Keahlian Utama</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F151A]">
              Tiga Pilar Kompetensi Komunikasi Digital
            </h2>
          </div>
          <p className="text-sm text-[#614B54] max-w-sm">
            Pilih salah satu pilar di bawah ini untuk melihat metode kerja, keluaran, dan indikator
            yang saya gunakan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {SKILLS_DATA.map((skill) => {
            const Icon = SKILL_ICONS[skill.id] ?? Users;
            const isSelected = skill.id === selectedSkillId;

            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => setSelectedSkillId(skill.id)}
                aria-pressed={isSelected}
                className={`text-left p-6 rounded-2xl border transition-all duration-150 flex flex-col justify-between min-h-[180px] ${
                  isSelected
                    ? 'bg-[#FFF3F7] border-[#D45B8A]'
                    : 'bg-[#FFFBFD] border-[#F2D9E3] hover:border-[#DF9AB5] hover:bg-[#FFF7FA]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs font-medium text-[#B23666] tabular-nums">
                      {skill.number}
                    </span>
                    <Icon
                      className={`w-5 h-5 ${isSelected ? 'text-[#B23666]' : 'text-[#8C6E7A]'}`}
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1F151A] leading-snug">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5C4752] leading-relaxed">{skill.subtitle}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#F4DCE6] flex items-center justify-between text-xs font-semibold text-[#B23666]">
                  <span>{isSelected ? 'Sedang Ditampilkan' : 'Lihat Rincian Kerja'}</span>
                  <ChevronRight
                    className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-0.5' : ''}`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="mt-6 rounded-2xl bg-[#FFF9FA] border border-[#F2D2DF] p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium text-[#B23666] tabular-nums mb-1.5">
                Pilar {selectedSkill.number}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F151A]">
                {selectedSkill.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#523E47] leading-relaxed">
                {selectedSkill.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-[#F2D9E3] grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedSkill.metrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="block text-xs text-[#7D5D6A]">{metric.label}</span>
                    <span className="block mt-0.5 text-sm font-semibold text-[#1F151A]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:pl-6 lg:border-l lg:border-[#F2D9E3]">
              <div>
                <h4 className="text-sm font-semibold text-[#1F151A] mb-3">
                  Langkah &amp; Metode Praktik
                </h4>
                <ul className="space-y-3">
                  {selectedSkill.methods.map((method, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#523E47] leading-relaxed"
                    >
                      <span className="font-mono text-xs font-medium text-[#C94678] mt-1 tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{method}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#1F151A] mb-3">
                  Dokumen &amp; Keluaran Kerja
                </h4>
                <div className="divide-y divide-[#F4DCE6] border-y border-[#F4DCE6]">
                  {selectedSkill.deliverables.map((item, idx) => (
                    <div key={idx} className="py-3 text-sm font-medium text-[#3B2A32]">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

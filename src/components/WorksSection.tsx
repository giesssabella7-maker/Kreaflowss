import {
  ArrowDown,
  ArrowRight,
  BarChart2,
  CalendarDays,
  CheckCircle2,
  Clock,
  GitBranch,
  Layers,
} from 'lucide-react';
import { useState } from 'react';
import {
  CONTENT_BENCHMARKS,
  EVALUATION_STAGES,
  FLOWCHART_NODES,
  PLATFORM_TIMING_PRESETS,
  SCHEDULING_PHASES,
  WEEKLY_SLOTS,
} from '../data/portfolioData';

type MetricFocus = 'engagementRate' | 'saveRate' | 'shareRatio';

export default function WorksSection() {
  const [selectedPlatform, setSelectedPlatform] = useState<'instagram' | 'tiktok' | 'linkedin'>(
    'instagram',
  );
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const [activeSchedulingIdx, setActiveSchedulingIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState(WEEKLY_SLOTS[0].day);
  const [activeEvalIdx, setActiveEvalIdx] = useState(0);
  const [metricFocus, setMetricFocus] = useState<MetricFocus>('engagementRate');

  const platformPreset =
    PLATFORM_TIMING_PRESETS.find((p) => p.id === selectedPlatform) ?? PLATFORM_TIMING_PRESETS[0];
  const activeNode = FLOWCHART_NODES[activeNodeIndex] ?? FLOWCHART_NODES[0];
  const activePhase = SCHEDULING_PHASES[activeSchedulingIdx] ?? SCHEDULING_PHASES[0];
  const activeWeeklySlot = WEEKLY_SLOTS.find((s) => s.day === selectedDay) ?? WEEKLY_SLOTS[0];
  const activeEvalStage = EVALUATION_STAGES[activeEvalIdx] ?? EVALUATION_STAGES[0];

  const getMetricValue = (item: (typeof CONTENT_BENCHMARKS)[number]) => {
    if (metricFocus === 'saveRate') return item.saveRate;
    if (metricFocus === 'shareRatio') return item.shareRatio;
    return item.engagementRate;
  };

  const getMetricMax = () => {
    if (metricFocus === 'saveRate') return 5;
    if (metricFocus === 'shareRatio') return 4.5;
    return 8.5;
  };

  return (
    <section id="karya" className="py-16 sm:py-20 bg-[#FFF9FA] border-b border-[#F3D9E4]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B23666] mb-2">
              03. Karya &amp; Alur Kerja Strategis
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F151A]">
              Visualisasi Proses Penentuan Waktu, Penjadwalan, dan Evaluasi Konten
            </h2>
          </div>

          <nav
            aria-label="Lompat ke modul karya"
            className="flex flex-wrap items-center gap-2 text-xs font-medium"
          >
            <a
              href="#karya-flowchart"
              className="px-3.5 py-2 rounded-lg bg-white border border-[#F2D2DF] text-[#5C4752] hover:text-[#9D2C58] hover:border-[#D45B8A] transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center"
            >
              A. Flowchart Waktu Unggah
            </a>
            <a
              href="#karya-penjadwalan"
              className="px-3.5 py-2 rounded-lg bg-white border border-[#F2D2DF] text-[#5C4752] hover:text-[#9D2C58] hover:border-[#D45B8A] transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center"
            >
              B. Analisis Penjadwalan
            </a>
            <a
              href="#karya-evaluasi"
              className="px-3.5 py-2 rounded-lg bg-white border border-[#F2D2DF] text-[#5C4752] hover:text-[#9D2C58] hover:border-[#D45B8A] transition-colors whitespace-nowrap shrink-0 min-h-[40px] inline-flex items-center"
            >
              C. Monitoring &amp; Evaluasi
            </a>
          </nav>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {/* MODUL A: FLOWCHART PROSES PENENTUAN WAKTU UNGGAH */}
          <article
            id="karya-flowchart"
            className="bg-white rounded-2xl border border-[#F2D2DF] p-5 sm:p-8 scroll-mt-20"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#F4DCE6]">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#B23666] mb-1.5">
                  <GitBranch className="w-4 h-4" />
                  <span>Karya A</span>
                  <span aria-hidden="true">·</span>
                  <span>Interaktif</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F151A]">
                  Flowchart Proses Penentuan Waktu Unggah
                </h3>
                <p className="mt-1 text-sm text-[#5C4752]">
                  Klik setiap simpul alur atau ganti platform untuk melihat logika penentuan jam
                  tayang paling efektif.
                </p>
              </div>

              <div
                role="group"
                aria-label="Pilih simulasi platform"
                className="inline-flex items-center gap-1 p-1 bg-[#FFF2F6] border border-[#F4D8E4] rounded-xl self-start lg:self-auto"
              >
                {PLATFORM_TIMING_PRESETS.map((preset) => {
                  const isActive = preset.id === selectedPlatform;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPlatform(preset.id)}
                      aria-pressed={isActive}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                        isActive
                          ? 'bg-white text-[#9D2C58] shadow-xs border border-[#F2D2DF]'
                          : 'text-[#614B54] hover:text-[#1F151A]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Platform context bar */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#FFF9FA] border border-[#F4DCE6]">
              <div>
                <span className="block text-xs text-[#7D5D6A]">Rekomendasi Jam Utama</span>
                <span className="block mt-0.5 font-mono text-xs sm:text-sm font-semibold text-[#9D2C58] tabular-nums">
                  {platformPreset.peakWindow}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#7D5D6A]">Slot Alternatif</span>
                <span className="block mt-0.5 font-mono text-xs sm:text-sm font-medium text-[#1F151A] tabular-nums">
                  {platformPreset.secondaryWindow}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#7D5D6A]">Target 60 Menit Pertama</span>
                <span className="block mt-0.5 text-xs sm:text-sm font-medium text-[#1F151A]">
                  {platformPreset.firstHourGoal}
                </span>
              </div>
            </div>

            {/* Visual Flowchart Diagram: Responsive horizontal chain on lg, vertical chain on mobile */}
            <div className="mt-7">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 lg:gap-2 items-stretch">
                {FLOWCHART_NODES.map((node, index) => {
                  const isActive = index === activeNodeIndex;
                  const isDecision = node.type === 'decision';

                  return (
                    <div key={node.id} className="flex flex-col lg:flex-row items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveNodeIndex(index)}
                        aria-pressed={isActive}
                        className={`w-full h-full text-left p-4 rounded-xl border transition-all duration-150 flex flex-col justify-between min-h-[128px] ${
                          isActive
                            ? 'bg-[#FCECF2] border-[#C94678] ring-1 ring-[#C94678]'
                            : isDecision
                              ? 'bg-[#FFF7FA] border-dashed border-[#DF9AB5] hover:border-[#C94678]'
                              : 'bg-white border-[#F2D2DF] hover:border-[#DF9AB5] hover:bg-[#FFFBFD]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-[11px] font-medium text-[#B23666] tabular-nums">
                              {node.step}
                            </span>
                            <span className="text-[11px] font-medium text-[#7D5D6A]">
                              {node.type === 'start' && 'Mulai'}
                              {node.type === 'process' && 'Proses'}
                              {node.type === 'decision' && 'Cabang Keputusan'}
                              {node.type === 'outcome' && 'Final'}
                            </span>
                          </div>
                          <h4 className="font-display text-sm font-bold text-[#1F151A] leading-snug">
                            {node.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs text-[#5C4752] leading-relaxed">
                          {node.shortDesc}
                        </p>
                      </button>

                      {index < FLOWCHART_NODES.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="flex items-center justify-center text-[#C94678] shrink-0 py-0.5 lg:py-0"
                        >
                          <ArrowDown className="w-4 h-4 lg:hidden" />
                          <ArrowRight className="w-4 h-4 hidden lg:block" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Decision Branch Callout when node 3 or general overview */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FFF9FA] border border-[#F4DCE6] flex items-center justify-between gap-3">
                  <div>
                    <span className="font-semibold text-[#9D2C58]">Cabang A (Feed Padat):</span>{' '}
                    <span className="text-[#523E47]">
                      Geser unggahan 20 menit lebih awal sebelum jam puncak.
                    </span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FFF9FA] border border-[#F4DCE6] flex items-center justify-between gap-3">
                  <div>
                    <span className="font-semibold text-[#1F151A]">Cabang B (Feed Longgar):</span>{' '}
                    <span className="text-[#523E47]">
                      Tayang tepat di tengah jendela prime time hasil audit.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Node Inspector */}
            <div
              aria-live="polite"
              className="mt-6 rounded-xl bg-[#FFF3F7] border border-[#F0C8D8] p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F0D0DD]">
                <div>
                  <span className="font-mono text-xs font-medium text-[#B23666] tabular-nums">
                    Rincian {activeNode.step} · {platformPreset.label}
                  </span>
                  <h4 className="font-display text-lg font-bold text-[#1F151A] mt-0.5">
                    {activeNode.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={activeNodeIndex === 0}
                    onClick={() => setActiveNodeIndex((prev) => Math.max(0, prev - 1))}
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-white border border-[#EBC4D4] text-[#5C4752] hover:text-[#1F151A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={activeNodeIndex === FLOWCHART_NODES.length - 1}
                    onClick={() =>
                      setActiveNodeIndex((prev) => Math.min(FLOWCHART_NODES.length - 1, prev + 1))
                    }
                    className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#C94678] text-white hover:bg-[#B23666] disabled:opacity-40 disabled:cursor-not-allowed transition-colors min-h-[40px] whitespace-nowrap"
                  >
                    Tahap Berikutnya
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <span className="block text-xs font-semibold text-[#8C4563] mb-1.5">
                    Pertanyaan Kunci
                  </span>
                  <p className="text-sm text-[#1F151A] leading-relaxed">{activeNode.keyQuestion}</p>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8C4563] mb-1.5">
                    Data yang Diperiksa
                  </span>
                  <ul className="space-y-1.5 text-sm text-[#523E47]">
                    {activeNode.dataChecked.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C94678] font-bold">·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#8C4563] mb-1.5">
                    Hasil Keputusan &amp; Konteks {platformPreset.label}
                  </span>
                  <p className="text-sm text-[#1F151A] leading-relaxed">
                    {activeNode.decisionOutput}
                  </p>
                  <p className="mt-2 text-xs text-[#614B54] leading-relaxed">
                    Catatan audiens: {platformPreset.audienceBehavior}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* MODUL B: PROSES ANALISIS PENJADWALAN KONTEN */}
          <article
            id="karya-penjadwalan"
            className="bg-white rounded-2xl border border-[#F2D2DF] p-5 sm:p-8 scroll-mt-20"
          >
            <div className="pb-6 border-b border-[#F4DCE6]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#B23666] mb-1.5">
                <CalendarDays className="w-4 h-4" />
                <span>Karya B</span>
                <span aria-hidden="true">·</span>
                <span>Strategi Editorial</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F151A]">
                Proses Analisis Penjadwalan Konten
              </h3>
              <p className="mt-1 text-sm text-[#5C4752] max-w-2xl">
                Bagaimana hasil analisis audiens diterjemahkan menjadi ritme mingguan yang seimbang,
                konsisten, dan tetap memberi ruang bagi momentum aktual.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: 4 interactive phases */}
              <div className="lg:col-span-6 space-y-3">
                <h4 className="text-sm font-semibold text-[#1F151A] mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#C94678]" />
                  <span>Empat Fase Analisis Penjadwalan</span>
                </h4>

                {SCHEDULING_PHASES.map((phase, idx) => {
                  const isActive = idx === activeSchedulingIdx;
                  return (
                    <button
                      key={phase.id}
                      type="button"
                      onClick={() => setActiveSchedulingIdx(idx)}
                      aria-expanded={isActive}
                      className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-colors ${
                        isActive
                          ? 'bg-[#FFF3F7] border-[#C94678]'
                          : 'bg-[#FFFBFD] border-[#F2D9E3] hover:border-[#DF9AB5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold text-[#B23666] tabular-nums">
                            {phase.step}
                          </span>
                          <span className="font-display text-sm sm:text-base font-bold text-[#1F151A]">
                            {phase.title}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-[#8C4563] shrink-0">
                          {isActive ? 'Terbuka' : 'Lihat'}
                        </span>
                      </div>

                      {isActive && (
                        <div className="mt-3 pt-3 border-t border-[#F2D2DF] space-y-2">
                          <p className="text-sm text-[#523E47] leading-relaxed">
                            {phase.description}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#7D5D6A] pt-1">
                            <span>Fokus: {phase.focusPoint}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#9D2C58]">
                              Keluaran: {phase.output}
                            </span>
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Right: Interactive Weekly Calendar Slot Explorer */}
              <div className="lg:col-span-6 bg-[#FFF9FA] rounded-xl border border-[#F2D2DF] p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-[#1F151A]">
                      Simulasi Matriks Jadwal Mingguan
                    </h4>
                    <p className="text-xs text-[#614B54] mt-0.5">
                      Pilih hari tayang untuk membaca alasan pemilihan pilar dan waktu unggah.
                    </p>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Pilih hari pada jadwal mingguan"
                  className="grid grid-cols-4 gap-1.5 p-1 bg-white border border-[#F2D2DF] rounded-xl"
                >
                  {WEEKLY_SLOTS.map((slot) => {
                    const isSelected = slot.day === selectedDay;
                    return (
                      <button
                        key={slot.day}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedDay(slot.day)}
                        className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[40px] whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#C94678] text-white'
                            : 'text-[#5C4752] hover:bg-[#FFF2F6] hover:text-[#1F151A]'
                        }`}
                      >
                        {slot.day}
                      </button>
                    );
                  })}
                </div>

                <div aria-live="polite" className="mt-5 bg-white rounded-xl border border-[#F2D2DF] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F4DCE6]">
                    <div>
                      <span className="text-xs font-medium text-[#8C4563]">
                        Slot Hari {activeWeeklySlot.day}
                      </span>
                      <h5 className="font-display text-lg font-bold text-[#1F151A]">
                        {activeWeeklySlot.pillar}
                      </h5>
                    </div>
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#9D2C58] bg-[#FFF2F6] px-3 py-1.5 rounded-lg tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{activeWeeklySlot.timeSlot}</span>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs font-medium text-[#7D5D6A]">Format Konten</dt>
                      <dd className="font-semibold text-[#1F151A]">{activeWeeklySlot.format}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="text-xs font-medium text-[#7D5D6A]">Tujuan Utama</dt>
                      <dd className="font-medium text-[#3B2A32] sm:text-right">
                        {activeWeeklySlot.objective}
                      </dd>
                    </div>
                    <div className="pt-3 border-t border-[#F4DCE6]">
                      <dt className="text-xs font-semibold text-[#8C4563] mb-1">
                        Alasan Analisis Penjadwalan ({activePhase.step})
                      </dt>
                      <dd className="text-sm text-[#523E47] leading-relaxed">
                        {activeWeeklySlot.rationale}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </article>

          {/* MODUL C: TAHAPAN MONITORING ENGAGEMENT & EVALUASI KONTEN */}
          <article
            id="karya-evaluasi"
            className="bg-white rounded-2xl border border-[#F2D2DF] p-5 sm:p-8 scroll-mt-20"
          >
            <div className="pb-6 border-b border-[#F4DCE6]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#B23666] mb-1.5">
                <BarChart2 className="w-4 h-4" />
                <span>Karya C</span>
                <span aria-hidden="true">·</span>
                <span>Pengukuran Dampak</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1F151A]">
                Tahapan Monitoring Engagement &amp; Evaluasi Konten
              </h3>
              <p className="mt-1 text-sm text-[#5C4752] max-w-2xl">
                Alur kerja sistematis untuk membaca respons audiens setelah konten tayang, menilai
                kualitas keterlibatan, dan merumuskan perbaikan terukur.
              </p>
            </div>

            {/* 4 Interactive Stage Selector */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {EVALUATION_STAGES.map((stage, idx) => {
                const isSelected = idx === activeEvalIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setActiveEvalIdx(idx)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-xl border transition-colors flex flex-col justify-between min-h-[116px] ${
                      isSelected
                        ? 'bg-[#FCECF2] border-[#C94678]'
                        : 'bg-[#FFFBFD] border-[#F2D9E3] hover:border-[#DF9AB5]'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#B23666] tabular-nums">
                        {stage.step}
                      </span>
                      <h4 className="font-display text-sm font-bold text-[#1F151A] mt-1 leading-snug">
                        {stage.title}
                      </h4>
                    </div>
                    <span className="mt-3 text-xs text-[#614B54]">{stage.timeframe}</span>
                  </button>
                );
              })}
            </div>

            {/* Detail stage + Interactive Benchmark Matrix */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                aria-live="polite"
                className="lg:col-span-5 bg-[#FFF9FA] rounded-xl border border-[#F2D2DF] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8C4563] mb-2">
                    <span className="font-mono font-semibold tabular-nums">
                      {activeEvalStage.step}
                    </span>
                    <span>{activeEvalStage.timeframe}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#1F151A]">
                    {activeEvalStage.title}
                  </h4>
                  <p className="mt-2.5 text-sm text-[#523E47] leading-relaxed">
                    {activeEvalStage.description}
                  </p>

                  <div className="mt-5">
                    <span className="block text-xs font-semibold text-[#8C4563] mb-2.5">
                      Poin Pemeriksaan Utama
                    </span>
                    <ul className="space-y-2">
                      {activeEvalStage.checklist.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#3B2A32] leading-snug"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#C94678] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F2D2DF]">
                  <span className="block text-xs font-semibold text-[#9D2C58] mb-1">
                    Tindak Lanjut Evaluasi
                  </span>
                  <p className="text-sm text-[#1F151A]">{activeEvalStage.actionTaken}</p>
                </div>
              </div>

              {/* Interactive Benchmark Table / Matrix */}
              <div className="lg:col-span-7 bg-white rounded-xl border border-[#F2D2DF] p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#F4DCE6]">
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#1F151A]">
                        Contoh Matriks Evaluasi Pilar Konten
                      </h4>
                      <p className="text-xs text-[#614B54] mt-0.5">
                        Simulasi perbandingan performa untuk menentukan prioritas iterasi bulanan.
                      </p>
                    </div>

                    <div
                      role="group"
                      aria-label="Pilih fokus metrik evaluasi"
                      className="inline-flex items-center gap-1 p-1 bg-[#FFF2F6] border border-[#F4D8E4] rounded-lg self-start sm:self-auto"
                    >
                      <button
                        type="button"
                        onClick={() => setMetricFocus('engagementRate')}
                        aria-pressed={metricFocus === 'engagementRate'}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                          metricFocus === 'engagementRate'
                            ? 'bg-white text-[#9D2C58] shadow-xs'
                            : 'text-[#614B54] hover:text-[#1F151A]'
                        }`}
                      >
                        Engagement
                      </button>
                      <button
                        type="button"
                        onClick={() => setMetricFocus('saveRate')}
                        aria-pressed={metricFocus === 'saveRate'}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                          metricFocus === 'saveRate'
                            ? 'bg-white text-[#9D2C58] shadow-xs'
                            : 'text-[#614B54] hover:text-[#1F151A]'
                        }`}
                      >
                        Save Rate
                      </button>
                      <button
                        type="button"
                        onClick={() => setMetricFocus('shareRatio')}
                        aria-pressed={metricFocus === 'shareRatio'}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap min-h-[34px] ${
                          metricFocus === 'shareRatio'
                            ? 'bg-white text-[#9D2C58] shadow-xs'
                            : 'text-[#614B54] hover:text-[#1F151A]'
                        }`}
                      >
                        Share Ratio
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 divide-y divide-[#F4DCE6]">
                    {CONTENT_BENCHMARKS.map((row) => {
                      const val = getMetricValue(row);
                      const pct = Math.min(100, Math.round((val / getMetricMax()) * 100));

                      return (
                        <div key={row.pillar} className="py-3.5 first:pt-1 last:pb-1">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                            <div>
                              <span className="text-sm font-semibold text-[#1F151A]">
                                {row.pillar}
                              </span>
                              <span className="ml-2 text-xs text-[#7D5D6A]">
                                · {row.format} · Jangkauan {row.reach}
                              </span>
                            </div>
                            <span className="font-mono text-sm font-bold text-[#9D2C58] tabular-nums">
                              {val.toFixed(1)}%
                            </span>
                          </div>

                          <div className="w-full h-2 rounded-full bg-[#FCECF2] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#D45B8A] transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>

                          <p className="mt-1.5 text-xs text-[#5C4752]">
                            Kesimpulan: <span className="font-medium text-[#1F151A]">{row.verdict}</span>
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

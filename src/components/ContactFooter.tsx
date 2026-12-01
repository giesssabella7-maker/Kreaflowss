import { ArrowUp, Check, Copy, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';

const EMAIL_ADDRESS = 'virgie.issabel@unj.ac.id';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Kolaborasi Konten & Kampanye');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mohon lengkapi nama, alamat email, dan pesan Anda terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <footer id="kontak" className="bg-white">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#B23666] mb-2">
              04. Kontak &amp; Kolaborasi
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1F151A]">
              Mari Berdiskusi Tentang Strategi Konten &amp; Kehumasan Digital
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#523E47] leading-relaxed">
              Terbuka untuk kesempatan magang kehumasan digital, kolaborasi proyek komunikasi
              kampus atau merek, serta diskusi seputar riset audiens dan evaluasi performa konten.
            </p>

            <div className="mt-7 space-y-4 pt-6 border-t border-[#F4DCE6]">
              <div>
                <span className="block text-xs text-[#7D5D6A] mb-1.5">Surel Resmi</span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F151A] hover:text-[#B23666] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#C94678]" />
                    <span>{EMAIL_ADDRESS}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#FFF2F6] text-[#9D2C58] hover:bg-[#FCE1EC] transition-colors min-h-[34px]"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs text-[#7D5D6A] mb-1">Afiliasi Akademik</span>
                <p className="text-sm font-medium text-[#3B2A32]">
                  Program Studi D4 Hubungan Masyarakat &amp; Komunikasi Digital · Universitas Negeri
                  Jakarta
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2D2DF] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#FCECF2] text-[#B23666] flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1F151A]">
                    Pesan Anda Siap Dikirim
                  </h3>
                  <p className="mt-2 text-sm text-[#5C4752] max-w-md mx-auto leading-relaxed">
                    Terima kasih telah menghubungi Virgie Issabel. Anda juga dapat langsung mengirim
                    email ke {EMAIL_ADDRESS} untuk tindak lanjut lebih cepat.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#C94678] text-white hover:bg-[#B23666] transition-colors min-h-[40px]"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#3B2A32] mb-1.5"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Nadia Pratama"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#EBC4D4] text-[#1F151A] placeholder:text-[#9D838E] focus:border-[#C94678] focus:outline-none min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#3B2A32] mb-1.5"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@instansi.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#EBC4D4] text-[#1F151A] placeholder:text-[#9D838E] focus:border-[#C94678] focus:outline-none min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold text-[#3B2A32] mb-1.5"
                    >
                      Topik Diskusi
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#EBC4D4] text-[#1F151A] focus:border-[#C94678] focus:outline-none min-h-[44px]"
                    >
                      <option value="Kolaborasi Konten & Kampanye">
                        Kolaborasi Konten &amp; Kampanye
                      </option>
                      <option value="Kesempatan Magang Humas Digital">
                        Kesempatan Magang Humas Digital
                      </option>
                      <option value="Diskusi Riset Audiens & Evaluasi">
                        Diskusi Riset Audiens &amp; Evaluasi
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#3B2A32] mb-1.5"
                    >
                      Pesan Singkat
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan kebutuhan kolaborasi atau pertanyaan Anda..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-[#EBC4D4] text-[#1F151A] placeholder:text-[#9D838E] focus:border-[#C94678] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-[#A6244F]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C94678] hover:bg-[#B23666] rounded-xl transition-colors min-h-[44px] whitespace-nowrap"
                    >
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#F4DCE6] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#745763]">
          <p>
            © 2026 Virgie Issabel · Mahasiswa D4 Humas dan Komunikasi Digital Universitas Negeri
            Jakarta
          </p>
          <a
            href="#beranda"
            className="inline-flex items-center gap-1.5 font-medium text-[#9D2C58] hover:text-[#1F151A] transition-colors py-1"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

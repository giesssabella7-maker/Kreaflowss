import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#keahlian', label: 'Keahlian' },
  { href: '#karya', label: 'Karya' },
  { href: '#kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#F3D9E4]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="font-display text-lg font-bold tracking-tight text-[#1F151A] whitespace-nowrap shrink-0"
        >
          Virgie Issabel
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4752]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 border-b border-transparent hover:border-[#D45B8A] hover:text-[#1F151A] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#C94678] hover:bg-[#B23666] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1F151A] hover:bg-[#FCECF2] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-white border-b border-[#F3D9E4] px-4 pt-2 pb-4"
        >
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-sm font-medium text-[#3B2A32] hover:text-[#B23666] hover:bg-[#FFF3F7] rounded-lg transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="mt-2 px-4 py-3 text-sm font-semibold text-center text-white bg-[#C94678] hover:bg-[#B23666] rounded-lg transition-colors min-h-[44px] flex items-center justify-center"
            >
              Hubungi Saya
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

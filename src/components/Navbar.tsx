import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
  progressRef: React.RefObject<HTMLDivElement>;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenPalette, progressRef }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl">
      <div className="royal-glass-strong rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between relative overflow-hidden">
        {/* Top subtle scroll progress hairline (updated via ref without React re-renders) */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-copper via-bronze to-mahogany"
          style={{ width: '0%' }}
        />

        <a href="#overview" className="flex items-center gap-2.5 group" onClick={() => setMobileOpen(false)}>
          <span className="w-8 h-8 rounded-lg bg-mahogany text-ivory flex items-center justify-center font-signature text-sm font-bold shadow-sm group-hover:bg-copper transition-colors">
            NK
          </span>
          <div>
            <span className="font-display text-base sm:text-lg font-semibold tracking-wide text-mahogany">
              Nawaz Kotwalkar
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-xs font-medium tracking-widest uppercase text-walnut">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-copper transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-copper hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenPalette}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl bg-mahogany/5 hover:bg-mahogany/10 border border-copper/25 text-xs font-mono text-mahogany transition-colors"
            title="Quick Command Palette (Ctrl+K)"
            aria-label="Open quick jump palette"
          >
            <Command className="w-3.5 h-3.5 text-copper" />
            <span className="hidden sm:inline">Quick Jump</span>
            <kbd className="hidden sm:inline px-1.5 py-0.5 text-[10px] rounded bg-ivory/80 border border-copper/20 text-walnut">
              Ctrl+K
            </kbd>
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl bg-mahogany/5 hover:bg-mahogany/10 border border-copper/25 text-mahogany transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav className="md:hidden mt-2 royal-glass-strong rounded-2xl p-3 flex flex-col gap-1 shadow-xl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3.5 py-2.5 rounded-xl text-xs font-medium tracking-widest uppercase text-mahogany hover:bg-copper/10 hover:text-copper transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

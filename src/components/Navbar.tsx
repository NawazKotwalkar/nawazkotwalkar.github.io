import { Command } from 'lucide-react';

interface NavbarProps {
  onOpenPalette: () => void;
  scrollPct: number;
}

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenPalette, scrollPct }: NavbarProps) {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-6xl">
      <div className="royal-glass-strong rounded-2xl px-5 py-3 flex items-center justify-between relative overflow-hidden">
        {/* Top subtle scroll progress hairline */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-copper via-bronze to-mahogany transition-all duration-150"
          style={{ width: `${Math.min(100, Math.max(0, scrollPct * 100))}%` }}
        />

        <a href="#overview" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-lg bg-mahogany text-ivory flex items-center justify-center font-signature text-sm font-bold shadow-sm group-hover:bg-copper transition-colors">
            NK
          </span>
          <div className="hidden sm:block">
            <span className="font-display text-lg font-semibold tracking-wide text-mahogany">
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

        <button
          onClick={onOpenPalette}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-mahogany/5 hover:bg-mahogany/10 border border-copper/25 text-xs font-mono text-mahogany transition-colors"
          title="Quick Command Palette (Ctrl+K)"
        >
          <Command className="w-3.5 h-3.5 text-copper" />
          <span className="hidden sm:inline">Quick Jump</span>
          <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-ivory/80 border border-copper/20 text-walnut">
            Ctrl+K
          </kbd>
        </button>
      </div>
    </header>
  );
}

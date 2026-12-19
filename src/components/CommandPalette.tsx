import { useEffect, useState } from 'react';
import { Search, ArrowUpRight, Copy, Check, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (id: string) => void;
}

export default function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const actions = [
    { label: 'Go to Overview', group: 'Navigate', run: () => { window.location.hash = '#overview'; onClose(); } },
    { label: 'Go to Experience', group: 'Navigate', run: () => { window.location.hash = '#experience'; onClose(); } },
    { label: 'Go to Projects', group: 'Navigate', run: () => { window.location.hash = '#projects'; onClose(); } },
    { label: 'Go to Skills & Education', group: 'Navigate', run: () => { window.location.hash = '#skills'; onClose(); } },
    ...PROJECTS.map((p) => ({
      label: `Inspect ${p.title} — ${p.subtitle}`,
      group: 'Projects',
      run: () => {
        onSelectProject(p.id);
        onClose();
      },
    })),
    {
      label: `Copy Email (${PROFILE.email})`,
      group: 'Connect',
      isCopy: true,
      run: () => {
        navigator.clipboard.writeText(PROFILE.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      },
    },
    {
      label: 'Open GitHub Profile',
      group: 'Connect',
      external: true,
      run: () => window.open(PROFILE.github, '_blank'),
    },
    {
      label: 'Open LinkedIn Profile',
      group: 'Connect',
      external: true,
      run: () => window.open(PROFILE.linkedin, '_blank'),
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-mahogany/35 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-lg royal-glass-strong rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-copper/20">
          <Search className="w-4 h-4 text-copper" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-mahogany placeholder:text-walnut/60 focus:outline-none"
          />
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-mahogany/10 text-walnut">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div data-lenis-prevent className="max-h-72 overflow-y-auto p-2 space-y-1 overscroll-contain">
          {filtered.length === 0 ? (
            <p className="text-xs text-walnut text-center py-6">No matching commands found.</p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={idx}
                onClick={item.run}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm text-mahogany hover:bg-copper/15 transition-colors"
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-copper mr-2.5">
                    {item.group}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.isCopy ? (
                  copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4 text-walnut" />
                ) : item.external ? (
                  <ArrowUpRight className="w-4 h-4 text-walnut" />
                ) : null}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import { ShieldCheck, Cookie } from 'lucide-react';

interface CookieConsentBannerProps {
  visible: boolean;
  onAccept: () => void;
  onEssentialOnly: () => void;
  onOpenPrivacy: () => void;
}

export default function CookieConsentBanner({
  visible,
  onAccept,
  onEssentialOnly,
  onOpenPrivacy,
}: CookieConsentBannerProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:max-w-md">
      <div className="royal-glass-strong rounded-2xl p-4 sm:p-5 space-y-3.5 shadow-2xl border border-copper/30">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-mahogany text-champagne flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-copper">
              <Cookie className="w-3.5 h-3.5" /> Security &amp; Cookies
            </div>
            <p className="text-xs text-espresso leading-relaxed">
              This portfolio uses a secure session cookie and privacy-friendly analytics (device, OS, browser, and timezone) strictly for site security and traffic insights.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            onClick={onOpenPrivacy}
            className="text-[11px] font-medium text-copper hover:underline"
          >
            Security &amp; Privacy Notice
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onEssentialOnly}
              className="px-3 py-1.5 rounded-lg border border-mahogany/25 text-xs font-medium text-mahogany hover:bg-mahogany/5 transition-colors"
            >
              Essential Only
            </button>
            <button
              onClick={onAccept}
              className="px-3.5 py-1.5 rounded-lg bg-mahogany text-ivory text-xs font-medium hover:bg-copper transition-colors"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

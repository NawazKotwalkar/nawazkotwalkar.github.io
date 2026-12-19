import { X, ShieldCheck, Lock, Globe, Monitor, RotateCcw } from 'lucide-react';
import { ConsentStatus, SessionTelemetry } from '../utils/securityTelemetry';

interface PrivacySecurityModalProps {
  open: boolean;
  onClose: () => void;
  consent: ConsentStatus;
  telemetry: SessionTelemetry | null;
  onResetConsent: () => void;
}

export default function PrivacySecurityModal({
  open,
  onClose,
  consent,
  telemetry,
  onResetConsent,
}: PrivacySecurityModalProps) {
  if (!open) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-mahogany/45 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-xl max-h-[86vh] overflow-y-auto overscroll-contain royal-glass-strong rounded-3xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-copper/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mahogany text-champagne flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-mahogany">
                Security &amp; Privacy Notice
              </h3>
              <p className="text-xs text-walnut">
                Transparent session integrity &amp; non-invasive analytics
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-mahogany/5 hover:bg-mahogany/15 text-mahogany transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Security Controls */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> Active Site Protections
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5 text-xs text-espresso">
            <div className="p-3 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block">Strict Content Security Policy</span>
              Restricts scripts &amp; fonts to verified origins only.
            </div>
            <div className="p-3 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block">Hardware Permissions Locked</span>
              Camera, microphone &amp; GPS access are explicitly blocked.
            </div>
            <div className="p-3 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block">SameSite=Lax Cookies</span>
              Prevents cross-site request forgery on session state.
            </div>
            <div className="p-3 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block">Safe External Links</span>
              All outbound links use <code className="font-mono">noopener noreferrer</code>.
            </div>
          </div>
        </div>

        {/* Collected Telemetry Summary */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Monitor className="w-3.5 h-3.5" /> Current Session Status
          </h4>

          {consent === 'accepted' && telemetry ? (
            <div className="p-4 rounded-2xl bg-mahogany/5 border border-copper/25 space-y-2 text-xs font-mono text-mahogany">
              <div className="flex justify-between gap-2">
                <span className="text-walnut">Consent:</span>
                <span className="text-emerald-800 font-semibold">ACCEPTED</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-walnut">Device &amp; OS:</span>
                <span>{telemetry.deviceType} • {telemetry.os}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-walnut">Browser:</span>
                <span>{telemetry.browser} ({telemetry.viewport})</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-walnut">Timezone / Locale:</span>
                <span>{telemetry.timezone} ({telemetry.language})</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-walnut">Session ID:</span>
                <span className="truncate max-w-[200px]">{telemetry.sessionId}</span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-ivory/80 border border-copper/20 text-xs text-walnut flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-copper shrink-0" />
              <span>
                {consent === 'essential'
                  ? 'Essential-only mode active. No device, timezone, or analytics data is stored.'
                  : 'No consent preference saved yet.'}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-copper/20">
          <button
            onClick={onResetConsent}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-copper hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Cookie Preference
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-mahogany text-ivory text-xs font-medium hover:bg-copper transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

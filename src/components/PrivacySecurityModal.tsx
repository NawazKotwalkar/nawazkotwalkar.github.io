import { X, ShieldCheck, Lock, EyeOff, Activity, Cookie, RotateCcw } from 'lucide-react';
import { ConsentStatus } from '../utils/securityTelemetry';

interface PrivacySecurityModalProps {
  open: boolean;
  onClose: () => void;
  consent: ConsentStatus;
  onResetConsent: () => void;
}

export default function PrivacySecurityModal({
  open,
  onClose,
  consent,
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
        className="w-full max-w-2xl max-h-[86vh] overflow-y-auto overscroll-contain royal-glass-strong rounded-3xl p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-copper/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-mahogany text-champagne flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-mahogany">
                Security &amp; Privacy Notice
              </h3>
              <p className="text-xs text-walnut mt-0.5">
                Transparent safeguards, traffic monitoring scope, and zero-PII commitment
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

        {/* Section 1: Purpose & Traffic Monitoring */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" /> 1. Security &amp; Traffic Monitoring
          </h4>
          <p className="text-xs sm:text-sm text-espresso leading-relaxed">
            This portfolio uses lightweight, privacy-first monitoring (including Cloudflare Web Analytics when consented) solely to observe aggregated traffic patterns, general region/country distribution, page performance, and to protect the site against automated abuse or anomalous traffic.
          </p>
        </div>

        {/* Section 2: Zero Personal Data / IP Tracing */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <EyeOff className="w-3.5 h-3.5" /> 2. No Personal Details or IP Tracing
          </h4>
          <div className="p-4 rounded-2xl bg-ivory/80 border border-copper/20 text-xs sm:text-sm text-espresso space-y-2 leading-relaxed">
            <p>
              <strong className="text-mahogany">Your personal identity is never tracked.</strong> This site does <strong className="text-mahogany">not</strong> trace, log, or store personal IP addresses, names, email addresses, precise GPS coordinates, or cross-site browsing histories.
            </p>
            <p className="text-walnut text-xs">
              All analytics insights are strictly aggregated and non-identifiable—used only for portfolio reach and site security, never for advertising or third-party profiling.
            </p>
          </div>
        </div>

        {/* Section 3: Technical Security Safeguards */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5" /> 3. Active Site Protections
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5 text-xs text-espresso">
            <div className="p-3.5 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block mb-0.5">Strict Content Security Policy</span>
              Restricts executable scripts, fonts, and network connections strictly to verified origins.
            </div>
            <div className="p-3.5 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block mb-0.5">Hardware Permissions Blocked</span>
              Camera, microphone, and precise geolocation access are explicitly disabled via Permissions-Policy.
            </div>
            <div className="p-3.5 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block mb-0.5">Encrypted HTTPS &amp; Referrer Guard</span>
              Served over HTTPS with <code className="font-mono">strict-origin-when-cross-origin</code> referrer protection.
            </div>
            <div className="p-3.5 rounded-xl bg-ivory/80 border border-copper/20">
              <span className="font-semibold text-mahogany block mb-0.5">Isolated External Links</span>
              All outbound links enforce <code className="font-mono">rel=&quot;noopener noreferrer&quot;</code>.
            </div>
          </div>
        </div>

        {/* Section 4: Cookie Preferences */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Cookie className="w-3.5 h-3.5" /> 4. Cookies &amp; Your Control
          </h4>
          <p className="text-xs sm:text-sm text-espresso leading-relaxed">
            A single <code className="font-mono">SameSite=Lax</code> cookie remembers your consent choice (<strong className="text-mahogany">{consent === 'accepted' ? 'Accepted' : consent === 'essential' ? 'Essential Only' : 'Not Set'}</strong>). Choosing <em>Essential Only</em> disables all optional analytics while keeping every feature of the portfolio fully accessible.
          </p>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-copper/20">
          <button
            onClick={onResetConsent}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-copper hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Change Cookie Preference
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-mahogany text-ivory text-xs font-medium hover:bg-copper transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

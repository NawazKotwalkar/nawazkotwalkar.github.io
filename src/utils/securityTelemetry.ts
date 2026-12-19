export type ConsentStatus = 'accepted' | 'essential' | null;

export interface SessionTelemetry {
  sessionId: string;
  consent: 'accepted' | 'essential';
  deviceType: 'Desktop' | 'Mobile' | 'Tablet';
  os: string;
  browser: string;
  viewport: string;
  timezone: string;
  language: string;
  protocol: string;
  timestamp: string;
}

const CONSENT_COOKIE = 'nk_consent';
const SESSION_COOKIE = 'nk_session';
const TELEMETRY_STORAGE_KEY = 'nk_security_telemetry';

export function setSecureCookie(name: string, value: string, days = 30): void {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secureFlag}`;
}

export function getCookie(name: string): string | null {
  const key = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(key)) {
      return decodeURIComponent(trimmed.slice(key.length));
    }
  }
  return null;
}

export function deleteCookie(name: string): void {
  document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

export function getConsentStatus(): ConsentStatus {
  const val = getCookie(CONSENT_COOKIE);
  if (val === 'accepted' || val === 'essential') return val;
  return null;
}

function detectDeviceType(ua: string): 'Desktop' | 'Mobile' | 'Tablet' {
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'Tablet';
  if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function detectOS(ua: string): string {
  if (/windows nt/i.test(ua)) return 'Windows';
  if (/mac os x|macintosh/i.test(ua)) return 'macOS';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Unknown OS';
}

function detectBrowser(ua: string): string {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/opr\//i.test(ua) || /opera/i.test(ua)) return 'Opera';
  if (/chrome|crios/i.test(ua)) return 'Chrome';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/safari/i.test(ua)) return 'Safari';
  return 'Browser';
}

function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `nk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function applyConsentChoice(choice: 'accepted' | 'essential'): SessionTelemetry | null {
  setSecureCookie(CONSENT_COOKIE, choice, 30);

  if (choice === 'essential') {
    deleteCookie(SESSION_COOKIE);
    localStorage.removeItem(TELEMETRY_STORAGE_KEY);
    return null;
  }

  let sessionId = getCookie(SESSION_COOKIE);
  if (!sessionId) {
    sessionId = generateSessionId();
    setSecureCookie(SESSION_COOKIE, sessionId, 30);
  }

  const ua = navigator.userAgent || '';
  const telemetry: SessionTelemetry = {
    sessionId,
    consent: 'accepted',
    deviceType: detectDeviceType(ua),
    os: detectOS(ua),
    browser: detectBrowser(ua),
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
    language: navigator.language || 'en',
    protocol: window.location.protocol.replace(':', '').toUpperCase(),
    timestamp: new Date().toISOString(),
  };

  localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(telemetry));
  injectCloudflareBeacon();
  return telemetry;
}

export function getSavedTelemetry(): SessionTelemetry | null {
  try {
    const raw = localStorage.getItem(TELEMETRY_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SessionTelemetry) : null;
  } catch {
    return null;
  }
}

export function resetConsent(): void {
  deleteCookie(CONSENT_COOKIE);
  deleteCookie(SESSION_COOKIE);
  localStorage.removeItem(TELEMETRY_STORAGE_KEY);
}

export function injectCloudflareBeacon(): void {
  const token =
    (import.meta.env.VITE_CF_ANALYTICS_TOKEN as string | undefined) ||
    'cc8f9300fc5e49ed9c6c183c63f69528';
  if (!token || document.getElementById('cf-web-analytics')) return;

  const script = document.createElement('script');
  script.id = 'cf-web-analytics';
  script.type = 'module';
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.appendChild(script);
}

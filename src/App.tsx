import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import RoyalScene3D from './components/RoyalScene3D';
import Navbar from './components/Navbar';
import TiltGlassCard from './components/TiltGlassCard';
import CommandPalette from './components/CommandPalette';
import ProjectModal from './components/ProjectModal';
import CookieConsentBanner from './components/CookieConsentBanner';
import PrivacySecurityModal from './components/PrivacySecurityModal';
import {
  ConsentStatus,
  SessionTelemetry,
  applyConsentChoice,
  getConsentStatus,
  getSavedTelemetry,
  injectCloudflareBeacon,
  resetConsent,
} from './utils/securityTelemetry';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  Project,
  SKILL_GROUPS,
} from './data/portfolioData';

export default function App() {
  const scrollProgress = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [selectedSkillTab, setSelectedSkillTab] = useState<string>('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [consent, setConsent] = useState<ConsentStatus>(() => getConsentStatus());
  const [telemetry, setTelemetry] = useState<SessionTelemetry | null>(() => getSavedTelemetry());
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Use native hardware scrolling on touch devices; Lenis smooth wheel on desktop
  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    let rafId = 0;

    if (!isTouchDevice) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      scrollProgress.current = pct;
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.min(100, Math.max(0, pct * 100))}%`;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause background smooth-scroll when a modal or command palette is open
  useEffect(() => {
    if (paletteOpen || activeProject || privacyOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [paletteOpen, activeProject, privacyOpen]);

  // Load Cloudflare Web Analytics automatically if visitor already consented
  useEffect(() => {
    if (consent === 'accepted') {
      injectCloudflareBeacon();
    }
  }, [consent]);

  // Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const visibleSkillGroups =
    selectedSkillTab === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selectedSkillTab);

  return (
    <div className="relative min-h-screen text-mahogany">
      {/* Live 3D Frosted Glass & Brushed Copper WebGL Scene */}
      <RoyalScene3D scrollProgress={scrollProgress} />

      {/* Sticky Glassmorphic Navigation */}
      <Navbar onOpenPalette={() => setPaletteOpen(true)} progressRef={progressBarRef} />

      {/* Main Scrollable Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-24 sm:pt-28 pb-16 sm:pb-20 space-y-20 sm:space-y-32">
        {/* ================= 1. HERO SECTION ================= */}
        <section id="overview" className="min-h-[76vh] sm:min-h-[82vh] flex flex-col justify-center pt-4 sm:pt-6">
          <div className="max-w-3xl space-y-5 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full royal-glass text-[11px] sm:text-xs font-mono uppercase tracking-widest text-copper"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{PROFILE.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              <h1 className="font-signature text-[2rem] sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.1] text-mahogany drop-shadow-[0_2px_12px_rgba(30,21,16,0.08)]">
                {PROFILE.firstName}{' '}
                <span className="text-copper">{PROFILE.lastName}</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-base sm:text-lg text-espresso/90 leading-relaxed max-w-2xl royal-glass rounded-2xl p-5"
            >
              {PROFILE.summary}
            </motion.p>

            {/* Hero Impact KPI Cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="grid sm:grid-cols-3 gap-4 pt-1"
            >
              {PROFILE.heroMetrics.map((m) => (
                <TiltGlassCard key={m.label} className="p-4">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-copper">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-mahogany mt-1">
                    {m.label}
                  </div>
                  <div className="text-[11px] text-walnut mt-1">{m.detail}</div>
                </TiltGlassCard>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-mahogany text-ivory text-sm font-medium shadow-lg shadow-mahogany/15 hover:bg-copper transition-colors"
              >
                Explore Featured Work
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl royal-glass text-sm font-medium text-mahogany hover:border-copper/60 transition-colors"
              >
                <Github className="w-4 h-4 text-copper" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl royal-glass text-sm font-medium text-mahogany hover:border-copper/60 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-copper" />
                LinkedIn
              </a>
            </motion.div>
          </div>
        </section>

        {/* ================= 2. EXPERIENCE SECTION ================= */}
        <section id="experience" className="scroll-mt-28 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-copper/20 pb-5">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-mahogany">
                Professional Experience
              </h2>
            </div>
            <p className="text-sm text-walnut max-w-sm">
              Delivering measurable cost savings, real-time operational visibility, and audit-ready analytics.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <TiltGlassCard className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-copper uppercase tracking-wider">
                          <Briefcase className="w-3.5 h-3.5" />
                          {exp.company} • {exp.location}
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-mahogany mt-1">
                          {exp.role}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-copper/10 border border-copper/25 font-mono text-[11px] text-mahogany shrink-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-espresso leading-relaxed">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-copper mt-2 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-5 mt-5 border-t border-copper/15">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-ivory/75 border border-copper/20 text-[11px] font-mono text-walnut"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= 3. PROJECTS SECTION ================= */}
        <section id="projects" className="scroll-mt-28 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-copper/20 pb-5">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-mahogany">
                Featured Projects
              </h2>
            </div>
            <p className="text-sm text-walnut max-w-sm">
              Click any card to inspect full system architecture, engineering highlights, and live deployments.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <TiltGlassCard
                  onClick={() => setActiveProject(project)}
                  className="p-6 h-full flex flex-col justify-between cursor-pointer group hover:border-copper/55 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-copper">
                        {project.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-walnut group-hover:text-copper group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>

                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-mahogany group-hover:text-copper transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-walnut mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Impact Pill */}
                    <div className="px-3.5 py-2.5 rounded-xl bg-mahogany/5 border border-copper/20 flex items-center justify-between">
                      <span className="text-[11px] text-walnut">{project.impactLabel}</span>
                      <span className="font-display text-xl font-bold text-copper ml-2 shrink-0">
                        {project.impactMetric}
                      </span>
                    </div>

                    <p className="text-sm text-espresso/90 leading-relaxed line-clamp-4">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4 pt-5 mt-5 border-t border-copper/15">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-ivory/80 border border-copper/20 text-[11px] font-mono text-mahogany"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-medium">
                      <span className="text-copper group-hover:underline">
                        Inspect Architecture →
                      </span>
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-mahogany hover:text-copper"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Live
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-mahogany hover:text-copper"
                          >
                            <Github className="w-3.5 h-3.5" /> Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </TiltGlassCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= 4. SKILLS, EDUCATION & CERTIFICATIONS ================= */}
        <section id="skills" className="scroll-mt-28 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-copper/20 pb-5">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-mahogany">
                Technical Stack &amp; Education
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {['All', ...SKILL_GROUPS.map((g) => g.category)].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedSkillTab(tab)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedSkillTab === tab
                      ? 'bg-mahogany text-ivory shadow-sm'
                      : 'royal-glass text-walnut hover:text-mahogany'
                  }`}
                >
                  {tab === 'All' ? 'All Domains' : tab.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {visibleSkillGroups.map((group) => (
              <TiltGlassCard key={group.category} className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-copper">
                  <Sparkles className="w-3.5 h-3.5" />
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-xl bg-ivory/80 border border-copper/20 text-xs font-medium text-mahogany hover:border-copper/60 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltGlassCard>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="grid md:grid-cols-12 gap-6">
            <TiltGlassCard className="md:col-span-5 p-6 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-copper">
                <GraduationCap className="w-4 h-4" /> Education
              </div>
              <h3 className="font-display text-2xl font-bold text-mahogany">
                {EDUCATION.degree}
              </h3>
              <p className="text-sm font-medium text-espresso">{EDUCATION.university}</p>
              <p className="text-xs text-walnut">{EDUCATION.college}</p>
              <div className="flex items-center justify-between pt-3 border-t border-copper/15 text-xs font-mono">
                <span className="text-walnut">{EDUCATION.period}</span>
                <span className="px-2.5 py-1 rounded-lg bg-copper/15 text-mahogany font-semibold">
                  CGPI: {EDUCATION.cgpi}
                </span>
              </div>
            </TiltGlassCard>

            <TiltGlassCard className="md:col-span-7 p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-copper">
                <Award className="w-4 h-4" /> Certifications &amp; Simulations
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-3.5 rounded-xl bg-ivory/75 border border-copper/20 hover:border-copper/60 hover:bg-ivory text-xs sm:text-sm font-medium text-mahogany flex items-center justify-between gap-2.5 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-copper shrink-0" />
                      <span className="group-hover:text-copper transition-colors">{cert.title}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-walnut group-hover:text-copper shrink-0" />
                  </a>
                ))}
              </div>
            </TiltGlassCard>
          </div>
        </section>

        {/* ================= 5. CONTACT & FOOTER ================= */}
        <section id="contact" className="scroll-mt-28">
          <div className="royal-glass-dark rounded-3xl p-8 sm:p-12 text-ivory flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <h2 className="font-signature text-3xl sm:text-4xl font-bold text-ivory">
                Ready to Build Data-Driven Impact.
              </h2>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Available for Data Analyst, Business Intelligence, and Junior Data Scientist roles.
                Reach out directly or explore my repositories.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl bg-champagne text-mahogany font-semibold text-xs sm:text-sm hover:bg-ivory transition-colors max-w-full"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" /> Email Copied!
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 shrink-0" /> <span className="truncate">{PROFILE.email}</span> <Copy className="w-3.5 h-3.5 opacity-60 shrink-0" />
                  </>
                )}
              </button>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-champagne/30 text-xs font-mono text-champagne hover:bg-champagne/10 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-champagne/30 text-xs font-medium text-ivory hover:bg-champagne/10 transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-champagne" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-champagne/30 text-xs font-medium text-ivory hover:bg-champagne/10 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-champagne" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-walnut font-mono">
            <span>© {new Date().getFullYear()} Nawaz Kotwalkar</span>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-copper underline underline-offset-4 transition-colors"
              >
                Security &amp; Privacy
              </button>
              <span>Mumbai, India • nawazkotwalkar.github.io</span>
            </div>
          </footer>
        </section>
      </main>

      {/* Modals & Cookie Consent */}
      <CookieConsentBanner
        visible={consent === null}
        onAccept={() => {
          const data = applyConsentChoice('accepted');
          setConsent('accepted');
          setTelemetry(data);
        }}
        onEssentialOnly={() => {
          applyConsentChoice('essential');
          setConsent('essential');
          setTelemetry(null);
        }}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />
      <PrivacySecurityModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        consent={consent}
        telemetry={telemetry}
        onResetConsent={() => {
          resetConsent();
          setConsent(null);
          setTelemetry(null);
          setPrivacyOpen(false);
        }}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(id) => {
          const found = PROJECTS.find((p) => p.id === id) || null;
          setActiveProject(found);
        }}
      />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}

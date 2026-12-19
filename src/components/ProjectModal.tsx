import { X, ExternalLink, Github, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-mahogany/45 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto royal-glass-strong rounded-3xl p-6 sm:p-8 space-y-6 overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-copper/20 pb-5">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-copper">
              {project.category}
            </span>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-mahogany mt-1">
              {project.title}
            </h3>
            <p className="text-sm text-walnut mt-1">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-mahogany/5 hover:bg-mahogany/15 text-mahogany transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Impact Callout */}
        <div className="rounded-2xl bg-mahogany text-ivory p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-champagne font-mono">Key Impact</div>
            <div className="text-sm text-ivory/90 mt-0.5">{project.impactLabel}</div>
          </div>
          <div className="font-display text-3xl font-bold text-champagne shrink-0">
            {project.impactMetric}
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm sm:text-base text-espresso leading-relaxed">
          {project.summary}
        </p>

        {/* Highlights */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper">
            Engineering Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-espresso">
                <CheckCircle2 className="w-4 h-4 text-copper shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Architecture */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-widest text-copper flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" /> System Architecture
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {project.architecture.map((layer, i) => (
              <div
                key={i}
                className="px-3.5 py-2.5 rounded-xl bg-ivory/75 border border-copper/20 text-xs font-mono text-mahogany"
              >
                {layer}
              </div>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full bg-copper/10 border border-copper/25 text-xs font-medium text-mahogany"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-copper/20">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-mahogany text-ivory text-sm font-medium hover:bg-copper transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Live Demo
            </a>
          )}
          {project.apiDocsUrl && (
            <a
              href={project.apiDocsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-copper/15 border border-copper/30 text-mahogany text-sm font-medium hover:bg-copper/25 transition-colors"
            >
              <BookOpen className="w-4 h-4" /> API Docs
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-mahogany/25 text-mahogany text-sm font-medium hover:bg-mahogany/5 transition-colors"
            >
              <Github className="w-4 h-4" /> Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

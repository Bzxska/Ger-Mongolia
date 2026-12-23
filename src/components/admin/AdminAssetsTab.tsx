import { useEffect, useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  MapPin,
  Maximize2,
  Minimize2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type {
  GerEvent,
  Language,
  SiteContentBundle,
  TournamentProject,
} from '../../types';
import { formatCountTemplate } from '../../services/siteContentService';

interface AdminAssetsTabProps {
  editLang: Language;
  draft: SiteContentBundle;
  events: GerEvent[];
  projects: TournamentProject[];
}

type ExportBgOption = 'obsidian' | 'charcoal' | 'transparent';

const EXPORT_BG_HEX: Record<ExportBgOption, string | undefined> = {
  obsidian: '#050506',
  charcoal: '#111114',
  transparent: undefined,
};

const BRAND_COLORS = [
  { name: 'Void Obsidian', hex: '#050506', role: 'Primary page canvas background' },
  { name: 'Deep Surface', hex: '#09090B', role: 'Card base gradient bottom & dark UI fill' },
  { name: 'Elevated Obsidian', hex: '#161619', role: 'Card surface gradient top & panels' },
  { name: 'Structural Slate', hex: '#27272A', role: 'Dividers, hairlines & secondary surfaces' },
  { name: 'Muted Ash', hex: '#71717A', role: 'Captions, metadata & subtle labels' },
  { name: 'Brushed Silver', hex: '#A1A1AA', role: 'Secondary body copy & icon strokes' },
  { name: 'Chrome Mist', hex: '#E4E4E7', role: 'Silver-gradient midtones & dusty highlights' },
  { name: 'Pure Chrome White', hex: '#FFFFFF', role: 'Primary headlines, CTA fills & 4-point stars' },
] as const;

const BRAND_FONTS = [
  {
    role: 'Display / Editorial Serif',
    family: 'Fraunces',
    cssStack: '"Fraunces", Georgia, serif',
    weights: '500, 600',
    usage: 'Brand wordmark, hero display headlines, section titles',
  },
  {
    role: 'Primary UI Sans',
    family: 'Plus Jakarta Sans',
    cssStack: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    weights: '400, 500, 600, 700',
    usage: 'Body copy, navigation links, cards, buttons, forms',
  },
  {
    role: 'Tabular / Index Mono',
    family: 'JetBrains Mono',
    cssStack: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    weights: '400, 500, 600',
    usage: 'Editorial indices (01.–05.), metrics, dates, seat counters',
  },
] as const;

function triggerDownload(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function captureNodeToPng(
  node: HTMLElement,
  filename: string,
  backgroundColor?: string
): Promise<void> {
  const options = {
    pixelRatio: 2,
    cacheBust: true,
    backgroundColor,
  };
  try {
    const dataUrl = await toPng(node, options);
    triggerDownload(dataUrl, filename);
  } catch {
    const dataUrl = await toPng(node, { ...options, skipFonts: true });
    triggerDownload(dataUrl, filename);
  }
}

function downloadSvgElement(svg: SVGSVGElement, filename: string) {
  const cloned = svg.cloneNode(true) as SVGSVGElement;
  if (!cloned.getAttribute('xmlns')) {
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  }
  const serializer = new XMLSerializer();
  const source = `<?xml version="1.0" encoding="UTF-8"?>\n${serializer.serializeToString(cloned)}`;
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);
  triggerDownload(objectUrl, filename);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
}

interface ExportPngBlockProps {
  title: string;
  subtitle: string;
  filename: string;
  exportBg: ExportBgOption;
  children: React.ReactNode;
}

function ExportPngBlock({
  title,
  subtitle,
  filename,
  exportBg,
  children,
}: ExportPngBlockProps) {
  const captureRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'idle' | 'exporting' | 'done' | 'error'>('idle');

  async function handleDownloadPng() {
    if (!captureRef.current || status === 'exporting') return;
    setStatus('exporting');
    try {
      await captureNodeToPng(
        captureRef.current,
        `${filename}.png`,
        EXPORT_BG_HEX[exportBg]
      );
      setStatus('done');
      window.setTimeout(() => setStatus('idle'), 2000);
    } catch {
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 2600);
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <p className="text-xs text-zinc-500 mt-0.5">{subtitle}</p>
        </div>
        <span className="font-mono text-[11px] text-zinc-600">{filename}.png</span>
      </div>

      <div
        className={`rounded-2xl border border-white/10 overflow-hidden ${
          exportBg === 'transparent'
            ? 'bg-[#09090b]'
            : exportBg === 'charcoal'
              ? 'bg-[#111114]'
              : 'bg-[#050506]'
        }`}
      >
        <div
          ref={captureRef}
          className="p-6 sm:p-10"
          style={{
            backgroundColor: EXPORT_BG_HEX[exportBg] ?? 'transparent',
          }}
        >
          {children}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => void handleDownloadPng()}
          disabled={status === 'exporting'}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:opacity-60 rounded-full transition-colors cursor-pointer"
        >
          {status === 'done' ? (
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>
            {status === 'exporting'
              ? 'Rendering PNG…'
              : status === 'done'
                ? 'Downloaded PNG'
                : status === 'error'
                  ? 'Export Failed — Retry'
                  : 'Download PNG'}
          </span>
        </button>
        <span className="text-[11px] font-mono text-zinc-500">
          2x Retina · {exportBg === 'transparent' ? 'Transparent' : EXPORT_BG_HEX[exportBg]}
        </span>
      </div>
    </div>
  );
}

interface VectorAssetCardProps {
  name: string;
  filename: string;
  dimensions: string;
  exportBg: ExportBgOption;
  renderSvg: (ref: React.RefObject<SVGSVGElement | null>) => React.ReactNode;
}

function VectorAssetCard({
  name,
  filename,
  dimensions,
  exportBg,
  renderSvg,
}: VectorAssetCardProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pngBoxRef = useRef<HTMLDivElement>(null);
  const [svgDone, setSvgDone] = useState(false);
  const [pngBusy, setPngBusy] = useState(false);

  function handleDownloadSvg() {
    if (!svgRef.current) return;
    downloadSvgElement(svgRef.current, `${filename}.svg`);
    setSvgDone(true);
    window.setTimeout(() => setSvgDone(false), 1800);
  }

  async function handleDownloadPng() {
    if (!pngBoxRef.current || pngBusy) return;
    setPngBusy(true);
    try {
      await captureNodeToPng(
        pngBoxRef.current,
        `${filename}.png`,
        EXPORT_BG_HEX[exportBg]
      );
    } finally {
      setPngBusy(false);
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#09090b] p-4 flex flex-col justify-between gap-4">
      <div>
        <div
          ref={pngBoxRef}
          className="h-32 rounded-lg border border-white/[0.08] flex items-center justify-center p-4"
          style={{
            backgroundColor: EXPORT_BG_HEX[exportBg] ?? '#050506',
          }}
        >
          {renderSvg(svgRef)}
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-2">
          <h4 className="text-xs font-semibold text-white truncate">{name}</h4>
          <span className="text-[10px] font-mono text-zinc-500 shrink-0">
            {dimensions}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleDownloadSvg}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer whitespace-nowrap"
        >
          {svgDone ? (
            <Check className="w-3 h-3" aria-hidden="true" />
          ) : (
            <Download className="w-3 h-3" aria-hidden="true" />
          )}
          <span>{svgDone ? 'Saved SVG' : 'Download SVG'}</span>
        </button>
        <button
          type="button"
          onClick={() => void handleDownloadPng()}
          disabled={pngBusy}
          className="inline-flex items-center justify-center gap-1 px-3 py-1.5 text-[11px] font-medium text-zinc-200 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{pngBusy ? '…' : 'PNG'}</span>
        </button>
      </div>
    </div>
  );
}

export function AdminAssetsTab({
  editLang,
  draft,
  events,
  projects,
}: AdminAssetsTabProps) {
  const [exportBg, setExportBg] = useState<ExportBgOption>('obsidian');
  const [summaryMode, setSummaryMode] = useState<'json' | 'text'>('json');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [fullscreenIsolated, setFullscreenIsolated] = useState(false);

  useEffect(() => {
    if (!fullscreenIsolated) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setFullscreenIsolated(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreenIsolated]);

  const featuredPillar = draft.pillars[1] ?? draft.pillars[0];
  const mockTrialPillar = draft.pillars[2] ?? draft.pillars[0];
  const featuredProject = projects[0] ?? draft.projects[0];
  const tradingEvent =
    events.find((e) => e.id === 'evt-comp-trading') ??
    draft.events.find((e) => e.id === 'evt-comp-trading') ??
    events[0] ??
    draft.events[0];

  const brandSummaryObject = useMemo(
    () => ({
      brand: draft.brand,
      language: editLang,
      theme: 'Monochrome Black & White Y2K Editorial',
      colors: BRAND_COLORS.map((c) => ({
        name: c.name,
        hex: c.hex,
        role: c.role,
      })),
      fonts: BRAND_FONTS.map((f) => ({
        role: f.role,
        family: f.family,
        cssStack: f.cssStack,
        weights: f.weights,
        usage: f.usage,
      })),
      headlines: {
        heroEyebrow: draft.hero.eyebrow,
        heroHeadline: draft.hero.headline,
        heroBody: draft.hero.body,
        heroPrimaryCta: draft.hero.primaryCta,
        programsHeading: draft.programs.heading,
        tournamentHeading: draft.tournament.heading,
        projectsHeading: draft.projectsPage.heading,
        eventsHeading: draft.eventsPage.heading,
        impactHeading: draft.impact.heading,
        pillars: draft.pillars.map((p) => ({
          index: p.index,
          title: p.title,
          focus: p.focus,
        })),
      },
      metrics: draft.metrics,
    }),
    [draft, editLang]
  );

  const brandSummaryJson = useMemo(
    () => JSON.stringify(brandSummaryObject, null, 2),
    [brandSummaryObject]
  );

  const brandSummaryText = useMemo(() => {
    const colorLines = BRAND_COLORS.map(
      (c) => `- ${c.name}: ${c.hex} (${c.role})`
    ).join('\n');
    const fontLines = BRAND_FONTS.map(
      (f) => `- ${f.role}: ${f.family} [${f.weights}] — ${f.usage}`
    ).join('\n');
    const pillarLines = draft.pillars
      .map((p) => `- ${p.index} ${p.title}: ${p.focus}`)
      .join('\n');

    return [
      `BRAND DESIGN & COPY SUMMARY — ${draft.brand.toUpperCase()} (${editLang.toUpperCase()})`,
      `Theme: Monochrome Black & White Y2K Editorial`,
      '',
      'HEX COLORS',
      colorLines,
      '',
      'TYPOGRAPHY / FONTS',
      fontLines,
      '',
      'CORE HEADLINES',
      `- Hero Eyebrow: ${draft.hero.eyebrow}`,
      `- Hero Headline: ${draft.hero.headline}`,
      `- Hero Body: ${draft.hero.body}`,
      `- Primary CTA: ${draft.hero.primaryCta}`,
      `- Programs Heading: ${draft.programs.heading}`,
      `- Trading Competition Heading: ${draft.tournament.heading}`,
      `- Projects Heading: ${draft.projectsPage.heading}`,
      `- Events Heading: ${draft.eventsPage.heading}`,
      `- Impact Heading: ${draft.impact.heading}`,
      '',
      'FOUR PILLARS',
      pillarLines,
    ].join('\n');
  }, [draft, editLang]);

  async function handleCopySummary() {
    const payload = summaryMode === 'json' ? brandSummaryJson : brandSummaryText;
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  }

  function handleDownloadSummary() {
    const isJson = summaryMode === 'json';
    const content = isJson ? brandSummaryJson : brandSummaryText;
    const blob = new Blob([content], {
      type: isJson ? 'application/json;charset=utf-8' : 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    triggerDownload(
      url,
      `ger-mongolia-brand-kit-${editLang}.${isJson ? 'json' : 'txt'}`
    );
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  const content = (
    <div className="space-y-12">
      {/* Studio Controls Strip */}
      <div className="rounded-2xl border border-white/10 bg-[#09090b] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
            Admin-Only Asset Exporter · {editLang.toUpperCase()}
          </p>
          <h2 className="mt-1 font-serif text-xl font-medium text-white">
            Isolated UI & Brand Assets for Motion Graphics
          </h2>
          <p className="mt-1 text-xs text-zinc-400">
            Export 2x Retina PNGs of live components, clean SVG marks, and your JSON/text brand summary for video tools.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 text-xs">
            {(
              [
                { id: 'obsidian', label: '#050506' },
                { id: 'charcoal', label: '#111114' },
                { id: 'transparent', label: 'Transparent' },
              ] as const
            ).map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setExportBg(bg.id)}
                className={`px-2.5 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                  exportBg === bg.id
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {bg.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setFullscreenIsolated((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-100 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            {fullscreenIsolated ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fullscreen Isolated Canvas</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 01. Isolated Hero Section */}
      <section className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          01. Hero Section
        </p>

        <ExportPngBlock
          title="Hero Stage — Isolated"
          subtitle="Live eyebrow, Fraunces display headline, primary CTAs, 01–05 silver curve & 4-column proof strip"
          filename={`ger-hero-section-${editLang}`}
          exportBg={exportBg}
        >
          <div className="max-w-4xl mx-auto">
            <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/25 text-xs font-medium text-zinc-100">
                <Sparkles className="w-3.5 h-3.5 text-white shrink-0" aria-hidden="true" />
                <span>{draft.hero.eyebrow}</span>
              </div>

              <h3 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.06] font-medium tracking-tight text-white">
                {draft.hero.headline}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300 max-w-2xl">
                {draft.hero.body}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <span className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-zinc-950 bg-white rounded-full">
                  <span>{draft.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-medium text-zinc-200 bg-white/[0.04] border border-white/15 rounded-full">
                  {formatCountTemplate(
                    draft.hero.secondaryCtaLabel,
                    draft.events.length
                  )}
                </span>
              </div>
            </div>

            <div className="mt-10 pt-4 pb-2">
              <svg
                viewBox="0 0 1000 120"
                className="w-full h-24 overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="admin-export-spline" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="16%" stopColor="rgba(212,212,216,0.8)" />
                    <stop offset="50%" stopColor="rgba(255,255,255,1)" />
                    <stop offset="84%" stopColor="rgba(212,212,216,0.8)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                </defs>
                <path
                  d="M 40 68 C 90 38, 120 38, 145 38 C 215 38, 245 96, 315 96 C 390 96, 425 60, 500 60 C 575 60, 610 86, 685 86 C 755 86, 790 36, 855 36 C 900 36, 935 56, 965 62"
                  fill="none"
                  stroke="url(#admin-export-spline)"
                  strokeWidth="2"
                />
                {[
                  { cx: 145, cy: 38, label: draft.hero.trajectoryNodes[0] },
                  { cx: 315, cy: 96, label: draft.hero.trajectoryNodes[1] },
                  { cx: 500, cy: 60, label: draft.hero.trajectoryNodes[2] },
                  { cx: 685, cy: 86, label: draft.hero.trajectoryNodes[3] },
                  { cx: 855, cy: 36, label: draft.hero.trajectoryNodes[4] },
                ].map((pt, i) => (
                  <g key={pt.cx}>
                    <circle
                      cx={pt.cx}
                      cy={pt.cy}
                      r={i === 0 ? 5.5 : 4}
                      fill="#050506"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    {pt.label && (
                      <text
                        x={pt.cx}
                        y={i % 2 === 0 ? pt.cy - 14 : pt.cy + 22}
                        textAnchor="middle"
                        fill="#e4e4e7"
                        fontSize="12"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontWeight="500"
                      >
                        {pt.label.index} {pt.label.title}
                      </text>
                    )}
                  </g>
                ))}
              </svg>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {draft.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-mono text-2xl font-medium text-white tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs font-medium text-zinc-200">{metric.label}</p>
                  <p className="text-[11px] text-zinc-500">{metric.context}</p>
                </div>
              ))}
            </div>
          </div>
        </ExportPngBlock>
      </section>

      {/* 02. Key UI Cards */}
      <section className="space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          02. Key UI Cards
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredPillar && (
            <ExportPngBlock
              title="Program Pillar Card"
              subtitle={featuredPillar.title}
              filename={`ger-pillar-card-${editLang}`}
              exportBg={exportBg}
            >
              <div className="rounded-2xl border border-white/15 bg-[#0d0d10] p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="text-white font-semibold">{featuredPillar.index}</span>
                  <span>{featuredPillar.annualCadence}</span>
                </div>
                <div>
                  <h4 className="font-serif text-2xl font-medium text-white leading-snug">
                    {featuredPillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-medium text-zinc-300">
                    {featuredPillar.focus}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {featuredPillar.summary}
                </p>
                <div className="pt-4 border-t border-white/10 space-y-2">
                  {featuredPillar.deliverables.slice(0, 3).map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-zinc-300">
                      <span className="text-white font-mono">✦</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ExportPngBlock>
          )}

          <ExportPngBlock
            title="Trading Competition Card"
            subtitle="High School & University Divisions"
            filename={`ger-trading-competition-card-${editLang}`}
            exportBg={exportBg}
          >
            <div className="rounded-2xl border border-white/15 bg-[#0d0d10] p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-200">
                  <TrendingUp className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                  <span>{draft.tournament.featuredLabel}</span>
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  HS & UNI DIVISIONS
                </span>
              </div>
              <div>
                <h4 className="font-serif text-2xl font-medium text-white leading-snug">
                  {draft.tournament.heading}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {draft.tournament.body}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                {draft.tournamentStages.slice(0, 3).map((stage) => (
                  <div key={stage.step} className="space-y-1">
                    <p className="font-mono text-[11px] text-white font-semibold">
                      {stage.step}
                    </p>
                    <p className="text-xs font-medium text-zinc-200 leading-snug">
                      {stage.title}
                    </p>
                    <p className="text-[10px] text-zinc-500">{stage.timeline}</p>
                  </div>
                ))}
              </div>
            </div>
          </ExportPngBlock>

          {mockTrialPillar && (
            <ExportPngBlock
              title="Political Science Mock Trial Card"
              subtitle={mockTrialPillar.title}
              filename={`ger-mock-trial-card-${editLang}`}
              exportBg={exportBg}
            >
              <div className="rounded-2xl border border-white/15 bg-[#0d0d10] p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="text-white font-semibold">{mockTrialPillar.index}</span>
                  <span>{mockTrialPillar.bestFor}</span>
                </div>
                <h4 className="font-serif text-2xl font-medium text-white leading-snug">
                  {mockTrialPillar.title}
                </h4>
                <p className="text-sm leading-relaxed text-zinc-400">
                  {mockTrialPillar.summary}
                </p>
                {featuredProject && (
                  <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-zinc-500">
                        Featured Initiative
                      </p>
                      <p className="mt-1 font-semibold text-white">
                        {featuredProject.title}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase text-zinc-500">
                        Cohort & City
                      </p>
                      <p className="mt-1 text-zinc-300">
                        {featuredProject.cohort} · {featuredProject.city}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </ExportPngBlock>
          )}

          {tradingEvent && (
            <ExportPngBlock
              title="Live Event RSVP Card"
              subtitle={tradingEvent.title}
              filename={`ger-event-card-${editLang}`}
              exportBg={exportBg}
            >
              <div className="rounded-2xl border border-white/15 bg-[#0d0d10] p-6 space-y-4">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono text-zinc-200">{tradingEvent.category}</span>
                  <span className="font-mono tabular-nums text-zinc-400">
                    {Math.max(0, tradingEvent.capacity - tradingEvent.seatsTaken)} /{' '}
                    {tradingEvent.capacity} seats open
                  </span>
                </div>
                <h4 className="font-serif text-xl font-medium text-white leading-snug">
                  {tradingEvent.title}
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {tradingEvent.description}
                </p>
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-300">
                  <div className="space-y-1">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                      <span>
                        {tradingEvent.dateLabel} · {tradingEvent.timeLabel}
                      </span>
                    </p>
                    <p className="flex items-center gap-1.5 text-zinc-400">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
                      <span>
                        {tradingEvent.venue}, {tradingEvent.city}
                      </span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-zinc-950 font-semibold">
                    <span>Reserve Seat</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </ExportPngBlock>
          )}
        </div>

        <ExportPngBlock
          title="Monochrome Chrome Google Sign-In & Flag Switcher"
          subtitle="Signature top-bar auth button and bilingual country flag pill"
          filename={`ger-auth-controls-${editLang}`}
          exportBg={exportBg}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 py-4">
            <div className="inline-flex items-center gap-2 h-10 px-3.5 text-xs font-medium text-zinc-100 bg-white/[0.05] border border-white/20 rounded-full">
              <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px]" aria-hidden="true">
                <rect x="0" y="0" width="8" height="16" fill="#DA2032" />
                <rect x="8" y="0" width="8" height="16" fill="#0066B3" />
                <rect x="16" y="0" width="8" height="16" fill="#DA2032" />
                <circle cx="4" cy="4.2" r="1.15" fill="#FFD900" />
                <circle cx="4" cy="9.1" r="1.1" fill="#FFD900" />
              </svg>
              <span className="font-semibold tracking-wide">MN / EN</span>
            </div>

            <div className="inline-flex items-center gap-2.5 h-10 pl-2 pr-4 rounded-full bg-[#111114] border border-white/40 shadow-[0_0_24px_rgba(255,255,255,0.2)] text-xs font-semibold text-white">
              <span className="w-6 h-6 rounded-full bg-white inline-flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.97 6.72-4.97z"
                  />
                </svg>
              </span>
              <span>{editLang === 'mn' ? 'Google-ээр нэвтрэх' : 'Sign in with Google'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300" aria-hidden="true" />
            </div>
          </div>
        </ExportPngBlock>
      </section>

      {/* 03. Vector Icons & Monochrome Y2K Marks */}
      <section className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          03. Vector Icons & Monochrome Y2K Marks
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <VectorAssetCard
            name="Y2K 4-Point Starburst"
            filename="ger-y2k-starburst"
            dimensions="120×120"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                className="w-20 h-20"
              >
                <defs>
                  <linearGradient id="admin-dl-star" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="60%" stopColor="#e4e4e7" />
                    <stop offset="100%" stopColor="#a1a1aa" />
                  </linearGradient>
                </defs>
                <path
                  d="M 60 8 Q 60 60 112 60 Q 60 60 60 112 Q 60 60 8 60 Q 60 60 60 8 Z"
                  fill="url(#admin-dl-star)"
                />
              </svg>
            )}
          />

          <VectorAssetCard
            name="Y2K Tilted Chrome Orbit"
            filename="ger-y2k-orbit"
            dimensions="200×120"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 200 120"
                className="w-32 h-20"
              >
                <ellipse
                  cx="100"
                  cy="60"
                  rx="84"
                  ry="24"
                  transform="rotate(-14 100 60)"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <ellipse
                  cx="100"
                  cy="60"
                  rx="66"
                  ry="18"
                  transform="rotate(11 100 60)"
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth="1.25"
                  strokeDasharray="4 6"
                />
                <circle cx="24" cy="78" r="5" fill="#ffffff" />
                <circle cx="178" cy="40" r="4" fill="#e4e4e7" />
              </svg>
            )}
          />

          <VectorAssetCard
            name="Y2K Wireframe Globe"
            filename="ger-wireframe-globe"
            dimensions="120×120"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 120"
                className="w-20 h-20"
              >
                <g
                  transform="translate(60,60) rotate(-14)"
                  stroke="#e4e4e7"
                  strokeWidth="1.5"
                  fill="none"
                >
                  <circle cx="0" cy="0" r="46" />
                  <ellipse cx="0" cy="0" rx="46" ry="18" />
                  <ellipse cx="0" cy="0" rx="46" ry="33" />
                  <ellipse cx="0" cy="0" rx="20" ry="46" />
                  <line x1="-46" y1="0" x2="46" y2="0" />
                  <line x1="0" y1="-46" x2="0" y2="46" />
                </g>
              </svg>
            )}
          />

          <VectorAssetCard
            name="Brand Wordmark Lockup"
            filename="ger-mongolia-wordmark"
            dimensions="240×64"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 240 64"
                className="w-40 h-12"
              >
                <path
                  d="M 22 20 Q 22 32 34 32 Q 22 32 22 44 Q 22 32 10 32 Q 22 32 22 20 Z"
                  fill="#ffffff"
                />
                <text
                  x="46"
                  y="40"
                  fill="#ffffff"
                  fontFamily="Fraunces, Georgia, serif"
                  fontSize="26"
                  fontWeight="600"
                  letterSpacing="-0.5"
                >
                  {draft.brand}
                </text>
              </svg>
            )}
          />

          <VectorAssetCard
            name="Mongolia Flag Banner"
            filename="ger-flag-mn"
            dimensions="96×64"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 16"
                className="w-20 h-14 rounded-sm"
              >
                <rect x="0" y="0" width="8" height="16" fill="#DA2032" />
                <rect x="8" y="0" width="8" height="16" fill="#0066B3" />
                <rect x="16" y="0" width="8" height="16" fill="#DA2032" />
                <g fill="#FFD900">
                  <circle cx="4" cy="4.2" r="1.15" />
                  <path d="M4 1.8 L4.6 3 L3.4 3 Z" />
                  <rect x="2.1" y="5.7" width="3.8" height="0.9" rx="0.2" />
                  <rect x="1.8" y="5.7" width="0.85" height="6.8" rx="0.2" />
                  <rect x="5.35" y="5.7" width="0.85" height="6.8" rx="0.2" />
                  <circle cx="4" cy="9.1" r="1.1" />
                  <rect x="2.1" y="11.6" width="3.8" height="0.9" rx="0.2" />
                </g>
              </svg>
            )}
          />

          <VectorAssetCard
            name="United States Flag Banner"
            filename="ger-flag-us"
            dimensions="96×64"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <svg
                ref={ref}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 16"
                className="w-20 h-14 rounded-sm"
              >
                <rect width="24" height="16" fill="#FFFFFF" />
                <rect y="0" width="24" height="1.23" fill="#B22234" />
                <rect y="2.46" width="24" height="1.23" fill="#B22234" />
                <rect y="4.92" width="24" height="1.23" fill="#B22234" />
                <rect y="7.38" width="24" height="1.23" fill="#B22234" />
                <rect y="9.84" width="24" height="1.23" fill="#B22234" />
                <rect y="12.3" width="24" height="1.23" fill="#B22234" />
                <rect y="14.77" width="24" height="1.23" fill="#B22234" />
                <rect width="10.4" height="8.61" fill="#3C3B6E" />
                <g fill="#FFFFFF">
                  <circle cx="2" cy="1.8" r="0.55" />
                  <circle cx="4.2" cy="1.8" r="0.55" />
                  <circle cx="6.4" cy="1.8" r="0.55" />
                  <circle cx="8.6" cy="1.8" r="0.55" />
                  <circle cx="3.1" cy="3.6" r="0.55" />
                  <circle cx="5.3" cy="3.6" r="0.55" />
                  <circle cx="7.5" cy="3.6" r="0.55" />
                  <circle cx="2" cy="5.4" r="0.55" />
                  <circle cx="4.2" cy="5.4" r="0.55" />
                  <circle cx="6.4" cy="5.4" r="0.55" />
                  <circle cx="8.6" cy="5.4" r="0.55" />
                  <circle cx="3.1" cy="7.1" r="0.55" />
                  <circle cx="5.3" cy="7.1" r="0.55" />
                  <circle cx="7.5" cy="7.1" r="0.55" />
                </g>
              </svg>
            )}
          />

          <VectorAssetCard
            name="Trading Trend Icon"
            filename="ger-icon-trading"
            dimensions="24×24"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <TrendingUp
                ref={ref}
                className="w-14 h-14 text-white"
                strokeWidth={1.75}
              />
            )}
          />

          <VectorAssetCard
            name="Organizer Shield Icon"
            filename="ger-icon-shield"
            dimensions="24×24"
            exportBg={exportBg}
            renderSvg={(ref) => (
              <ShieldCheck
                ref={ref}
                className="w-14 h-14 text-white"
                strokeWidth={1.75}
              />
            )}
          />
        </div>
      </section>

      {/* 04. Brand Hex Colors, Fonts & Headlines Summary */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              04. Brand Tokens & Copy Summary
            </p>
            <h3 className="font-serif text-xl font-medium text-white">
              Hex Palette, Typography & Headlines
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setSummaryMode('json')}
                className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                  summaryMode === 'json'
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                JSON
              </button>
              <button
                type="button"
                onClick={() => setSummaryMode('text')}
                className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                  summaryMode === 'text'
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Plain Text
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleCopySummary()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-100 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 rounded-full transition-colors cursor-pointer"
            >
              {copiedSummary ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copiedSummary ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadSummary}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 rounded-full transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download .{summaryMode === 'json' ? 'json' : 'txt'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BRAND_COLORS.map((swatch) => (
            <div
              key={swatch.hex}
              className="rounded-xl border border-white/10 bg-[#09090b] p-3 space-y-2.5"
            >
              <div
                className="h-12 rounded-lg border border-white/15"
                style={{ backgroundColor: swatch.hex }}
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white truncate">
                    {swatch.name}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                    {swatch.hex}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 mt-0.5 leading-snug">
                  {swatch.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {BRAND_FONTS.map((font) => (
            <div
              key={font.family}
              className="rounded-xl border border-white/10 bg-[#09090b] p-4 space-y-2"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                {font.role}
              </p>
              <p
                className="text-xl text-white font-medium"
                style={{ fontFamily: font.cssStack }}
              >
                {font.family} — Aa 01
              </p>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                {font.usage}
              </p>
              <p className="font-mono text-[10px] text-zinc-500">
                Weights: {font.weights}
              </p>
            </div>
          ))}
        </div>

        <pre className="rounded-xl border border-white/10 bg-[#09090b] p-5 text-xs font-mono text-zinc-300 overflow-x-auto leading-relaxed max-h-[420px] overflow-y-auto">
          {summaryMode === 'json' ? brandSummaryJson : brandSummaryText}
        </pre>
      </section>
    </div>
  );

  if (fullscreenIsolated) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Isolated Brand Asset Export Studio"
        className="fixed inset-0 z-50 bg-[#050506] overflow-y-auto"
      >
        <div className="max-w-6xl mx-auto px-6 py-10">{content}</div>
      </div>
    );
  }

  return content;
}

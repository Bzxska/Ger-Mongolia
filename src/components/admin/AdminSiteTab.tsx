import { Plus, Trash2 } from 'lucide-react';
import type { Language, SiteContentBundle } from '../../types';
import {
  ADMIN_CARD_CLASS,
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  ADMIN_SUBCARD_CLASS,
  ADMIN_TEXTAREA_CLASS,
  IMAGE_PRESET_OPTIONS,
} from './adminStyles';

interface AdminSiteTabProps {
  editLang: Language;
  draft: SiteContentBundle;
  onChange: (next: SiteContentBundle) => void;
}

export function AdminSiteTab({ editLang, draft, onChange }: AdminSiteTabProps) {
  const mn = editLang === 'mn';

  function updateHero<K extends keyof SiteContentBundle['hero']>(
    field: K,
    value: SiteContentBundle['hero'][K]
  ) {
    onChange({
      ...draft,
      hero: {
        ...draft.hero,
        [field]: value,
      },
    });
  }

  function updateFooter<K extends keyof SiteContentBundle['footer']>(
    field: K,
    value: SiteContentBundle['footer'][K]
  ) {
    onChange({
      ...draft,
      footer: {
        ...draft.footer,
        [field]: value,
      },
    });
  }

  return (
    <div className="space-y-6">
      {/* Global Brand & Navigation */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Брэнд ба Цэсийн холбоосууд' : 'Brand Header & Navigation'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {mn
              ? 'Дээд цэсний нэр, товч болон бүх хуудасны нэршлийг засах.'
              : 'Customize the top wordmark, header button, and navigation labels.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Брэндийн нэр' : 'Brand Wordmark'}
            </label>
            <input
              type="text"
              value={draft.brand}
              onChange={(e) => onChange({ ...draft, brand: e.target.value })}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Толгой хэсгийн товч' : 'Header CTA Label'}
            </label>
            <input
              type="text"
              value={draft.headerCta}
              onChange={(e) =>
                onChange({ ...draft, headerCta: e.target.value })
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {(
            ['home', 'programs', 'tournament', 'projects', 'events', 'impact'] as const
          ).map((navKey) => (
            <div key={navKey}>
              <label className={ADMIN_LABEL_CLASS}>Nav: {navKey}</label>
              <input
                type="text"
                value={draft.nav[navKey]}
                onChange={(e) =>
                  onChange({
                    ...draft,
                    nav: { ...draft.nav, [navKey]: e.target.value },
                  })
                }
                className={ADMIN_INPUT_CLASS}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Hero Section */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Нүүр хуудасны эхлэл (Hero)' : 'Home Hero & Showcase'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {mn
              ? 'Гол гарчиг, тайлбар, зураг болон муруйн цэгүүдийг засна.'
              : 'Edit the main headline, call-to-action buttons, photo, and cohort trajectory nodes.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Жижиг дээд бичвэр (Eyebrow)' : 'Hero Eyebrow'}
            </label>
            <input
              type="text"
              value={draft.hero.eyebrow}
              onChange={(e) => updateHero('eyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Нүүр зураг (URL эсвэл зам)' : 'Hero Image URL / Asset Path'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={draft.hero.heroImage}
                onChange={(e) => updateHero('heroImage', e.target.value)}
                className={ADMIN_INPUT_CLASS}
              />
              <select
                aria-label="Preset hero image"
                value={
                  IMAGE_PRESET_OPTIONS.some((o) => o.value === draft.hero.heroImage)
                    ? draft.hero.heroImage
                    : ''
                }
                onChange={(e) => {
                  if (e.target.value) updateHero('heroImage', e.target.value);
                }}
                className="px-2.5 py-2 text-xs bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-200 max-w-[140px]"
              >
                <option value="">{mn ? 'Сонгох...' : 'Presets...'}</option>
                {IMAGE_PRESET_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Гол гарчиг' : 'Main Headline'}
          </label>
          <input
            type="text"
            value={draft.hero.headline}
            onChange={(e) => updateHero('headline', e.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Тайлбар бичвэр' : 'Hero Body Copy'}
          </label>
          <textarea
            rows={3}
            value={draft.hero.body}
            onChange={(e) => updateHero('body', e.target.value)}
            className={ADMIN_TEXTAREA_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Үндсэн товч' : 'Primary CTA'}
            </label>
            <input
              type="text"
              value={draft.hero.primaryCta}
              onChange={(e) => updateHero('primaryCta', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Хоёрдогч товч ({count})' : 'Secondary CTA ({count})'}
            </label>
            <input
              type="text"
              value={draft.hero.secondaryCtaLabel}
              onChange={(e) => updateHero('secondaryCtaLabel', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Танхимын жижиг гарчиг' : 'Showcase Eyebrow'}
            </label>
            <input
              type="text"
              value={draft.hero.exploreEyebrow}
              onChange={(e) => updateHero('exploreEyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Танхимын гарчиг' : 'Showcase Heading'}
            </label>
            <input
              type="text"
              value={draft.hero.exploreHeading}
              onChange={(e) => updateHero('exploreHeading', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Зургийн тайлбар' : 'Hero Photo Caption'}
            </label>
            <input
              type="text"
              value={draft.hero.photoCaption}
              onChange={(e) => updateHero('photoCaption', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Муруйн хэсгийн тайлбар' : 'Trajectory Section Caption'}
            </label>
            <input
              type="text"
              value={draft.hero.trajectoryCaption}
              onChange={(e) => updateHero('trajectoryCaption', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        {/* Trajectory Nodes */}
        <div className="pt-2 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {mn ? 'Хөтөлбөрийн муруйн 5 үе шат' : 'Cohort Trajectory Curve Nodes (5)'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {draft.hero.trajectoryNodes.map((node, idx) => (
              <div key={`${node.id}-${idx}`} className={ADMIN_SUBCARD_CLASS}>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={ADMIN_LABEL_CLASS}>Index</label>
                    <input
                      type="text"
                      value={node.index}
                      onChange={(e) => {
                        const nextNodes = [...draft.hero.trajectoryNodes];
                        nextNodes[idx] = { ...node, index: e.target.value };
                        updateHero('trajectoryNodes', nextNodes);
                      }}
                      className={ADMIN_INPUT_CLASS}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className={ADMIN_LABEL_CLASS}>
                      {mn ? 'Гарчиг' : 'Node Title'}
                    </label>
                    <input
                      type="text"
                      value={node.title}
                      onChange={(e) => {
                        const nextNodes = [...draft.hero.trajectoryNodes];
                        nextNodes[idx] = { ...node, title: e.target.value };
                        updateHero('trajectoryNodes', nextNodes);
                      }}
                      className={ADMIN_INPUT_CLASS}
                    />
                  </div>
                </div>
                <div>
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Тайлбар' : 'Summary'}
                  </label>
                  <textarea
                    rows={2}
                    value={node.summary}
                    onChange={(e) => {
                      const nextNodes = [...draft.hero.trajectoryNodes];
                      nextNodes[idx] = { ...node, summary: e.target.value };
                      updateHero('trajectoryNodes', nextNodes);
                    }}
                    className={ADMIN_TEXTAREA_CLASS}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn ? 'Нөлөөллийн гол тоонууд' : 'Home Impact Metrics'}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Нүүр хуудсан дээр харагдах статистик үзүүлэлтүүд.'
                : 'Key statistics strip displayed on the landing page.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...draft,
                metrics: [
                  ...draft.metrics,
                  {
                    value: '100+',
                    label: mn ? 'Шинэ үзүүлэлт' : 'New Metric',
                    context: mn ? 'Товч тайлбар' : 'Context note',
                  },
                ],
              })
            }
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Үзүүлэлт нэмэх' : 'Add Metric'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.metrics.map((metric, idx) => (
            <div key={idx} className={ADMIN_SUBCARD_CLASS}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-zinc-400">
                  #{idx + 1}
                </span>
                {draft.metrics.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        metrics: draft.metrics.filter((_, i) => i !== idx),
                      })
                    }
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{mn ? 'Устгах' : 'Remove'}</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Утга' : 'Value'}
                  </label>
                  <input
                    type="text"
                    value={metric.value}
                    onChange={(e) => {
                      const next = [...draft.metrics];
                      next[idx] = { ...metric, value: e.target.value };
                      onChange({ ...draft, metrics: next });
                    }}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
                <div className="col-span-2">
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Нэр' : 'Label'}
                  </label>
                  <input
                    type="text"
                    value={metric.label}
                    onChange={(e) => {
                      const next = [...draft.metrics];
                      next[idx] = { ...metric, label: e.target.value };
                      onChange({ ...draft, metrics: next });
                    }}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>
                  {mn ? 'Тайлбар' : 'Context'}
                </label>
                <input
                  type="text"
                  value={metric.context}
                  onChange={(e) => {
                    const next = [...draft.metrics];
                    next[idx] = { ...metric, context: e.target.value };
                    onChange({ ...draft, metrics: next });
                  }}
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Settings */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Хөл хэсгийн мэдээлэл (Footer)' : 'Footer Copy & Cohort Banner'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Байгууллагын товч тайлбар' : 'Footer Description'}
            </label>
            <textarea
              rows={3}
              value={draft.footer.description}
              onChange={(e) => updateFooter('description', e.target.value)}
              className={ADMIN_TEXTAREA_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Кохорт хэсгийн тайлбар' : 'Cohort Callout Body'}
            </label>
            <textarea
              rows={3}
              value={draft.footer.cohortBody}
              onChange={(e) => updateFooter('cohortBody', e.target.value)}
              className={ADMIN_TEXTAREA_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Кохортын гарчиг' : 'Cohort Heading'}
            </label>
            <input
              type="text"
              value={draft.footer.cohortHeading}
              onChange={(e) => updateFooter('cohortHeading', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Кохортын товч' : 'Cohort CTA'}
            </label>
            <input
              type="text"
              value={draft.footer.cohortCta}
              onChange={(e) => updateFooter('cohortCta', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Зохиогчийн эрх' : 'Copyright Notice'}
            </label>
            <input
              type="text"
              value={draft.footer.copyright}
              onChange={(e) => updateFooter('copyright', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Хотууд' : 'Cities Line'}
            </label>
            <input
              type="text"
              value={draft.footer.cities}
              onChange={(e) => updateFooter('cities', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

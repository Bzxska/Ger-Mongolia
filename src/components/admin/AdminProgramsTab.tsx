import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type { Language, ProgramPillar, SiteContentBundle, Track } from '../../types';
import {
  ADMIN_CARD_CLASS,
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  ADMIN_SUBCARD_CLASS,
  ADMIN_TEXTAREA_CLASS,
  IMAGE_PRESET_OPTIONS,
  makeSafeSlugId,
  moveArrayItem,
  TRACK_OPTIONS,
} from './adminStyles';

interface AdminProgramsTabProps {
  editLang: Language;
  draft: SiteContentBundle;
  onChange: (next: SiteContentBundle) => void;
}

export function AdminProgramsTab({
  editLang,
  draft,
  onChange,
}: AdminProgramsTabProps) {
  const mn = editLang === 'mn';

  function updatePrograms<K extends keyof SiteContentBundle['programs']>(
    field: K,
    value: SiteContentBundle['programs'][K]
  ) {
    onChange({
      ...draft,
      programs: {
        ...draft.programs,
        [field]: value,
      },
    });
  }

  function updatePillar(idx: number, patch: Partial<ProgramPillar>) {
    const next = [...draft.pillars];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, pillars: next });
  }

  function handleAddPillar() {
    const id = makeSafeSlugId(
      'pillar',
      draft.pillars.map((p) => p.id)
    );
    const indexStr = String(draft.pillars.length + 1).padStart(2, '0');
    const newPillar: ProgramPillar = {
      id,
      index: indexStr,
      track: TRACK_OPTIONS[0],
      title: mn ? 'Шинэ хөтөлбөрийн тулгуур' : 'New Program Pillar',
      focus: mn ? 'Үндсэн чиглэл ба зорилго' : 'Primary learning focus',
      bestFor: mn ? 'Оюутан, багш нарт' : 'Students and educators',
      summary: mn ? 'Хөтөлбөрийн товч тайлбар' : 'Program summary description',
      deliverables: [mn ? 'Семинар ба дадлага' : 'Hands-on workshop deliverable'],
      annualCadence: mn ? 'Жилд 6 удаа · Нээлттэй' : '6 sessions / year · Open admission',
    };
    onChange({ ...draft, pillars: [...draft.pillars, newPillar] });
  }

  return (
    <div className="space-y-6">
      {/* Programs Overview Copy */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Хөтөлбөр хуудасны ерөнхий агуулга' : 'Programs Page Header & Triptych'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
            <input
              type="text"
              value={draft.programs.eyebrow}
              onChange={(e) => updatePrograms('eyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Гол гарчиг' : 'Heading'}
            </label>
            <input
              type="text"
              value={draft.programs.heading}
              onChange={(e) => updatePrograms('heading', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Тайлбар' : 'Body Copy'}
          </label>
          <textarea
            rows={2}
            value={draft.programs.body}
            onChange={(e) => updatePrograms('body', e.target.value)}
            className={ADMIN_TEXTAREA_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <label className={ADMIN_LABEL_CLASS}>
                {mn ? `Зураг ${i + 1} тайлбар` : `Triptych Caption ${i + 1}`}
              </label>
              <input
                type="text"
                value={draft.programs.triptychCaptions[i] ?? ''}
                onChange={(e) => {
                  const next = [...draft.programs.triptychCaptions];
                  next[i] = e.target.value;
                  updatePrograms('triptychCaptions', next);
                }}
                className={ADMIN_INPUT_CLASS}
              />
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-white/10 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            {mn ? 'Богино воркшопуудын хэсгийн гарчиг' : 'Mini Workshops Section Header'}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
              <input
                type="text"
                value={draft.programs.miniWorkshopsEyebrow}
                onChange={(e) =>
                  updatePrograms('miniWorkshopsEyebrow', e.target.value)
                }
                className={ADMIN_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={ADMIN_LABEL_CLASS}>
                {mn ? 'Гарчиг' : 'Heading'}
              </label>
              <input
                type="text"
                value={draft.programs.miniWorkshopsHeading}
                onChange={(e) =>
                  updatePrograms('miniWorkshopsHeading', e.target.value)
                }
                className={ADMIN_INPUT_CLASS}
              />
            </div>
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Тайлбар' : 'Body'}
            </label>
            <textarea
              rows={2}
              value={draft.programs.miniWorkshopsBody}
              onChange={(e) =>
                updatePrograms('miniWorkshopsBody', e.target.value)
              }
              className={ADMIN_TEXTAREA_CLASS}
            />
          </div>
        </div>
      </section>

      {/* Program Pillars CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Боловсролын тулгуурууд (${draft.pillars.length})`
                : `Program Pillars (${draft.pillars.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Тулгуур бүрийн нэр, чиглэл, санаачилгууд болон дарааллыг өөрчилнө.'
                : 'Add, reorder, edit, or remove educational program pillars.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddPillar}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Тулгуур нэмэх' : 'Add Pillar'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.pillars.map((pillar, idx) => (
            <div key={pillar.id} className={ADMIN_SUBCARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-zinc-400">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif text-base font-medium text-white">
                    {pillar.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    aria-label="Move up"
                    onClick={() =>
                      onChange({
                        ...draft,
                        pillars: moveArrayItem(draft.pillars, idx, -1),
                      })
                    }
                    className={ADMIN_SECONDARY_BTN_CLASS}
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === draft.pillars.length - 1}
                    aria-label="Move down"
                    onClick={() =>
                      onChange({
                        ...draft,
                        pillars: moveArrayItem(draft.pillars, idx, 1),
                      })
                    }
                    className={ADMIN_SECONDARY_BTN_CLASS}
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...draft,
                        pillars: draft.pillars.filter((_, i) => i !== idx),
                      })
                    }
                    className={ADMIN_DANGER_BTN_CLASS}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{mn ? 'Устгах' : 'Delete'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-2">
                  <label className={ADMIN_LABEL_CLASS}>Index</label>
                  <input
                    type="text"
                    value={pillar.index}
                    onChange={(e) => updatePillar(idx, { index: e.target.value })}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Гарчиг' : 'Title'}
                  </label>
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) => updatePillar(idx, { title: e.target.value })}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-5">
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Чиглэл (Track)' : 'Linked Track'}
                  </label>
                  <select
                    value={pillar.track}
                    onChange={(e) =>
                      updatePillar(idx, { track: e.target.value as Track })
                    }
                    className={ADMIN_INPUT_CLASS}
                  >
                    {TRACK_OPTIONS.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div>
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Анхаарлын төв (Focus)' : 'Focus'}
                  </label>
                  <textarea
                    rows={2}
                    value={pillar.focus}
                    onChange={(e) => updatePillar(idx, { focus: e.target.value })}
                    className={ADMIN_TEXTAREA_CLASS}
                  />
                </div>
                <div>
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Хэнд тохиромжтой вэ (Best For)' : 'Best For'}
                  </label>
                  <textarea
                    rows={2}
                    value={pillar.bestFor}
                    onChange={(e) =>
                      updatePillar(idx, { bestFor: e.target.value })
                    }
                    className={ADMIN_TEXTAREA_CLASS}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div>
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn
                      ? 'Гол санаачилгууд (мөр бүрээр)'
                      : 'Key Initiatives (one per line)'}
                  </label>
                  <textarea
                    rows={3}
                    value={pillar.deliverables.join('\n')}
                    onChange={(e) =>
                      updatePillar(idx, {
                        deliverables: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className={ADMIN_TEXTAREA_CLASS}
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <label className={ADMIN_LABEL_CLASS}>
                      {mn ? 'Жилийн хуваарь' : 'Annual Cadence'}
                    </label>
                    <input
                      type="text"
                      value={pillar.annualCadence}
                      onChange={(e) =>
                        updatePillar(idx, { annualCadence: e.target.value })
                      }
                      className={ADMIN_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={ADMIN_LABEL_CLASS}>
                      {mn ? 'Зургийн зам (заавал биш)' : 'Optional Image Path'}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={pillar.image ?? ''}
                        onChange={(e) =>
                          updatePillar(idx, {
                            image: e.target.value || undefined,
                          })
                        }
                        className={ADMIN_INPUT_CLASS}
                      />
                      <select
                        aria-label="Preset pillar image"
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            updatePillar(idx, { image: e.target.value });
                          }
                        }}
                        className="px-2 py-2 text-xs bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-200 max-w-[120px]"
                      >
                        <option value="">Presets...</option>
                        {IMAGE_PRESET_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

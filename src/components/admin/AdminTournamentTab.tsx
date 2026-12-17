import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import type {
  Language,
  SiteContentBundle,
  TournamentProject,
  TournamentStage,
} from '../../types';
import {
  ADMIN_CARD_CLASS,
  ADMIN_DANGER_BTN_CLASS,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SECONDARY_BTN_CLASS,
  ADMIN_SUBCARD_CLASS,
  ADMIN_TEXTAREA_CLASS,
  moveArrayItem,
} from './adminStyles';

interface AdminTournamentTabProps {
  editLang: Language;
  draft: SiteContentBundle;
  allAvailableProjects: TournamentProject[];
  onChange: (next: SiteContentBundle) => void;
}

export function AdminTournamentTab({
  editLang,
  draft,
  allAvailableProjects,
  onChange,
}: AdminTournamentTabProps) {
  const mn = editLang === 'mn';

  function updateTournament<K extends keyof SiteContentBundle['tournament']>(
    field: K,
    value: SiteContentBundle['tournament'][K]
  ) {
    onChange({
      ...draft,
      tournament: {
        ...draft.tournament,
        [field]: value,
      },
    });
  }

  function updateStage(idx: number, patch: Partial<TournamentStage>) {
    const next = [...draft.tournamentStages];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...draft, tournamentStages: next });
  }

  function handleAddStage() {
    const stepNum = String(draft.tournamentStages.length + 1).padStart(2, '0');
    const newStage: TournamentStage = {
      step: stepNum,
      title: mn ? 'Шинэ үе шат' : 'New Tournament Stage',
      timeline: mn ? '7 хоног' : 'Weeks 12–14',
      description: mn
        ? 'Энэ үе шатанд оюутны багууд юу хийх вэ?'
        : 'Describe what student teams build and present in this stage.',
    };
    onChange({
      ...draft,
      tournamentStages: [...draft.tournamentStages, newStage],
    });
  }

  // Merge curated draft projects + any live Firestore projects for featured selection
  const projectChoicesMap = new Map<string, TournamentProject>();
  for (const p of draft.projects) {
    projectChoicesMap.set(p.id, p);
  }
  for (const p of allAvailableProjects) {
    if (!projectChoicesMap.has(p.id)) {
      projectChoicesMap.set(p.id, p);
    }
  }
  const projectChoices = Array.from(projectChoicesMap.values());

  return (
    <div className="space-y-6">
      {/* Tournament Copy & Featured Spotlight */}
      <section className={ADMIN_CARD_CLASS}>
        <div>
          <h2 className="font-serif text-xl font-medium text-white">
            {mn ? 'Арилжааны тэмцээний мэдээлэл' : 'Trading Competition Overview'}
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            {mn
              ? 'Ахлах анги ба их сургуулийн арилжааны тэмцээний гарчиг, тайлбар болон ангиллын нэрийг засна.'
              : 'Configure Trading Competition copy, button labels, and High School / University division headings.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>Eyebrow</label>
            <input
              type="text"
              value={draft.tournament.eyebrow}
              onChange={(e) => updateTournament('eyebrow', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Онцлох жишээ төсөл' : 'Featured Spotlight Project'}
            </label>
            <select
              value={draft.tournament.featuredProjectId}
              onChange={(e) =>
                updateTournament('featuredProjectId', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            >
              {projectChoices.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title} ({p.founder})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Гол гарчиг' : 'Heading'}
          </label>
          <input
            type="text"
            value={draft.tournament.heading}
            onChange={(e) => updateTournament('heading', e.target.value)}
            className={ADMIN_INPUT_CLASS}
          />
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>
            {mn ? 'Тайлбар' : 'Body Copy'}
          </label>
          <textarea
            rows={3}
            value={draft.tournament.body}
            onChange={(e) => updateTournament('body', e.target.value)}
            className={ADMIN_TEXTAREA_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Гол товч' : 'Primary CTA Label'}
            </label>
            <input
              type="text"
              value={draft.tournament.cta}
              onChange={(e) => updateTournament('cta', e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Онцлох төслийн шошго' : 'Featured Label'}
            </label>
            <input
              type="text"
              value={draft.tournament.featuredLabel}
              onChange={(e) =>
                updateTournament('featuredLabel', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Лавлах нээх товч' : 'Directory Button Label'}
            </label>
            <input
              type="text"
              value={draft.tournament.openDirectory}
              onChange={(e) =>
                updateTournament('openDirectory', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Ахлах ангийн ангилал гарчиг' : 'High School Division Label'}
            </label>
            <input
              type="text"
              value={draft.tournament.conventionalLabel}
              onChange={(e) =>
                updateTournament('conventionalLabel', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Их сургуулийн ангилал гарчиг' : 'University Division Label'}
            </label>
            <input
              type="text"
              value={draft.tournament.reimaginedLabel}
              onChange={(e) =>
                updateTournament('reimaginedLabel', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={ADMIN_LABEL_CLASS}>
              {mn ? 'Төслийн лавлах дэд бичвэр' : 'Explore All Subtitle'}
            </label>
            <input
              type="text"
              value={draft.tournament.exploreAllSub}
              onChange={(e) =>
                updateTournament('exploreAllSub', e.target.value)
              }
              className={ADMIN_INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      {/* Tournament Stages CRUD */}
      <section className={ADMIN_CARD_CLASS}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-xl font-medium text-white">
              {mn
                ? `Арилжааны тэмцээний үе шатууд (${draft.tournamentStages.length})`
                : `Trading Competition Rounds (${draft.tournamentStages.length})`}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {mn
                ? 'Арилжааны тэмцээний үе шат, хугацаа болон тайлбарыг нэмж, засна.'
                : 'Add, reorder, edit, or delete rounds on the Trading Competition timeline.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddStage}
            className={ADMIN_SECONDARY_BTN_CLASS}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mn ? 'Үе шат нэмэх' : 'Add Stage'}</span>
          </button>
        </div>

        <div className="space-y-4">
          {draft.tournamentStages.map((stage, idx) => (
            <div key={`${stage.step}-${idx}`} className={ADMIN_SUBCARD_CLASS}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-zinc-400">
                  {stage.step} · {stage.timeline}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    aria-label="Move stage up"
                    onClick={() =>
                      onChange({
                        ...draft,
                        tournamentStages: moveArrayItem(
                          draft.tournamentStages,
                          idx,
                          -1
                        ),
                      })
                    }
                    className={ADMIN_SECONDARY_BTN_CLASS}
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === draft.tournamentStages.length - 1}
                    aria-label="Move stage down"
                    onClick={() =>
                      onChange({
                        ...draft,
                        tournamentStages: moveArrayItem(
                          draft.tournamentStages,
                          idx,
                          1
                        ),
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
                        tournamentStages: draft.tournamentStages.filter(
                          (_, i) => i !== idx
                        ),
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
                  <label className={ADMIN_LABEL_CLASS}>Step</label>
                  <input
                    type="text"
                    value={stage.step}
                    onChange={(e) => updateStage(idx, { step: e.target.value })}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-6">
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Үе шатны нэр' : 'Stage Title'}
                  </label>
                  <input
                    type="text"
                    value={stage.title}
                    onChange={(e) => updateStage(idx, { title: e.target.value })}
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className={ADMIN_LABEL_CLASS}>
                    {mn ? 'Хугацаа' : 'Timeline'}
                  </label>
                  <input
                    type="text"
                    value={stage.timeline}
                    onChange={(e) =>
                      updateStage(idx, { timeline: e.target.value })
                    }
                    className={ADMIN_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label className={ADMIN_LABEL_CLASS}>
                  {mn ? 'Тайлбар' : 'Description'}
                </label>
                <textarea
                  rows={2}
                  value={stage.description}
                  onChange={(e) =>
                    updateStage(idx, { description: e.target.value })
                  }
                  className={ADMIN_TEXTAREA_CLASS}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

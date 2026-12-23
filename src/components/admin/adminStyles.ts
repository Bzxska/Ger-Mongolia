import { ASSET_PATHS } from '../../data/seedData';
import type {
  EventCategory,
  Language,
  ProjectStage,
  Track,
  WorkshopLevel,
} from '../../types';

export const TRACK_OPTIONS: Track[] = [
  'Education & Youth Development',
  'Business & Economic Empowerment',
  'Policy, Governance & Civic Engagement',
  'Technology & Innovation',
];

export const STAGE_OPTIONS: ProjectStage[] = [
  'Idea & Prototype',
  'Running Pilot',
  'Active Organization',
];

export const EVENT_CATEGORY_OPTIONS: EventCategory[] = [
  'Speaker Series',
  'Workshops & Labs',
  'Competitions',
];

export const WORKSHOP_LEVEL_OPTIONS: WorkshopLevel[] = [
  'Beginner-friendly',
  'All Levels',
  'Intermediate',
];

export const IMAGE_PRESET_OPTIONS = [
  { label: 'Hero Hall (Default)', value: ASSET_PATHS.heroFoundry },
  { label: 'Education Spotlight', value: ASSET_PATHS.educationSpotlight },
  { label: 'Speaker Hall', value: ASSET_PATHS.speakerHall },
  { label: 'Engineering Lab', value: ASSET_PATHS.engineeringLab },
  { label: 'Workshop: Socratic Educator', value: ASSET_PATHS.workshopSocratic },
  { label: 'Workshop: Pitch Founder', value: ASSET_PATHS.workshopPitch },
  { label: 'Workshop: Sensor Engineer', value: ASSET_PATHS.workshopSensor },
  { label: 'Workshop: Software Mentor', value: ASSET_PATHS.workshopSoftware },
];

export const ADMIN_INPUT_CLASS =
  'w-full px-3 py-2 text-sm bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/50 transition-colors';

export const ADMIN_TEXTAREA_CLASS =
  'w-full px-3 py-2 text-sm bg-[#0f0f16] border border-white/15 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/50 transition-colors leading-relaxed';

export const ADMIN_LABEL_CLASS =
  'block text-xs font-medium text-zinc-300 mb-1.5';

export const ADMIN_CARD_CLASS = 'obsidian-surface rounded-2xl p-6 space-y-5';

export const ADMIN_SUBCARD_CLASS =
  'rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:p-5 space-y-4';

export const ADMIN_PRIMARY_BTN_CLASS =
  'inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-950 bg-white hover:bg-zinc-200 disabled:opacity-50 rounded-full transition-colors whitespace-nowrap cursor-pointer';

export const ADMIN_SECONDARY_BTN_CLASS =
  'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-white/[0.04] border border-white/15 hover:border-white/40 hover:bg-white/[0.08] disabled:opacity-50 rounded-full transition-colors whitespace-nowrap cursor-pointer';

export const ADMIN_DANGER_BTN_CLASS =
  'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-200 bg-rose-500/10 border border-rose-500/30 hover:bg-rose-500/20 disabled:opacity-50 rounded-full transition-colors whitespace-nowrap cursor-pointer';

export function makeSafeSlugId(prefix: string, existingIds: string[]): string {
  const existing = new Set(existingIds);
  let counter = 1;
  let candidate = `${prefix}-${Date.now().toString(36)}`;
  while (existing.has(candidate)) {
    counter += 1;
    candidate = `${prefix}-${Date.now().toString(36)}-${counter}`;
  }
  return candidate.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100);
}

export function moveArrayItem<T>(items: T[], fromIndex: number, delta: -1 | 1): T[] {
  const targetIndex = fromIndex + delta;
  if (targetIndex < 0 || targetIndex >= items.length) {
    return items;
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(targetIndex, 0, moved);
  return next;
}

export function downloadJsonFile(filename: string, data: unknown): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCsvFile(filename: string, rows: string[][]): void {
  const escapeCell = (val: string) => {
    const clean = String(val ?? '').replace(/"/g, '""');
    return `"${clean}"`;
  };
  const csv = rows.map((row) => row.map(escapeCell).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getAdminText(lang: Language) {
  return lang === 'mn'
    ? {
        eyebrow: 'Бүтэн удирдлагын самбар',
        title: 'Гэр Монголиа Админ Консол',
        subtitle:
          'Вэбсайтын бүх бичвэр, хөтөлбөр, тэмцээн, төсөл, эвент, хуваарь болон оролцогчдын бүртгэлийг эндээс удирдана.',
        editingLanguage: 'Засварлаж буй хэл:',
        unsavedChanges: 'Хадгалаагүй өөрчлөлт байна',
        allSaved: 'Бүх өөрчлөлт хадгалагдсан',
        savePublish: 'Хадгалах ба Нийтлэх',
        saving: 'Хадгалж байна...',
        discardDraft: 'Өөрчлөлтийг буцаах',
        resetDefaults: 'Анхны утга руу сэргээх',
        exportJson: 'JSON татах',
        viewSite: 'Сайтыг үзэх',
        syncedFirestore: 'Firestore-той шууд холбогдсон',
        localFallbackNotice:
          'Өөрчлөлтүүд энэ хөтөч дээр хадгалагдлаа. Бүх хэрэглэгчдэд шууд харагдуулахын тулд шинэчилсэн firestore.rules-ийг Firebase Console-доо deploy хийнэ үү.',
        tabs: {
          site: 'Сайт, Нүүр & Хөл',
          programs: 'Хөтөлбөр & Тулгуур',
          tournament: 'Арилжааны тэмцээн',
          projects: 'Төсөл & Өргөдөл',
          events: 'Эвент & Хуваарь',
          operations: 'Нөлөө & Захиргаа',
          assets: 'Дизайн & Эх файл',
        },
        gateSignInTitle: 'Админ удирдлагын хэсэгт нэвтрэх',
        gateSignInBody:
          'Вэбсайтын агуулга, эвент болон өргөдлүүдийг удирдахын тулд эрх бүхий Google бүртгэлээрээ нэвтэрнэ үү.',
        gateSignInBtn: 'Google-ээр нэвтрэх',
        gateDeniedTitle: 'Зөвхөн админ эрхээр хандана',
        gateDeniedBody:
          'Таны бүртгэл админ жагсаалтад бүртгэгдээгүй байна. Нүүр хуудас руу буцна уу эсвэл админ эрх бүхий бүртгэлээр нэвтэрнэ үү.',
        backHome: 'Нүүр хуудас руу буцах',
      }
    : {
        eyebrow: 'Full Site & Operations Console',
        title: 'Ger Mongolia Admin Console',
        subtitle:
          'Edit every page, program, tournament stage, curated project, live student pitch, schedule event, and administrative roster from one place.',
        editingLanguage: 'Editing language:',
        unsavedChanges: 'Unsaved changes',
        allSaved: 'Up to date',
        savePublish: 'Save & Publish',
        saving: 'Saving...',
        discardDraft: 'Discard Edits',
        resetDefaults: 'Reset Language Defaults',
        exportJson: 'Export JSON',
        viewSite: 'View Public Site',
        syncedFirestore: 'Synced live to Firestore',
        localFallbackNotice:
          'Changes saved in this browser. To publish globally to all visitors, deploy the updated firestore.rules file in your Firebase Console.',
        tabs: {
          site: 'Site, Hero & Footer',
          programs: 'Programs & Pillars',
          tournament: 'Trading Comp',
          projects: 'Projects & Pitches',
          events: 'Events & Schedule',
          operations: 'Impact & Admin Ops',
          assets: 'Assets & Brand Kit',
        },
        gateSignInTitle: 'Sign in to access Admin Console',
        gateSignInBody:
          'Sign in with an authorized organizer Google account to edit site pages, events, projects, and submissions.',
        gateSignInBtn: 'Sign in with Google',
        gateDeniedTitle: 'Organizer access required',
        gateDeniedBody:
          'Your signed-in account is not on the organizer roster. Return to the public site or switch to an authorized account.',
        backHome: 'Back to Home',
      };
}

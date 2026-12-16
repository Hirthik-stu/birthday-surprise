import { useEffect, useState } from 'react';
import {
  Eye,
  LogOut,
  RotateCcw,
  Save,
  Lock,
  Unlock,
  Mail,
  PartyPopper,
  Heart,
  CloudRain,
  Camera,
  Sparkles,
  Upload,
  Trash2,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import {
  defaultContent,
  useSiteContent,
  useSiteDataStatus,
  saveContent,
  resetContentToDefaults,
  retryCloudLoad,
  type SiteContent,
} from '../contentStore';
import {
  useSiteImages,
  setMemoryPhoto,
  setMemoryCaption,
  moveMemoryPhoto,
  setVisionBoardImage,
} from '../imageStore';

type SectionKey = 'login' | 'celebration' | 'loveLetter' | 'memories' | 'visionBoard' | 'apology';

const SECTIONS: {
  key: SectionKey;
  label: string;
  icon: typeof Lock;
  fields: { name: string; label: string; multiline?: boolean }[];
}[] = [
  {
    key: 'login',
    label: 'Login Screen',
    icon: Lock,
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'subheading', label: 'Subheading', multiline: true },
      { name: 'namePlaceholder', label: 'Name Placeholder' },
      { name: 'dobPlaceholder', label: 'DOB Placeholder' },
      { name: 'buttonLabel', label: 'Button Label' },
      { name: 'helper', label: 'Helper Text' },
    ],
  },
  {
    key: 'celebration',
    label: 'Celebration',
    icon: PartyPopper,
    fields: [
      { name: 'eyebrow', label: 'Eyebrow Text' },
      { name: 'titlePrefix', label: 'Title Prefix' },
      { name: 'titleSuffix', label: 'Title Suffix' },
      { name: 'message', label: 'Message', multiline: true },
    ],
  },
  {
    key: 'loveLetter',
    label: 'Love Letter',
    icon: Mail,
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'body', label: 'Letter Body', multiline: true },
      { name: 'signature', label: 'Signature' },
    ],
  },
  {
    key: 'memories',
    label: 'Memories Page',
    icon: Camera,
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'intro', label: 'Introductory Line', multiline: true },
    ],
  },
  {
    key: 'visionBoard',
    label: 'Vision Board Page',
    icon: Sparkles,
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'message', label: 'Personal Message', multiline: true },
    ],
  },
  {
    key: 'apology',
    label: 'Apology',
    icon: CloudRain,
    fields: [
      { name: 'heading', label: 'Heading' },
      { name: 'body', label: 'Apology Body', multiline: true },
      { name: 'signature', label: 'Signature' },
      { name: 'replayLabel', label: 'Replay Button Label' },
    ],
  },
];

interface AdminDashboardProps {
  onLogout: () => void;
  onPreview: () => void;
}

export default function AdminDashboard({ onLogout, onPreview }: AdminDashboardProps) {
  const saved = useSiteContent();
  const images = useSiteImages();
  const status = useSiteDataStatus();
  const [draft, setDraft] = useState<SiteContent>(saved);
  const [dirty, setDirty] = useState(false);
  const [savedFlash, setSavedFlash] = useState(false);
  const [imageActionError, setImageActionError] = useState<string | null>(null);
  const [imageActionBusy, setImageActionBusy] = useState(false);

  useEffect(() => {
    if (!dirty) setDraft(saved);
  }, [dirty, saved]);

  const runImageAction = async (action: () => Promise<void>) => {
    setImageActionError(null);
    setImageActionBusy(true);
    try {
      await action();
    } catch (error) {
      setImageActionError(
        error instanceof Error ? error.message : 'The image change could not be saved.'
      );
    } finally {
      setImageActionBusy(false);
    }
  };

  const update = <K extends SectionKey, F extends keyof SiteContent[K]>(
    section: K,
    field: F,
    value: string
  ) => {
    setDraft((d) => ({
      ...d,
      [section]: { ...d[section], [field]: value },
    }));
    setDirty(true);
  };

  const handleSave = async () => {
    try {
      await saveContent(draft);
      setDirty(false);
      setSavedFlash(true);
      window.setTimeout(() => setSavedFlash(false), 2200);
    } catch {
      setSavedFlash(false);
    }
  };

  const handleReset = async () => {
    try {
      await resetContentToDefaults();
      setDraft(JSON.parse(JSON.stringify(defaultContent)) as SiteContent);
      setDirty(false);
    } catch {
      setSavedFlash(false);
    }
  };

  return (
    <div className="min-h-screen bg-lavender-50 font-body text-ink-700">
      <header className="sticky top-0 z-20 border-b border-lavender-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-100">
              <Heart className="h-4 w-4 text-lavender-500" fill="currentColor" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-rosegold-600 leading-none">
                Admin Dashboard
              </p>
              <p className="mt-1 font-body text-[11px] uppercase tracking-widest text-ink-600">
                Content Studio
              </p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 rounded-full border border-lavender-300 bg-white px-4 py-2 font-body text-xs font-bold uppercase tracking-wider text-lavender-500 transition-all duration-300 hover:bg-lavender-100 active:scale-95"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center gap-3 justify-between animate-fade-in-up">
          <div>
            <h1 className="font-display text-2xl font-semibold text-rosegold-600">
              Edit Your Surprise
            </h1>
            <p className="mt-1 text-sm text-ink-600">
              Changes are saved to the shared site and appear across connected devices.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onPreview}
              className="flex items-center gap-2 rounded-full border border-lavender-300 bg-white px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-lavender-500 transition-all duration-300 hover:bg-lavender-100 active:scale-95"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview Birthday Website
            </button>
            <button
              onClick={handleSave}
              disabled={!dirty || status.saving || status.phase !== 'ready'}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 active:scale-95 ${
                dirty
                  ? 'bg-blush-500 shadow-lg shadow-blush-300/60 hover:brightness-110'
                  : 'cursor-not-allowed bg-lavender-300/60'
              }`}
            >
              {savedFlash ? <Unlock className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
              {status.saving ? 'Saving...' : savedFlash ? 'Saved!' : 'Save Changes'}
            </button>
          </div>
        </div>

        {(status.phase === 'fallback' ||
          status.loadError ||
          status.saveError ||
          status.realtimeError ||
          status.cacheError ||
          imageActionError ||
          imageActionBusy) && (
          <div
            role={imageActionBusy ? 'status' : 'alert'}
            className="mb-6 rounded-2xl border border-blush-200 bg-blush-50 px-5 py-4 text-sm text-ink-700"
          >
            {imageActionBusy && <p>Saving image changes...</p>}
            {status.phase === 'fallback' && (
              <p>
                Cloud content is unavailable. Showing the saved local fallback; changes cannot be
                synced until the connection is restored.
              </p>
            )}
            {status.loadError && <p>Cloud load: {status.loadError}</p>}
            {status.saveError && <p>Save: {status.saveError}</p>}
            {status.realtimeError && <p>Live updates: {status.realtimeError}</p>}
            {status.cacheError && <p>Local fallback cache: {status.cacheError}</p>}
            {imageActionError && <p>Image: {imageActionError}</p>}
            {status.phase === 'fallback' && (
              <button
                type="button"
                onClick={() => void retryCloudLoad()}
                className="mt-2 font-bold underline"
              >
                Retry cloud load
              </button>
            )}
          </div>
        )}

        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-blush-200 bg-blush-50 px-5 py-4 animate-fade-in-up">
          <Heart className="h-5 w-5 shrink-0 text-blush-500" fill="currentColor" />
          <p className="text-sm text-ink-600 leading-relaxed">
            Use <span className="font-bold text-blush-600">Preview Birthday Website</span> to see
            exactly what your girlfriend will see — no editing controls appear there.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.key}
                className="rounded-3xl border border-lavender-200 bg-white/80 p-6 shadow-md shadow-lavender-200/30 backdrop-blur-sm"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush-100">
                    <Icon className="h-4 w-4 text-blush-500" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-rosegold-600">
                    {section.label}
                  </h2>
                </div>
                <div className="space-y-4">
                  {section.fields.map((field) => {
                    const sectionDraft = draft[section.key] as unknown as Record<string, string>;
                    const value = sectionDraft[field.name];
                    const commonClass = `w-full rounded-2xl border border-lavender-200 bg-white px-4 py-2.5 font-body text-sm text-ink-700 outline-none transition-all duration-300 focus:border-blush-400 focus:ring-4 focus:ring-blush-200/60`;
                    return (
                      <label key={field.name} className="block">
                        <span className="mb-1.5 block font-body text-[11px] font-bold uppercase tracking-widest text-lavender-500">
                          {field.label}
                        </span>
                        {field.multiline ? (
                          <textarea
                            value={value}
                            rows={field.name === 'body' ? 8 : 3}
                            onChange={(e) =>
                              update(section.key, field.name as never, e.target.value)
                            }
                            className={commonClass}
                          />
                        ) : (
                          <input
                            value={value}
                            onChange={(e) =>
                              update(section.key, field.name as never, e.target.value)
                            }
                            className={commonClass}
                          />
                        )}
                      </label>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-10 rounded-3xl border border-lavender-200 bg-white/80 p-6 shadow-md shadow-lavender-200/30 backdrop-blur-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush-100">
              <Camera className="h-4 w-4 text-blush-500" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-rosegold-600">
                Memories Photographs
              </h2>
              <p className="text-xs text-ink-600">
                Upload, replace, remove, or rearrange up to four photos. Changes are saved
                instantly.
              </p>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {images.memories.map((photo, i) => (
              <div
                key={photo.id}
                className="rounded-2xl border border-lavender-200 bg-white p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-body text-[11px] font-bold uppercase tracking-widest text-lavender-500">
                    Photo {i + 1}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => void runImageAction(() => moveMemoryPhoto(i, -1))}
                      disabled={i === 0 || imageActionBusy || status.phase !== 'ready'}
                      aria-label="Move earlier"
                      className="rounded-full border border-lavender-200 p-1.5 text-lavender-500 transition-all duration-200 hover:bg-lavender-100 disabled:opacity-30"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => void runImageAction(() => moveMemoryPhoto(i, 1))}
                      disabled={
                        i === images.memories.length - 1 ||
                        imageActionBusy ||
                        status.phase !== 'ready'
                      }
                      aria-label="Move later"
                      className="rounded-full border border-lavender-200 p-1.5 text-lavender-500 transition-all duration-200 hover:bg-lavender-100 disabled:opacity-30"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {photo.src && (
                      <button
                        onClick={() => void runImageAction(() => setMemoryPhoto(i, null))}
                        disabled={imageActionBusy || status.phase !== 'ready'}
                        aria-label="Remove photo"
                        className="rounded-full border border-blush-200 p-1.5 text-blush-500 transition-all duration-200 hover:bg-blush-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <label className="group relative block cursor-pointer overflow-hidden rounded-xl bg-gradient-to-br from-blush-50 to-lavender-100">
                  {photo.src ? (
                    <img
                      src={photo.src}
                      alt={`Memory ${i + 1}`}
                      className="aspect-[4/5] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 text-blush-300">
                      <Upload className="h-7 w-7" />
                      <span className="font-body text-xs font-semibold uppercase tracking-widest">
                        Upload Photo
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute inset-0 cursor-pointer opacity-0"
                    disabled={imageActionBusy || status.phase !== 'ready'}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) void runImageAction(() => setMemoryPhoto(i, file));
                      e.target.value = '';
                    }}
                  />
                </label>
                <input
                  value={photo.caption}
                  onChange={(e) => setMemoryCaption(i, e.target.value)}
                  disabled={imageActionBusy || status.phase !== 'ready'}
                  placeholder="Caption (optional)"
                  className="mt-3 w-full rounded-xl border border-lavender-200 bg-white px-3.5 py-2 font-body text-sm text-ink-700 outline-none transition-all duration-300 focus:border-blush-400 focus:ring-4 focus:ring-blush-200/60"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-lavender-200 bg-white/80 p-6 shadow-md shadow-lavender-200/30 backdrop-blur-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blush-100">
              <Sparkles className="h-4 w-4 text-blush-500" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-rosegold-600">
                Vision Board Image
              </h2>
              <p className="text-xs text-ink-600">
                Shown at full quality, exactly as uploaded. Replace any time.
              </p>
            </div>
          </div>
          <div className="grid items-start gap-5 sm:grid-cols-2">
            <label className="group relative block cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-lavender-50 to-cream-100">
              {images.visionBoard.src ? (
                <img
                  src={images.visionBoard.src}
                  alt="Vision board preview"
                  className="h-auto max-h-72 w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 text-lavender-400">
                  <Upload className="h-7 w-7" />
                  <span className="font-body text-xs font-semibold uppercase tracking-widest">
                    Upload Vision Board
                  </span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 cursor-pointer opacity-0"
                disabled={imageActionBusy || status.phase !== 'ready'}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) void runImageAction(() => setVisionBoardImage(file));
                  e.target.value = '';
                }}
              />
            </label>
            <div className="flex flex-col gap-3">
              {images.visionBoard.src && (
                <>
                  <a
                    href={images.visionBoard.src}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-lavender-300 bg-white px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-lavender-500 transition-all duration-300 hover:bg-lavender-100 active:scale-95"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview Full Image
                  </a>
                  <button
                    onClick={() => void runImageAction(() => setVisionBoardImage(null))}
                    disabled={imageActionBusy || status.phase !== 'ready'}
                    className="flex items-center justify-center gap-2 rounded-full border border-blush-200 bg-white px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-blush-500 transition-all duration-300 hover:bg-blush-100 active:scale-95"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove Image
                  </button>
                </>
              )}
              <p className="text-xs leading-relaxed text-ink-600">
                The image keeps its original shape and quality — nothing is cropped. Upload the
                clearest version you have.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border border-rosegold-200 bg-rosegold-50 px-6 py-5">
          <p className="text-sm text-ink-600">
            Want a fresh start? This restores the original placeholder text everywhere.
          </p>
          <button
            onClick={handleReset}
            disabled={status.phase !== 'ready' || status.saving}
            className="flex shrink-0 items-center gap-2 rounded-full border border-rosegold-300 bg-white px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-rosegold-500 transition-all duration-300 hover:bg-rosegold-100 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All Content
          </button>
        </div>
      </main>
    </div>
  );
}

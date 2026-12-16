import { useSyncExternalStore } from 'react';
import {
  IMAGE_BUCKET,
  isAdminUser,
  requireAdminUser,
  requireSupabaseClient,
  supabase,
  type Json,
} from './supabase';
import type { User } from '@supabase/supabase-js';

export interface LoginContent {
  heading: string;
  subheading: string;
  namePlaceholder: string;
  dobPlaceholder: string;
  buttonLabel: string;
  helper: string;
}

export interface CelebrationContent {
  eyebrow: string;
  titlePrefix: string;
  titleSuffix: string;
  message: string;
}

export interface LetterContent {
  heading: string;
  body: string;
  signature: string;
}

export interface ApologyContent extends LetterContent {
  replayLabel: string;
}

export interface MemoriesContent {
  heading: string;
  intro: string;
}

export interface VisionBoardContent {
  heading: string;
  message: string;
}

export interface SiteContent {
  login: LoginContent;
  celebration: CelebrationContent;
  loveLetter: LetterContent;
  memories: MemoriesContent;
  visionBoard: VisionBoardContent;
  apology: ApologyContent;
}

export interface MemoryPhoto {
  id: string;
  src: string | null;
  caption: string;
  storagePath?: string | null;
  bundled?: boolean;
}

export interface SiteImages {
  memories: MemoryPhoto[];
  visionBoard: { src: string | null; storagePath?: string | null; bundled?: boolean };
}

export interface SiteDataStatus {
  phase: 'loading' | 'ready' | 'fallback';
  loadError: string | null;
  saveError: string | null;
  cacheError: string | null;
  realtimeError: string | null;
  saving: boolean;
  hasCloudRow: boolean;
}

export const defaultContent: SiteContent = {
  login: {
    heading: 'A Little Something Awaits You',
    subheading:
      'Tonight is entirely yours. Tell me who you are, beautiful, and let the curtain rise on your surprise.',
    namePlaceholder: 'Isabella',
    dobPlaceholder: 'June 12',
    buttonLabel: 'Unlock Your Surprise',
    helper: 'Psst… you already know the answer. Just be you.',
  },
  celebration: {
    eyebrow: 'Happy Birthday',
    titlePrefix: '',
    titleSuffix: '',
    message: 'The world got brighter the day you arrived — today we celebrate you.',
  },
  loveLetter: {
    heading: 'A Letter, From My Heart to Yours',
    body: `My dearest Isabella,

Some feelings are too big for ordinary words, but I will try anyway. From the very first moment you smiled at me, my world quietly rearranged itself around you. You are the calm in my chaos, the laughter in my quietest days, and the first thought I greet every morning.

I love the way you hum when you cook, the way your nose crinkles when you laugh, and the way you make even a rainy Tuesday feel like a small adventure. Loving you is the easiest, truest thing I have ever done.

On your birthday, I wish you everything you have ever dreamed of — and then a little more. You deserve all of it, and so much more.

Happy birthday, my love.`,
    signature: 'Forever yours, Daniel',
  },
  memories: {
    heading: 'Our Little Memories',
    intro:
      'A few of the moments we have shared — each one a little piece of the happiness you bring into my life.',
  },
  visionBoard: {
    heading: 'Find Yourself in My 2026 Vision Board',
    message:
      'Every dream I have for 2026 has you in it. I wanted you to see the future I am building — because none of it means anything without you beside me.',
  },
  apology: {
    heading: 'I Am Sorry, From the Bottom of My Heart',
    body: `My love,

Before we celebrate, I want to be honest about something. I know I have not always been the partner you deserve. I know I have made mistakes, said the wrong things, and sometimes let you down when you needed me most.

I am sorry. Truly and completely. Not just for the big things, but for every small moment I caused you pain or doubt.

You mean more to me than I know how to say. If you will let me, I want to spend every day ahead showing you — not just telling you — how deeply you are loved.

You are my heart. Happy birthday, beautiful.`,
    signature: 'With all my love, always — Daniel',
    replayLabel: 'Relive the Magic',
  },
};

const defaultImages: SiteImages = {
  memories: Array.from({ length: 4 }, (_, i) => ({
    id: `memory-${i + 1}`,
    src: null,
    caption: '',
    storagePath: null,
    bundled: false,
  })),
  visionBoard: { src: null, storagePath: null, bundled: false },
};

const LEGACY_CONTENT_KEY = 'birthday-site-content-v1';
const LEGACY_IMAGES_KEY = 'birthday-site-images-v1';
const CLOUD_CACHE_KEY = 'birthday-site-cloud-cache-v1';
const OFFLINE_DRAFT_KEY = 'birthday-site-offline-draft-v1';
const ROW_ID = 'main';
const BUNDLED_BACKUP_URL = `${import.meta.env.BASE_URL}birthday-backup%20(1).json`;

interface StoredImages {
  memories: {
    id: string;
    storagePath: string | null;
    caption: string;
    bundled: boolean;
  }[];
  visionBoard: { storagePath: string | null; bundled: boolean };
}

type StoredSiteContent = SiteContent & { images: StoredImages };
type LoadedSiteData = { content: SiteContent; images: SiteImages };

let currentContent = defaultContent;
let currentImages = defaultImages;
let bundledSiteData: LoadedSiteData | null = null;
let currentStatus: SiteDataStatus = {
  phase: 'loading',
  loadError: null,
  saveError: null,
  cacheError: null,
  realtimeError: null,
  saving: false,
  hasCloudRow: false,
};
const listeners = new Set<() => void>();
let writeQueue: Promise<void> = Promise.resolve();
let loadAttempt = 0;
let imagesRevision = 0;

function notify() {
  listeners.forEach((listener) => listener());
}

function setStatus(patch: Partial<SiteDataStatus>) {
  currentStatus = { ...currentStatus, ...patch };
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSiteContent(): SiteContent {
  return useSyncExternalStore(subscribe, () => currentContent);
}

export function useSiteImages(): SiteImages {
  return useSyncExternalStore(subscribe, () => currentImages);
}

export function useSiteDataStatus(): SiteDataStatus {
  return useSyncExternalStore(subscribe, () => currentStatus);
}

export function getCurrentImages(): SiteImages {
  return currentImages;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseJson(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch (error) {
    console.error('Could not parse saved birthday-site data.', error);
    return null;
  }
}

function readLocalStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.error(`Could not read localStorage key "${key}".`, error);
    return null;
  }
}

function writeLocalStorage(key: string, value: string): string | null {
  try {
    localStorage.setItem(key, value);
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : 'Local browser storage is unavailable.';
  }
}

function removeSavedImagesField(value: Record<string, unknown>): Partial<SiteContent> {
  const content = { ...value };
  delete content.images;
  return content as Partial<SiteContent>;
}

function normalizeContent(value: unknown): SiteContent {
  const saved = isRecord(value) ? removeSavedImagesField(value) : {};
  return {
    login: { ...defaultContent.login, ...(isRecord(saved.login) ? saved.login : {}) },
    celebration: {
      ...defaultContent.celebration,
      ...(isRecord(saved.celebration) ? saved.celebration : {}),
    },
    loveLetter: {
      ...defaultContent.loveLetter,
      ...(isRecord(saved.loveLetter) ? saved.loveLetter : {}),
    },
    memories: { ...defaultContent.memories, ...(isRecord(saved.memories) ? saved.memories : {}) },
    visionBoard: {
      ...defaultContent.visionBoard,
      ...(isRecord(saved.visionBoard) ? saved.visionBoard : {}),
    },
    apology: { ...defaultContent.apology, ...(isRecord(saved.apology) ? saved.apology : {}) },
  };
}

function publicImageUrl(storagePath: string | null): string | null {
  if (!storagePath) return null;
  if (!supabase) return null;
  return supabase.storage.from(IMAGE_BUCKET).getPublicUrl(storagePath).data.publicUrl;
}

function normalizeStoredImages(value: unknown): SiteImages {
  const saved = isRecord(value) ? value : {};
  const savedMemories = Array.isArray(saved.memories) ? saved.memories : [];
  const memories = defaultImages.memories.map((fallback, index) => {
    const image = isRecord(savedMemories[index]) ? savedMemories[index] : {};
    const storagePath =
      typeof image.storagePath === 'string' ? image.storagePath : null;
    const bundled = image.bundled === true;
    const bundledImage = bundled
      ? bundledSiteData?.images.memories.find((photo) => photo.id === image.id) ??
        bundledSiteData?.images.memories[index]
      : undefined;
    return {
      id: typeof image.id === 'string' ? image.id : fallback.id,
      caption: typeof image.caption === 'string' ? image.caption : '',
      storagePath,
      bundled,
      src:
        storagePath !== null
          ? publicImageUrl(storagePath)
          : bundled
            ? bundledImage?.src ?? (typeof image.src === 'string' ? image.src : null)
            : typeof image.src === 'string'
              ? image.src
              : null,
    };
  });
  const visionBoard = isRecord(saved.visionBoard) ? saved.visionBoard : {};
  const visionBoardPath =
    typeof visionBoard.storagePath === 'string' ? visionBoard.storagePath : null;
  const bundledVisionBoard = visionBoard.bundled === true;
  return {
    memories,
    visionBoard: {
      storagePath: visionBoardPath,
      bundled: bundledVisionBoard,
      src:
        visionBoardPath !== null
          ? publicImageUrl(visionBoardPath)
          : bundledVisionBoard
            ? bundledSiteData?.images.visionBoard.src ??
              (typeof visionBoard.src === 'string' ? visionBoard.src : null)
            : typeof visionBoard.src === 'string'
              ? visionBoard.src
              : null,
    },
  };
}

function serializeSiteData(content: SiteContent, images: SiteImages): StoredSiteContent {
  return {
    ...content,
    images: {
      memories: images.memories.map(({ id, storagePath, caption, bundled }) => ({
        id,
        storagePath: storagePath ?? null,
        caption,
        bundled: bundled === true,
      })),
      visionBoard: {
        storagePath: images.visionBoard.storagePath ?? null,
        bundled: images.visionBoard.bundled === true,
      },
    },
  };
}

function toJson(value: StoredSiteContent): Json {
  return JSON.parse(JSON.stringify(value)) as Json;
}

function applySiteData(content: SiteContent, images: SiteImages) {
  currentContent = content;
  currentImages = images;
  imagesRevision += 1;
  notify();
}

function decodeStoredDocument(value: unknown): { content: SiteContent; images: SiteImages } {
  const stored = isRecord(value) ? value : {};
  return {
    content: normalizeContent(stored),
    images: normalizeStoredImages(stored.images),
  };
}

function loadLegacyFallback(): { content: SiteContent; images: SiteImages } {
  const legacyContent = parseJson(readLocalStorage(LEGACY_CONTENT_KEY));
  const legacyImages = parseJson(readLocalStorage(LEGACY_IMAGES_KEY));
  const savedImages = isRecord(legacyImages) ? legacyImages : {};
  const memories = Array.isArray(savedImages.memories) ? savedImages.memories : [];
  const parsedImages: SiteImages = {
    memories: defaultImages.memories.map((fallback, index) => {
      const image = isRecord(memories[index]) ? memories[index] : {};
      return {
        id: typeof image.id === 'string' ? image.id : fallback.id,
        src: typeof image.src === 'string' ? image.src : null,
        caption: typeof image.caption === 'string' ? image.caption : '',
        storagePath: null,
      };
    }),
    visionBoard: {
      src:
        isRecord(savedImages.visionBoard) && typeof savedImages.visionBoard.src === 'string'
          ? savedImages.visionBoard.src
          : null,
      storagePath: null,
    },
  };
  return { content: normalizeContent(legacyContent), images: parsedImages };
}

function loadLocalFallback(): { content: SiteContent; images: SiteImages } {
  const offlineDraft = parseJson(readLocalStorage(OFFLINE_DRAFT_KEY));
  if (isRecord(offlineDraft)) return decodeStoredDocument(offlineDraft);

  const cache = parseJson(readLocalStorage(CLOUD_CACHE_KEY));
  if (isRecord(cache)) return decodeStoredDocument(cache);

  return loadLegacyFallback();
}

function cacheCloudSnapshot(content: SiteContent, images: SiteImages) {
  const cacheError = writeLocalStorage(
    CLOUD_CACHE_KEY,
    JSON.stringify(serializeSiteData(content, images))
  );
  setStatus({ cacheError });
}

async function fetchCloudSnapshot(): Promise<{ content: SiteContent; images: SiteImages } | null> {
  const { data, error } = await requireSupabaseClient()
    .from('birthday_site_content')
    .select('content')
    .eq('id', ROW_ID)
    .maybeSingle();
  if (error) throw error;

  return data ? decodeStoredDocument(data.content) : null;
}

function parseBackupField(value: unknown, field: string): unknown {
  if (typeof value !== 'string') {
    throw new Error(`The birthday backup "${field}" field must be a JSON string.`);
  }
  try {
    return JSON.parse(value) as unknown;
  } catch {
    throw new Error(`Could not parse the birthday backup "${field}" field.`);
  }
}

async function fetchBundledSnapshot(): Promise<LoadedSiteData> {
  if (bundledSiteData) return bundledSiteData;

  const response = await fetch(BUNDLED_BACKUP_URL);
  if (!response.ok) {
    throw new Error(`Could not load the bundled birthday backup (HTTP ${response.status}).`);
  }

  const raw: unknown = await response.json();
  if (!isRecord(raw)) {
    throw new Error('The bundled birthday backup must contain a JSON object.');
  }

  const content = parseBackupField(raw.content, 'content');
  const backupImages = parseBackupField(raw.images, 'images');
  if (!isRecord(content) || !isRecord(backupImages)) {
    throw new Error('The bundled birthday backup content and images must be JSON objects.');
  }

  const memories = Array.isArray(backupImages.memories)
    ? backupImages.memories.map((photo) =>
        isRecord(photo) ? { ...photo, bundled: true } : photo
      )
    : [];
  const visionBoard = isRecord(backupImages.visionBoard)
    ? { ...backupImages.visionBoard, bundled: true }
    : backupImages.visionBoard;

  bundledSiteData = decodeStoredDocument({
    ...content,
    images: { ...backupImages, memories, visionBoard },
  });
  return bundledSiteData;
}

export async function initializeSiteData() {
  const attempt = ++loadAttempt;
  let bundledData: LoadedSiteData | null = null;
  let bundledError: unknown = null;
  try {
    bundledData = await fetchBundledSnapshot();
  } catch (error) {
    bundledError = error;
    console.error('Could not load the bundled birthday backup.', error);
  }
  if (attempt !== loadAttempt) return;

  if (!supabase) {
    const fallback = bundledData ?? loadLocalFallback();
    applySiteData(fallback.content, fallback.images);
    setStatus({
      phase: bundledData ? 'ready' : 'fallback',
      hasCloudRow: false,
      loadError:
        bundledData || !bundledError
          ? null
          : bundledError instanceof Error
            ? bundledError.message
            : 'Could not load the bundled birthday backup.',
      saveError: null,
    });
    return;
  }

  try {
    const cloudData = await fetchCloudSnapshot();
    if (attempt !== loadAttempt) return;

    if (!cloudData) {
      if (currentStatus.hasCloudRow) {
        throw new Error('The saved cloud content row is missing; the current copy was preserved.');
      }
      const fallback = bundledData ?? loadLocalFallback();
      applySiteData(fallback.content, fallback.images);
      setStatus({
        phase: bundledData ? 'ready' : 'fallback',
        hasCloudRow: false,
        loadError:
          bundledData || !bundledError
            ? null
            : bundledError instanceof Error
              ? bundledError.message
              : 'Could not load the bundled birthday backup.',
        saveError: null,
      });
      return;
    }

    applySiteData(cloudData.content, cloudData.images);
    setStatus({
      phase: 'ready',
      hasCloudRow: true,
      loadError: null,
      saveError: null,
    });
    cacheCloudSnapshot(cloudData.content, cloudData.images);
  } catch (error) {
    if (attempt !== loadAttempt) return;
    const message = error instanceof Error ? error.message : 'Could not load cloud content.';
    if (currentStatus.phase === 'loading') {
      const fallback = bundledData ?? loadLocalFallback();
      applySiteData(fallback.content, fallback.images);
      setStatus({ phase: 'fallback', hasCloudRow: false, loadError: message });
    } else {
      setStatus({ loadError: message });
    }
  }
}

export function subscribeToSiteDataRealtime() {
  const client = supabase;
  if (!client) return () => {};

  const channel = client
    .channel('birthday-site-content-main')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'birthday_site_content',
        filter: `id=eq.${ROW_ID}`,
      },
      () => {
        void initializeSiteData();
      }
    )
    .subscribe((status, error) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        setStatus({
          realtimeError: error?.message ?? 'Live updates are temporarily unavailable.',
        });
      } else if (status === 'SUBSCRIBED') {
        setStatus({ realtimeError: null });
      }
    });

  return () => {
    void client.removeChannel(channel);
  };
}

function queueWrite<T>(operation: () => Promise<T>): Promise<T> {
  const queued = writeQueue.then(operation);
  writeQueue = queued.then(
    () => undefined,
    () => undefined
  );
  return queued;
}

async function persistDocument(content: SiteContent, images: SiteImages) {
  const imageRevisionAtStart = imagesRevision;
  const json = toJson(serializeSiteData(content, images));
  setStatus({ saving: true, saveError: null });

  try {
    const client = requireSupabaseClient();
    await requireAdminUser();
    if (currentStatus.phase !== 'ready') {
      throw new Error('Cloud content is not available. Changes have not been synced.');
    }

    if (currentStatus.hasCloudRow) {
      const { data, error } = await client
        .from('birthday_site_content')
        .update({ content: json })
        .eq('id', ROW_ID)
        .select('id')
        .maybeSingle();
      if (error) throw error;
      if (!data) {
        throw new Error('Cloud content was not updated. Check admin write permissions.');
      }
    } else {
      const { error } = await client
        .from('birthday_site_content')
        .insert({ id: ROW_ID, content: json });
      if (error) throw error;
    }

    currentContent = content;
    if (imagesRevision === imageRevisionAtStart) currentImages = images;
    notify();
    setStatus({ hasCloudRow: true });
    cacheCloudSnapshot(content, images);
    return;
  } catch (error) {
    const offlineDraftError = writeLocalStorage(
      OFFLINE_DRAFT_KEY,
      JSON.stringify(serializeSiteData(content, images))
    );
    const message = error instanceof Error ? error.message : 'Could not save cloud content.';
    setStatus({
      saveError:
        offlineDraftError === null
          ? `${message} An offline draft was kept on this device.`
          : `${message} The offline draft could not be cached: ${offlineDraftError}`,
    });
    throw error;
  } finally {
    setStatus({ saving: false });
  }
}

export function saveContent(next: SiteContent): Promise<void> {
  return queueWrite(() => persistDocument(next, currentImages));
}

export function resetContentToDefaults(): Promise<void> {
  return saveContent(defaultContent);
}

export function saveImages(update: (images: SiteImages) => SiteImages): Promise<void> {
  return queueWrite(() => persistDocument(currentContent, update(currentImages)));
}

export function updateImagesLocally(next: SiteImages) {
  currentImages = next;
  imagesRevision += 1;
  notify();
}

export async function retryCloudLoad() {
  await initializeSiteData();
}

export async function verifyAdminWriteAccess(): Promise<User> {
  const user = await requireAdminUser();
  if (!isAdminUser(user)) throw new Error('Admin access is required.');
  return user;
}

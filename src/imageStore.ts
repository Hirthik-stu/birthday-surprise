import { useSyncExternalStore } from 'react';

export interface MemoryPhoto {
  id: string;
  src: string | null;
  caption: string;
}

export interface SiteImages {
  memories: MemoryPhoto[];
  visionBoard: { src: string | null };
}

const MAX_PHOTOS = 4;

const defaultImages: SiteImages = {
  memories: Array.from({ length: MAX_PHOTOS }, (_, i) => ({
    id: `memory-${i + 1}`,
    src: null,
    caption: '',
  })),
  visionBoard: { src: null },
};

const STORAGE_KEY = 'birthday-site-images-v1';

function loadImages(): SiteImages {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(defaultImages));
    const saved = JSON.parse(raw) as Partial<SiteImages>;
    const memories = Array.from({ length: MAX_PHOTOS }, (_, i) => {
      const existing = saved.memories?.[i];
      return {
        id: existing?.id ?? `memory-${i + 1}`,
        src: existing?.src ?? null,
        caption: existing?.caption ?? '',
      };
    });
    return {
      memories,
      visionBoard: { src: saved.visionBoard?.src ?? null },
    };
  } catch {
    return JSON.parse(JSON.stringify(defaultImages)) as SiteImages;
  }
}

let current: SiteImages = loadImages();
const listeners = new Set<() => void>();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSiteImages(): SiteImages {
  return useSyncExternalStore(subscribe, () => current);
}

export function setMemoryPhoto(index: number, src: string | null) {
  current = {
    ...current,
    memories: current.memories.map((p, i) => (i === index ? { ...p, src } : p)),
  };
  persist();
  listeners.forEach((l) => l());
}

export function setMemoryCaption(index: number, caption: string) {
  current = {
    ...current,
    memories: current.memories.map((p, i) => (i === index ? { ...p, caption } : p)),
  };
  persist();
  listeners.forEach((l) => l());
}

export function moveMemoryPhoto(index: number, direction: -1 | 1) {
  const target = index + direction;
  if (target < 0 || target >= current.memories.length) return;
  const next = [...current.memories];
  [next[index], next[target]] = [next[target], next[index]];
  current = { ...current, memories: next };
  persist();
  listeners.forEach((l) => l());
}

export function setVisionBoardImage(src: string | null) {
  current = { ...current, visionBoard: { src } };
  persist();
  listeners.forEach((l) => l());
}

export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

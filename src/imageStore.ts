import {
  getCurrentImages,
  saveImages,
  updateImagesLocally,
  verifyAdminWriteAccess,
  type SiteImages,
} from './contentStore';
import { IMAGE_BUCKET, requireSupabaseClient } from './supabase';

export { useSiteImages, type MemoryPhoto, type SiteImages } from './contentStore';

let captionSaveTimer: number | undefined;

function cancelPendingCaptionSave() {
  if (captionSaveTimer !== undefined) {
    window.clearTimeout(captionSaveTimer);
    captionSaveTimer = undefined;
  }
}

function makeStoragePath(category: 'memories' | 'vision-board', file: File): string {
  const extension = file.name.match(/\.[a-zA-Z0-9]{1,8}$/)?.[0].toLowerCase() ?? '';
  return `${category}/${crypto.randomUUID()}${extension}`;
}

async function uploadImage(category: 'memories' | 'vision-board', file: File): Promise<string> {
  const client = requireSupabaseClient();
  await verifyAdminWriteAccess();
  if (!file.type.startsWith('image/')) {
    throw new Error('Choose a valid image file.');
  }

  const path = makeStoragePath(category, file);
  const { error } = await client.storage.from(IMAGE_BUCKET).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw error;
  return path;
}

export async function setMemoryPhoto(index: number, file: File | null): Promise<void> {
  cancelPendingCaptionSave();
  const selectedPhoto = getCurrentImages().memories[index];
  if (!selectedPhoto) {
    throw new Error('The selected memory photo slot is unavailable.');
  }

  const path = file ? await uploadImage('memories', file) : null;
  const src = path
    ? requireSupabaseClient().storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl
    : null;
  await saveImages((images) => {
    const currentIndex = images.memories.findIndex((photo) => photo.id === selectedPhoto.id);
    if (currentIndex < 0) {
      throw new Error('The selected memory photo slot changed before the upload finished.');
    }
    return {
      ...images,
      memories: images.memories.map((photo, i) =>
        i === currentIndex ? { ...photo, src, storagePath: path, bundled: false } : photo
      ),
    };
  });
}

export function setMemoryCaption(index: number, caption: string): void {
  const images = getCurrentImages();
  const next: SiteImages = {
    ...images,
    memories: images.memories.map((photo, i) => (i === index ? { ...photo, caption } : photo)),
  };
  updateImagesLocally(next);
  cancelPendingCaptionSave();
  const photoId = images.memories[index]?.id;
  captionSaveTimer = window.setTimeout(() => {
    captionSaveTimer = undefined;
    if (!photoId) return;
    void saveImages((latest) => ({
      ...latest,
      memories: latest.memories.map((photo) =>
        photo.id === photoId ? { ...photo, caption } : photo
      ),
    })).catch(() => undefined);
  }, 400);
}

export async function moveMemoryPhoto(index: number, direction: -1 | 1): Promise<void> {
  cancelPendingCaptionSave();
  const images = getCurrentImages();
  const selectedPhoto = images.memories[index];
  if (!selectedPhoto) {
    return;
  }
  const optimisticTarget = index + direction;
  if (optimisticTarget < 0 || optimisticTarget >= images.memories.length) return;
  await saveImages((latest) => {
    const currentIndex = latest.memories.findIndex((photo) => photo.id === selectedPhoto.id);
    const target = currentIndex + direction;
    if (currentIndex < 0 || target < 0 || target >= latest.memories.length) return latest;
    const memories = [...latest.memories];
    [memories[currentIndex], memories[target]] = [memories[target], memories[currentIndex]];
    return { ...latest, memories };
  });
}

export async function setVisionBoardImage(file: File | null): Promise<void> {
  cancelPendingCaptionSave();
  const path = file ? await uploadImage('vision-board', file) : null;
  const src = path
    ? requireSupabaseClient().storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl
    : null;
  await saveImages((images) => ({
    ...images,
    visionBoard: { storagePath: path, src, bundled: false },
  }));
}

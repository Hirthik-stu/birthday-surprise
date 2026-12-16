import { useSyncExternalStore } from 'react';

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

const STORAGE_KEY = 'birthday-site-content-v1';

function loadContent(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultContent;
    const saved = JSON.parse(raw) as Partial<SiteContent>;
    return {
      login: { ...defaultContent.login, ...saved.login },
      celebration: { ...defaultContent.celebration, ...saved.celebration },
      loveLetter: { ...defaultContent.loveLetter, ...saved.loveLetter },
      memories: { ...defaultContent.memories, ...saved.memories },
      visionBoard: { ...defaultContent.visionBoard, ...saved.visionBoard },
      apology: { ...defaultContent.apology, ...saved.apology },
    };
  } catch {
    return defaultContent;
  }
}

let current: SiteContent = loadContent();
const listeners = new Set<() => void>();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSiteContent(): SiteContent {
  return useSyncExternalStore(subscribe, () => current);
}

export function saveContent(next: SiteContent) {
  current = {
    login: { ...next.login },
    celebration: { ...next.celebration },
    loveLetter: { ...next.loveLetter },
    memories: { ...next.memories },
    visionBoard: { ...next.visionBoard },
    apology: { ...next.apology },
  };
  persist();
  listeners.forEach((l) => l());
}

export function resetContentToDefaults() {
  current = JSON.parse(JSON.stringify(defaultContent)) as SiteContent;
  persist();
  listeners.forEach((l) => l());
}

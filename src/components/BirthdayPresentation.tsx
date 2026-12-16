import { useEffect, useRef, useState } from 'react';
import LoginScreen from './LoginScreen';
import CelebrationScreen from './CelebrationScreen';
import LetterScreen from './LetterScreen';
import MemoriesScreen from './MemoriesScreen';
import VisionBoardScreen from './VisionBoardScreen';
import ApologyScreen from './ApologyScreen';

type Stage = 'login' | 'celebration' | 'loveLetter' | 'memories' | 'visionBoard' | 'apology';

interface BirthdayPresentationProps {
  onAdmin?: () => void;
  content: {
    login: Parameters<typeof LoginScreen>[0]['content'];
    celebration: Parameters<typeof CelebrationScreen>[0]['content'];
    loveLetter: { heading: string; body: string; signature: string };
    memories: { heading: string; intro: string };
    visionBoard: { heading: string; message: string };
    apology: { heading: string; body: string; signature: string; replayLabel: string };
  };
  images: {
    memories: { src: string | null; caption: string }[];
    visionBoard: { src: string | null };
  };
}

export default function BirthdayPresentation({
  content,
  images,
  onAdmin,
}: BirthdayPresentationProps) {
  const [stage, setStage] = useState<Stage>('login');
  const [name, setName] = useState('');
  const [celebrationFading, setCelebrationFading] = useState(false);
  const fadeTimer = useRef<number | undefined>(undefined);
  const nextTimer = useRef<number | undefined>(undefined);

  const clearTimers = () => {
    window.clearTimeout(fadeTimer.current);
    window.clearTimeout(nextTimer.current);
  };

  useEffect(() => {
    if (stage !== 'celebration') return;
    setCelebrationFading(false);
    fadeTimer.current = window.setTimeout(() => setCelebrationFading(true), 3000);
    nextTimer.current = window.setTimeout(() => setStage('loveLetter'), 4100);
    return clearTimers;
  }, [stage]);

  useEffect(() => clearTimers, []);

  const handleUnlock = (unlockedName: string) => {
    setName(unlockedName);
    setStage('celebration');
  };

  const handleReplay = () => {
    clearTimers();
    setStage('login');
  };

  const scrollToTop = () => window.scrollTo({ top: 0 });

  return (
    <div className="font-body">
      {stage === 'login' && (
        <LoginScreen content={content.login} onUnlock={handleUnlock} onAdmin={onAdmin} />
      )}

      {stage === 'celebration' && (
        <CelebrationScreen name={name} content={content.celebration} fading={celebrationFading} />
      )}

      {stage === 'loveLetter' && (
        <div className="animate-fade-in" onAnimationEnd={scrollToTop}>
          <LetterScreen
            heading={content.loveLetter.heading}
            body={content.loveLetter.body}
            signature={content.loveLetter.signature}
            continueLabel="There Is More"
            onContinue={() => setStage('memories')}
          />
        </div>
      )}

      {stage === 'memories' && (
        <div className="animate-fade-in" onAnimationEnd={scrollToTop}>
          <MemoriesScreen
            heading={content.memories.heading}
            intro={content.memories.intro}
            photos={images.memories}
            continueLabel="Now, Look Ahead With Me"
            onContinue={() => setStage('visionBoard')}
          />
        </div>
      )}

      {stage === 'visionBoard' && (
        <div className="animate-fade-in" onAnimationEnd={scrollToTop}>
          <VisionBoardScreen
            heading={content.visionBoard.heading}
            message={content.visionBoard.message}
            imageSrc={images.visionBoard.src}
            continueLabel="One Last Thing"
            onContinue={() => setStage('apology')}
          />
        </div>
      )}

      {stage === 'apology' && (
        <div className="animate-fade-in" onAnimationEnd={scrollToTop}>
          <ApologyScreen
            heading={content.apology.heading}
            body={content.apology.body}
            signature={content.apology.signature}
            replayLabel={content.apology.replayLabel}
            onReplay={handleReplay}
          />
        </div>
      )}
    </div>
  );
}

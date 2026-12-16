import { useState } from 'react';
import AdminLoginScreen from './components/AdminLoginScreen';
import AdminDashboard from './components/AdminDashboard';
import BirthdayPresentation from './components/BirthdayPresentation';
import { useSiteContent } from './contentStore';
import { useSiteImages } from './imageStore';

type Mode =
  | { kind: 'viewer' }
  | { kind: 'adminLogin' }
  | { kind: 'adminDashboard' }
  | { kind: 'preview' };

export default function App() {
  const [mode, setMode] = useState<Mode>({ kind: 'viewer' });
  const content = useSiteContent();
  const images = useSiteImages();

  // Admin can be reached from the viewer login via a discreet entry point.
  const viewerToAdmin = () => setMode({ kind: 'adminLogin' });

  const exitPreview = () => setMode({ kind: 'adminDashboard' });

  return (
    <div>
      {mode.kind === 'viewer' && (
        <BirthdayPresentation content={content} images={images} onAdmin={viewerToAdmin} />
      )}

      {mode.kind === 'adminLogin' && (
        <AdminLoginScreen onLogin={() => setMode({ kind: 'adminDashboard' })} />
      )}

      {mode.kind === 'adminDashboard' && (
        <AdminDashboard
          onLogout={() => setMode({ kind: 'viewer' })}
          onPreview={() => setMode({ kind: 'preview' })}
        />
      )}

      {mode.kind === 'preview' && (
        <div>
          <BirthdayPresentation content={content} images={images} />
          <button
            onClick={exitPreview}
            className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-lavender-500 px-5 py-2.5 font-body text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-lavender-300/60 transition-all duration-300 hover:brightness-110 active:scale-95"
          >
            Exit Preview
          </button>
        </div>
      )}
    </div>
  );
}

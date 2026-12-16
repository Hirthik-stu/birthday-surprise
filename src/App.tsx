import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import AdminLoginScreen from './components/AdminLoginScreen';
import AdminDashboard from './components/AdminDashboard';
import BirthdayPresentation from './components/BirthdayPresentation';
import {
  initializeSiteData,
  subscribeToSiteDataRealtime,
  useSiteContent,
  useSiteDataStatus,
} from './contentStore';
import { useSiteImages } from './imageStore';
import { isAdminUser, supabase } from './supabase';

type Mode =
  | { kind: 'viewer' }
  | { kind: 'adminLogin' }
  | { kind: 'adminDashboard' }
  | { kind: 'preview' };

export default function App() {
  const [mode, setMode] = useState<Mode>({ kind: 'viewer' });
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const content = useSiteContent();
  const images = useSiteImages();
  const status = useSiteDataStatus();

  useEffect(() => {
    void initializeSiteData();
    const unsubscribeRealtime = subscribeToSiteDataRealtime();
    return unsubscribeRealtime;
  }, []);

  useEffect(() => {
    let active = true;
    const client = supabase;
    if (!client) return;

    void client.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) throw error;
        if (active) setAdminUser(data.session?.user ?? null);
      })
      .catch((error: unknown) => {
        console.error('Could not restore the Supabase session.', error);
        setAuthError('Could not restore the admin session. Please sign in again.');
      });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      setAdminUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (mode.kind === 'adminDashboard' && !isAdminUser(adminUser)) {
      setMode({ kind: 'viewer' });
    }
  }, [adminUser, mode.kind]);

  // Admin can be reached from the viewer login via a discreet entry point.
  const viewerToAdmin = () => setMode({ kind: 'adminLogin' });

  const exitPreview = () => setMode({ kind: 'adminDashboard' });
  const handleLogout = async () => {
    if (!supabase) {
      setAuthError('Supabase is not configured. Sign-out is unavailable until it is configured.');
      return;
    }

    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Could not sign out the admin session.', error);
      setAuthError('Could not sign out. Please try again.');
      return;
    }
    setAuthError(null);
    setAdminUser(null);
    setMode({ kind: 'viewer' });
  };

  if (status.phase === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-lavender-50 font-body text-lavender-600">
        <p role="status" className="animate-pulse">
          Loading the birthday surprise...
        </p>
      </div>
    );
  }

  return (
    <div>
      {(status.phase === 'fallback' ||
        status.loadError ||
        status.realtimeError) &&
        mode.kind !== 'adminDashboard' && (
        <p
          role="status"
          className="fixed inset-x-0 top-0 z-50 bg-blush-100 px-4 py-2 text-center text-xs text-ink-700"
        >
          {status.phase === 'fallback' || status.loadError
            ? 'Showing saved content because the shared site could not be reached.'
            : 'Live updates are temporarily unavailable.'}
        </p>
      )}
      {mode.kind === 'viewer' && (
        <BirthdayPresentation content={content} images={images} onAdmin={viewerToAdmin} />
      )}

      {mode.kind === 'adminLogin' && (
        <AdminLoginScreen
          onLogin={(user) => {
            setAdminUser(user);
            setAuthError(null);
            setMode({ kind: 'adminDashboard' });
          }}
        />
      )}

      {mode.kind === 'adminDashboard' && isAdminUser(adminUser) && (
        <>
          {authError && (
            <p role="alert" className="bg-blush-100 px-4 py-2 text-center text-sm text-ink-700">
              {authError}
            </p>
          )}
          <AdminDashboard
            onLogout={() => void handleLogout()}
            onPreview={() => setMode({ kind: 'preview' })}
          />
        </>
      )}

      {mode.kind === 'preview' && isAdminUser(adminUser) && (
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

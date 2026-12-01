import { useEffect, useRef, useState, type FormEvent, type SyntheticEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { CMSProvider, useCMS } from '../../context/CMSContext';

type Session = { user: string | null; needsSetup: boolean };
type AuthResponse = Partial<Session> & { error?: string };

async function authRequest(action: 'session' | 'setup' | 'login' | 'logout', data?: object) {
  const response = await fetch(`/__portfolio/auth/${action}`, action === 'session' ? { cache: 'no-store' } : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Portfolio-Action': action },
    body: data ? JSON.stringify(data) : undefined,
  });
  const result: AuthResponse | null = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error || 'Could not reach the admin sign-in service.');
  return { user: result.user ?? null, needsSetup: result.needsSetup ?? false };
}

function restoreFallbackImage(event: SyntheticEvent<HTMLImageElement>, fallback: string) {
  const image = event.currentTarget;
  if (image.getAttribute('src') !== fallback) image.src = fallback;
}

export function AdminAccess({ navigate }: { navigate: (path: string) => void }) {
  const { profile, contentLoading, contentError } = useCMS();
  const portrait = profile.secondaryPortraitUrl || '/aboutme.avif';
  const delegationPhoto = profile.heroBgImage || '/cover.avif';
  const [session, setSession] = useState<Session | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [serviceError, setServiceError] = useState('');
  const requestVersion = useRef(0);
  const changingSession = useRef(false);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      if (changingSession.current) return;
      const version = ++requestVersion.current;
      try {
        const result = await authRequest('session');
        if (!active || version !== requestVersion.current) return;
        setSession(result);
        setServiceError('');
      } catch (error) {
        if (active && version === requestVersion.current) {
          setServiceError(error instanceof Error ? error.message : 'Could not reach the admin service.');
        }
      }
    };
    void refresh();
    window.addEventListener('focus', refresh);
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'imran_admin_session_change') void refresh();
    };
    window.addEventListener('storage', onStorage);
    const timer = window.setInterval(refresh, 60_000);
    return () => {
      active = false;
      window.removeEventListener('focus', refresh);
      window.removeEventListener('storage', onStorage);
      window.clearInterval(timer);
    };
  }, []);

  async function changeSession(action: 'setup' | 'login' | 'logout') {
    if (changingSession.current) return;
    changingSession.current = true;
    ++requestVersion.current;
    setPending(true);
    setError('');
    setServiceError('');
    try {
      const result = await authRequest(action, action === 'logout' ? undefined : { username, password });
      setSession(result);
      setPassword('');
      setShowPassword(false);
      try {
        localStorage.setItem('imran_admin_session_change', crypto.randomUUID());
      } catch {
        // Other tabs will recheck when focused.
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not update your session.');
      if (action !== 'logout') {
        try {
          setSession(await authRequest('session'));
        } catch {
          // Keep the original sign-in error visible.
        }
      }
    } finally {
      changingSession.current = false;
      setPending(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!pending && session) void changeSession(session.needsSetup ? 'setup' : 'login');
  }

  if (session?.user) {
    const dashboard = <AdminDashboard navigate={navigate} username={session.user} logout={() => changeSession('logout')} logoutPending={pending} authError={error || serviceError} />;
    if (import.meta.env.DEV) return dashboard;
    if (contentLoading) return <p role="status" className="p-8">Loading portfolio content…</p>;
    if (contentError) return <p role="alert" className="p-8">Could not load portfolio storage. Refresh to try again.</p>;
    return <CMSProvider hostedDraft>{dashboard}</CMSProvider>;
  }

  return (
    <div className="grid min-h-screen bg-ivory-100 md:grid-cols-[1fr_1.1fr]">
      <div className="relative hidden min-h-[620px] overflow-hidden bg-forest-950 md:flex md:items-end">
        <img src={delegationPhoto} alt="" onError={event => restoreFallbackImage(event, '/cover.avif')} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/10" />
        <div className="relative w-full p-8 lg:p-12">
          <p className="font-serif text-4xl leading-tight text-ivory-100 lg:text-5xl">{profile.name}</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-sage-200 sm:text-base">
            Climate leadership, community action, and international policy.
          </p>
        </div>
      </div>
      <div className="flex flex-col px-6 py-7 sm:px-12 lg:px-16">
        <a href="/" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-forest-800 hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </a>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="mb-6 flex items-center gap-3 font-semibold text-forest-900">
            <img src={portrait} alt="" onError={event => restoreFallbackImage(event, '/aboutme.avif')} className="h-12 w-12 rounded-xl border border-ivory-400 object-cover object-[85%_50%] md:hidden" />
            <span aria-hidden="true" className="hidden h-10 w-10 place-items-center rounded-xl bg-forest-900 font-serif text-gold-300 md:grid">IH</span>
            Imran CMS
          </div>
          <h1 className="font-serif text-4xl text-forest-950 sm:text-5xl">
            {session?.needsSetup ? 'Create your admin account' : 'Sign in'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-600">
            {session?.needsSetup ? 'Choose the credentials you’ll use to manage this portfolio.' : 'Sign in to manage your portfolio content.'}
          </p>
          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block space-y-2 text-sm font-semibold text-forest-900">
              <span>Username</span>
              <input name="username" autoComplete="username" autoCapitalize="none" value={username} onChange={event => setUsername(event.target.value)}
                minLength={session?.needsSetup ? 3 : undefined} maxLength={64} required
                className="w-full rounded-xl border border-ivory-400 bg-white px-4 py-3 font-normal text-charcoal-800 focus:border-forest-700" />
            </label>
            <div className="space-y-2 text-sm font-semibold text-forest-900">
              <label htmlFor="admin-password">Password</label>
              <div className="relative">
                <input id="admin-password" name="password" type={showPassword ? 'text' : 'password'} autoComplete={session?.needsSetup ? 'new-password' : 'current-password'}
                  minLength={session?.needsSetup ? 12 : undefined} maxLength={256} required
                  value={password} onChange={event => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-ivory-400 bg-white px-4 py-3 pr-12 font-normal text-charcoal-800 focus:border-forest-700" />
                <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-1 right-1 grid w-10 place-items-center rounded-lg hover:bg-ivory-200">
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {session?.needsSetup && <p className="text-xs font-normal text-charcoal-600">Use at least 12 characters.</p>}
            </div>
            {(error || serviceError) && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error || serviceError}</p>}
            <button disabled={!session || pending}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-4 py-3 text-sm font-semibold text-white hover:bg-forest-900 disabled:opacity-50">
              {pending ? 'Please wait…' : session?.needsSetup ? 'Create account' : 'Sign in'} <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

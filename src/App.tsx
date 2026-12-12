import { useState, useEffect, useMemo } from 'react';
import { DeckData, CardEntry } from './types/schema';
import { Place, PlaceSource, describeSource, getPlaces, recordPlace, resolveCards, sourceOptions } from './utils/places';
import { getUserStudyPreferences, initializePersistenceEngine, TextSizePreference, getActiveUser, getUserLessonNotes } from './utils/userStorage';
import { getAllSRSData, isCardDue } from './utils/srs';
import { Home } from './components/Home';
import { TrackView } from './components/TrackView';
import { LearningTimeWidget } from './components/LearningTimeWidget';
import { Practice } from './components/Practice';
import { OverviewStats } from './components/OverviewStats';
import { DeckEditor } from './components/DeckEditor';
import { StudySession } from './components/StudySession';
import { Help } from './components/Help';
import { Settings } from './components/Settings';
import { UserSelector } from './components/UserSelector';
import { 
  Home as HomeIcon,
  WifiOff,
  Settings as SettingsIcon,
  Sparkles,
  Award
} from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type ActiveTab = 'dashboard' | 'practice' | 'overview' | 'editor' | 'study' | 'settings' | 'help';

export function App() {
  const [deck, setDeck] = useState<DeckData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');

  // The running study session, and the track opened from Home
  const [session, setSession] = useState<{ source: PlaceSource; cards: CardEntry[]; resume: Place | null } | null>(null);
  const [openTrack, setOpenTrack] = useState<string | null>(null);

  // Editor jump state
  const [editorUnitId, setEditorUnitId] = useState<string | undefined>();
  const [editorLessonId, setEditorLessonId] = useState<string | undefined>();

  // PWA Install Prompt State
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);

  // Theme & text size preferences
  const [themePreference, setThemePreference] = useState<'slate' | 'oled'>(
    () => getUserStudyPreferences().themePreference || 'slate'
  );
  const [textSizePreference, setTextSizePreference] = useState<TextSizePreference>(
    () => getUserStudyPreferences().textSizePreference || 'normal'
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-normal', 'text-scale-large', 'text-scale-xlarge');
    root.classList.add(`text-scale-${textSizePreference}`);
  }, [textSizePreference]);

  useEffect(() => {
    const updateThemeAndPrefs = () => {
      const prefs = getUserStudyPreferences();
      setThemePreference(prefs.themePreference || 'slate');
      setTextSizePreference(prefs.textSizePreference || 'normal');
    };
    window.addEventListener('greek_deck_user_change', updateThemeAndPrefs);
    window.addEventListener('greek_deck_prefs_change', updateThemeAndPrefs);
    return () => {
      window.removeEventListener('greek_deck_user_change', updateThemeAndPrefs);
      window.removeEventListener('greek_deck_prefs_change', updateThemeAndPrefs);
    };
  }, []);

  // History & browser/hardware back button handling:
  // Back from a study session goes to Home, not out of the app.
  useEffect(() => {
    if (!window.history.state || !window.history.state.tab) {
      window.history.replaceState({ tab: 'dashboard' }, '');
    }

    const handlePopState = (e: PopStateEvent) => {
      if (activeTab === 'study') {
        window.history.replaceState({ tab: 'dashboard' }, '');
        setOpenTrack(null);
        setActiveTab('dashboard');
        return;
      }
      const targetTab: ActiveTab = e.state?.tab || 'dashboard';
      setOpenTrack(e.state?.track ?? null);
      setActiveTab(targetTab === 'study' && !session ? 'dashboard' : targetTab);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab, session]);

  const navigateToTab = (tab: ActiveTab) => {
    if (tab === activeTab && !openTrack) return;
    window.history.pushState({ tab }, '');
    setOpenTrack(null);
    setActiveTab(tab);
  };

  const openTrackView = (groupId: string) => {
    window.history.pushState({ tab: 'dashboard', track: groupId }, '');
    setOpenTrack(groupId);
  };

  const handleBackToLanding = () => {
    if (window.history.state?.tab === 'study') {
      window.history.back();
    } else {
      setOpenTrack(null);
      setActiveTab('dashboard');
    }
  };

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const installedHandler = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    if (window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone) {
      setIsInstalled(true);
    }

    window.addEventListener('beforeinstallprompt', handler);
    window.addEventListener('appinstalled', installedHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
    }
    setInstallPrompt(null);
  };

  // Fetch Deck Data from API or offline fallback
  const fetchDeck = async (forceBust = false) => {
    setLoading(true);
    try {
      // First attempt local backend API
      const res = await fetch(`/api/deck${forceBust ? `?t=${Date.now()}` : ''}`, {
        cache: forceBust ? 'no-cache' : 'default',
      });
      if (res.ok) {
        const data = await res.json();
        setDeck(data);
        setIsOfflineMode(false);
        setLoading(false);
        return;
      }
    } catch {
      // Ignore and try static bundle fallback
    }

    // Offline / Exported Static PWA Fallback
    try {
      const baseUrl = import.meta.env.BASE_URL.endsWith('/')
        ? import.meta.env.BASE_URL
        : `${import.meta.env.BASE_URL}/`;
      const url = `${baseUrl}data/deck.json${forceBust ? `?t=${Date.now()}` : ''}`;
      const fallbackRes = await fetch(url, { cache: forceBust ? 'no-cache' : 'default' });
      if (fallbackRes.ok) {
        const data = await fallbackRes.json();
        setDeck(data);
        setIsOfflineMode(true);
      }
    } catch {
      console.error('Could not load deck data from API or static deck.json');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setLoading(true);
    if ('serviceWorker' in navigator) {
      try {
        const regs = await navigator.serviceWorker.getRegistrations();
        for (const reg of regs) {
          await reg.update();
        }
      } catch {
        // ignore
      }
    }
    await fetchDeck(true);
  };

  useEffect(() => {
    initializePersistenceEngine();
    fetchDeck();
  }, []);

  const handleSelectLessonFromDashboard = (unitId: string, lessonId: string) => {
    setEditorUnitId(unitId);
    setEditorLessonId(lessonId);
    navigateToTab('editor');
  };

  const handleStartStudy = (source: PlaceSource, resume?: Place) => {
    if (!deck) return;
    const cards = resolveCards(deck, source, getAllSRSData(getActiveUser().id));
    if (cards.length === 0) return;
    setSession({ source, cards, resume: resume ?? null });
    window.history.pushState({ tab: 'study' }, '');
    setActiveTab('study');
  };

  // Jump to the most recent place, or the first lesson for a new learner
  const resumeLatest = () => {
    if (!deck) return;
    const latest = getPlaces(deck, getActiveUser().id)[0];
    if (latest) handleStartStudy(latest.source, latest);
    else if (deck.units[0]) handleStartStudy({ kind: 'unit', unitId: deck.units[0].id });
  };

  const handleStudyProgress = (progress: Pick<Place, 'cardId' | 'position' | 'total' | 'finished'>) => {
    if (!session) return;
    const place: Place = { ...progress, source: session.source, updatedAt: new Date().toISOString() };
    recordPlace(place, getActiveUser().id);
    // Keeps the card if the session is remounted, e.g. after a visit to Settings
    setSession((current) => current && { ...current, resume: place });
  };

  const described = deck && session ? describeSource(deck, session.source) : null;
  const sessionOptions = session ? sourceOptions(session.source) : undefined;

  // User profile and SRS due count tracking
  const [activeUser, setActiveUser] = useState(getActiveUser());
  const [srsVersion, setSrsVersion] = useState(0);

  useEffect(() => {
    const handleUserOrProgressChange = () => {
      setActiveUser(getActiveUser());
      setSrsVersion((v) => v + 1);
    };
    window.addEventListener('greek_deck_user_change', handleUserOrProgressChange);
    window.addEventListener('greek_deck_progress_change', handleUserOrProgressChange);
    return () => {
      window.removeEventListener('greek_deck_user_change', handleUserOrProgressChange);
      window.removeEventListener('greek_deck_progress_change', handleUserOrProgressChange);
    };
  }, []);

  const dueCardsCount = useMemo(() => {
    if (!deck) return 0;
    const srsMap = getAllSRSData(activeUser.id);
    const allCards = deck.units.flatMap((u) => u.lessons.flatMap((l) => l.entries));
    return allCards.filter((c) => {
      const srs = srsMap[c.id];
      if (!srs) return true;
      if (srs.isLearned || srs.isExcluded) return false;
      return isCardDue(srs);
    }).length;
  }, [deck, activeUser.id, srsVersion]);

  // Global keyboard shortcuts for tab navigation (1: Home, 2: Practice, 3: Stats, 4: Editor, 5: Settings, ?: Help)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return;
      }
      if (activeTab === 'study') return;

      if (e.key === '1') {
        navigateToTab('dashboard');
      } else if (e.key === '2') {
        navigateToTab('practice');
      } else if (e.key === '3') {
        navigateToTab('overview');
      } else if (e.key === '4' && !isOfflineMode) {
        navigateToTab('editor');
      } else if (e.key === '5') {
        navigateToTab('settings');
      } else if (e.key === '?') {
        navigateToTab('help');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, isOfflineMode, openTrack]);

  return (
    <div className={`min-h-screen text-slate-100 flex flex-col w-full max-w-full overflow-x-hidden transition-colors duration-300 ${
      themePreference === 'oled' ? 'bg-black oled-theme' : 'bg-slate-950'
    }`}>
      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-50 bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 px-3 sm:px-6 lg:px-8 ${activeTab === 'study' ? 'py-1.5 sm:py-2' : 'py-2 sm:py-2.5'} w-full transition-all shadow-lg shadow-black/20`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {/* Logo / Brand */}
          <div 
            onClick={() => navigateToTab('dashboard')} 
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
            title="Go to Home (1)"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-md shadow-sky-500/25 group-hover:scale-105 group-hover:shadow-sky-500/40 transition-all">
              <span className="text-white font-serif font-black text-lg leading-none">Ω</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-white text-base tracking-tight group-hover:text-sky-300 transition-colors">
                  GreekDeck
                </span>
                <span className="hidden lg:inline text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-500/30">
                  A1 • A2
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden lg:block leading-none mt-0.5">
                Audio Engine & Flashcard System
              </p>
            </div>
          </div>

          {/* Center (Desktop): Segmented Navigation Pill Bar */}
          <nav className="hidden md:flex items-center bg-slate-900/90 border border-slate-800/90 p-1 rounded-2xl shadow-inner shadow-black/30">
            {/* Home */}
            <button
              onClick={() => navigateToTab('dashboard')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/30 border border-sky-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
              title="Home (1)"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>

            {/* Targeted Practice */}
            <button
              onClick={() => navigateToTab('practice')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 relative ${
                activeTab === 'practice'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/30 border border-sky-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
              title="Targeted SRS Practice (2)"
            >
              <Sparkles className={`w-3.5 h-3.5 ${activeTab === 'practice' ? 'text-amber-300' : 'text-amber-400'}`} />
              <span>Practice</span>
              {dueCardsCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-extrabold ml-0.5">
                  {dueCardsCount}
                </span>
              )}
            </button>

            {/* Stats & Overview */}
            <button
              onClick={() => navigateToTab('overview')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/30 border border-sky-400/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
              title="Deck Statistics & Audio Health (3)"
            >
              <Award className={`w-3.5 h-3.5 ${activeTab === 'overview' ? 'text-emerald-300' : 'text-emerald-400'}`} />
              <span>Stats</span>
            </button>
          </nav>

          {/* Right Header Controls: Study CTA, Offline Pill, User Selector, Settings, Help */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            {/* Offline Status Pill */}
            {isOfflineMode && (
              <span 
                className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-400 bg-teal-950/80 px-2.5 py-1 rounded-xl border border-teal-800"
                title="PWA Offline Mode Active"
              >
                <WifiOff className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Offline</span>
              </span>
            )}

            {/* Learner Profile Selector */}
            <UserSelector />

            {/* Settings Tab Button */}
            <button
              onClick={() => navigateToTab('settings')}
              className={`shrink-0 p-2 rounded-xl text-xs font-semibold transition-all border ${
                activeTab === 'settings'
                  ? 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-500/30'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white'
              }`}
              title="Settings & Audio Voices (5)"
            >
              <SettingsIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body Content */}
      <main className={`flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 lg:p-8 ${activeTab !== 'study' ? 'pb-24 md:pb-12' : 'pb-8'}`}>
        {loading && !deck ? (
          <div className="py-24 text-center space-y-3">
            <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm text-slate-400">Loading Greek Deck from YAML files...</p>
          </div>
        ) : !deck ? (
          <div className="py-20 text-center space-y-4 max-w-md mx-auto">
            <h2 className="text-xl font-bold text-white">No Deck Found</h2>
            <p className="text-sm text-slate-400">
              Ensure the Python backend is running on port 8000 and that <code>content/manifest.yaml</code> exists.
            </p>
            <button
              onClick={() => handleRefresh()}
              className="px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold"
            >
              Retry Connection
            </button>
          </div>
        ) : (
          <>
            {/* Home: jump back in, or browse by track */}
            {activeTab === 'dashboard' && !openTrack && (
              <Home
                deck={deck}
                onStartStudy={handleStartStudy}
                onOpenTrack={openTrackView}
                onOpenStats={() => navigateToTab('overview')}
                onInspectLesson={handleSelectLessonFromDashboard}
                onRefresh={handleRefresh}
              />
            )}

            {activeTab === 'dashboard' && openTrack && (
              <TrackView
                deck={deck}
                groupId={openTrack}
                onStartStudy={handleStartStudy}
                onBack={() => window.history.back()}
                onInspectLesson={handleSelectLessonFromDashboard}
                onRefresh={handleRefresh}
              />
            )}

            {/* Dedicated Targeted Practice tab */}
            {activeTab === 'practice' && (
              <Practice
                deck={deck}
                onStartStudy={handleStartStudy}
              />
            )}

            {/* Dedicated Overview & Stats tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <LearningTimeWidget onStartStudy={resumeLatest} />
                <OverviewStats deck={deck} onRefresh={handleRefresh} />
              </div>
            )}

            {activeTab === 'editor' && (
              <DeckEditor
                deck={deck}
                initialUnitId={editorUnitId}
                initialLessonId={editorLessonId}
                isOfflineMode={isOfflineMode}
                isPwa={isOfflineMode || isInstalled}
                onBackToDashboard={() => navigateToTab('dashboard')}
                onRefresh={handleRefresh}
              />
            )}

            {activeTab === 'study' && session && described && (
              <StudySession
                cards={session.cards}
                title={described.title}
                lessonNotes={
                  described.lesson &&
                  getUserLessonNotes(described.lesson.unit_id, described.lesson.lesson_id, described.lesson.lesson_notes)
                }
                lessonNumber={described.lessonLabel}
                unitId={described.unitId}
                lessonId={described.lessonId}
                initialHideExcluded={sessionOptions?.hideExcluded}
                initialHideLearned={sessionOptions?.hideLearned}
                resume={session.resume}
                onProgress={handleStudyProgress}
                onExit={handleBackToLanding}
                onOpenHelp={() => navigateToTab('help')}
                onOpenSettings={() => navigateToTab('settings')}
              />
            )}

            {activeTab === 'settings' && (
              <Settings
                isOfflineMode={isOfflineMode}
                onRefreshDeck={handleRefresh}
                loadingDeck={loading}
                installPrompt={installPrompt}
                isInstalled={isInstalled}
                onInstallApp={handleInstallClick}
                onGoToDashboard={() => navigateToTab('dashboard')}
                onOpenEditor={() => navigateToTab('editor')}
                onOpenHelp={() => navigateToTab('help')}
              />
            )}

            {activeTab === 'help' && (
              <Help
                onBackToDashboard={() => navigateToTab('dashboard')}
                onStartStudy={resumeLatest}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation Dock */}
      {activeTab !== 'study' && (
        <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 px-3 py-1.5 shadow-2xl shadow-black">
          <div className="flex items-center justify-around max-w-md mx-auto">
            {/* Home */}
            <button
              onClick={() => navigateToTab('dashboard')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'dashboard'
                  ? 'text-sky-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <HomeIcon className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Home</span>
            </button>

            {/* Practice */}
            <button
              onClick={() => navigateToTab('practice')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all relative ${
                activeTab === 'practice'
                  ? 'text-amber-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Practice</span>
              {dueCardsCount > 0 && (
                <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-slate-950 animate-pulse" />
              )}
            </button>

            {/* Stats */}
            <button
              onClick={() => navigateToTab('overview')}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                activeTab === 'overview'
                  ? 'text-emerald-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Award className="w-5 h-5" />
              <span className="text-[10px] mt-0.5">Stats</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

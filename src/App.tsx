import { useEffect, useState } from 'react';
import { Activity, History, ShieldCheck } from 'lucide-react';
import { DailyMobilityGame } from './components/DailyMobilityGame';
import { HistoryPanel } from './components/HistoryPanel';
import { IntakeForm } from './components/IntakeForm';
import { McKenzieMapView } from './components/McKenzieMapView';
import { NDIQuiz } from './components/NDIQuiz';
import { NDIResultView } from './components/NDIResultView';
import { RedFlagBlockView } from './components/RedFlagBlockView';
import { WelcomeView } from './components/WelcomeView';
import {
  AppView,
  NDIAssessmentResult,
  TrainingSessionRecord,
  UserProfile,
} from './types/clinical';
import { hasAnyRedFlag, NDI_LEVEL_GUIDANCE } from './utils/scoring';
import {
  appendNDIResult,
  appendTrainingSession,
  clearAllLocalData,
  EMPTY_PROFILE,
  loadNDIHistory,
  loadProfile,
  loadTrainingHistory,
  saveProfile,
} from './utils/storage';

export function App() {
  const [view, setView] = useState<AppView>('welcome');
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [ndiHistory, setNdiHistory] = useState<NDIAssessmentResult[]>(() => loadNDIHistory());
  const [trainingHistory, setTrainingHistory] = useState<TrainingSessionRecord[]>(() =>
    loadTrainingHistory()
  );

  const latestNDI = ndiHistory[0] ?? null;
  const isLockedBySevereNDI = Boolean(
    latestNDI && !NDI_LEVEL_GUIDANCE[latestNDI.level].canStartMcKenzie
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const handlePassIntake = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    setView('ndi_quiz');
  };

  const handleRedFlag = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    saveProfile(nextProfile);
    setView('red_flag_block');
  };

  const handleCompleteNDI = (result: NDIAssessmentResult) => {
    const updated = appendNDIResult(result);
    setNdiHistory(updated);
    setView('ndi_result');
  };

  const handleSaveTraining = (record: TrainingSessionRecord) => {
    const updated = appendTrainingSession(record);
    setTrainingHistory(updated);
  };

  const handleOpenMcKenzie = () => {
    if (hasAnyRedFlag(profile)) {
      setView('red_flag_block');
      return;
    }
    if (!latestNDI || !NDI_LEVEL_GUIDANCE[latestNDI.level].canStartMcKenzie) {
      setView('ndi_result');
      return;
    }
    setView('mckenzie_map');
  };

  const handleOpenDailyGame = () => {
    if (hasAnyRedFlag(profile)) {
      setView('red_flag_block');
      return;
    }
    if (!latestNDI || !NDI_LEVEL_GUIDANCE[latestNDI.level].canStartDailyGame) {
      setView('ndi_result');
      return;
    }
    setView('daily_game');
  };

  const handleQuickStartMcKenzie = () => {
    const safeProfile: UserProfile = {
      ...profile,
      redFlags: {
        progressiveArmNumbness: false,
        unsteadyGait: false,
        postTraumaPain: false,
      },
    };
    setProfile(safeProfile);
    saveProfile(safeProfile);
    setView('mckenzie_map');
  };

  const handleQuickStartDaily = () => {
    const safeProfile: UserProfile = {
      ...profile,
      redFlags: {
        progressiveArmNumbness: false,
        unsteadyGait: false,
        postTraumaPain: false,
      },
    };
    setProfile(safeProfile);
    saveProfile(safeProfile);
    setView('daily_game');
  };

  const handleQuickRedFlag = () => {
    const flagged: UserProfile = {
      ...profile,
      redFlags: {
        progressiveArmNumbness: true,
        unsteadyGait: false,
        postTraumaPain: false,
      },
    };
    setProfile(flagged);
    saveProfile(flagged);
    setView('red_flag_block');
  };

  const handleClearAll = () => {
    clearAllLocalData();
    setProfile(EMPTY_PROFILE);
    setNdiHistory([]);
    setTrainingHistory([]);
    setView('welcome');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Persistent Calm Navigation Header */}
      <header className="sticky top-0 z-30 border-b border-[#E5E1D8]/85 bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2C6E58] text-white shadow-xs transition group-hover:bg-[#245A48]">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-bold tracking-tight text-[#1A2622] leading-none">
                颈愈 · 麦肯基引导
              </div>
              <div className="mt-0.5 text-[11px] text-[#667570]">
                NDI 评估 · 慢节拍临床序列
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 sm:gap-2">
            {latestNDI && !hasAnyRedFlag(profile) && (
              <button
                type="button"
                onClick={() => setView('ndi_result')}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  view === 'ndi_result'
                    ? 'bg-[#2C6E58] text-white'
                    : 'bg-white/85 border border-[#E2DED5] text-[#354640] hover:bg-white'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>评估报告</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setView('history')}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                view === 'history'
                  ? 'bg-[#2C6E58] text-white'
                  : 'bg-white/85 border border-[#E2DED5] text-[#354640] hover:bg-white'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              <span>记录</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-5 sm:pt-7">
        {view === 'welcome' && (
          <WelcomeView
            latestNDI={latestNDI}
            trainingCount={trainingHistory.filter((t) => !t.stoppedEarlyForDiscomfort).length}
            recentTraining={trainingHistory[0] ?? null}
            isLockedBySevereNDI={isLockedBySevereNDI}
            onStartFresh={() => setView('intake')}
            onViewLastResult={() =>
              hasAnyRedFlag(profile) ? setView('red_flag_block') : setView('ndi_result')
            }
            onOpenHistory={() => setView('history')}
            onQuickStartMcKenzie={handleQuickStartMcKenzie}
            onQuickStartDaily={handleQuickStartDaily}
            onQuickRedFlagTriggered={handleQuickRedFlag}
          />
        )}

        {view === 'intake' && (
          <IntakeForm
            initialProfile={profile}
            onBack={() => setView('welcome')}
            onPassToNDI={handlePassIntake}
            onRedFlagTriggered={handleRedFlag}
          />
        )}

        {view === 'red_flag_block' && (
          <RedFlagBlockView
            profile={profile}
            onEditIntake={() => setView('intake')}
            onGoHome={() => setView('welcome')}
          />
        )}

        {view === 'ndi_quiz' && (
          <NDIQuiz
            profile={profile}
            onBackToIntake={() => setView('intake')}
            onComplete={handleCompleteNDI}
          />
        )}

        {view === 'ndi_result' && latestNDI && (
          <NDIResultView
            result={latestNDI}
            profile={profile}
            onStartMcKenzie={handleOpenMcKenzie}
            onStartDailyGame={handleOpenDailyGame}
            onRetakeAssessment={() => setView('intake')}
            onOpenHistory={() => setView('history')}
          />
        )}

        {view === 'mckenzie_map' && (
          <McKenzieMapView
            onBackToResult={() => (latestNDI ? setView('ndi_result') : setView('welcome'))}
            onSessionSaved={handleSaveTraining}
            onOpenHistory={() => setView('history')}
          />
        )}

        {view === 'daily_game' && (
          <DailyMobilityGame
            onBackToResult={() => (latestNDI ? setView('ndi_result') : setView('welcome'))}
            onSessionSaved={handleSaveTraining}
            onOpenHistory={() => setView('history')}
          />
        )}

        {view === 'history' && (
          <HistoryPanel
            profile={profile}
            ndiHistory={ndiHistory}
            trainingHistory={trainingHistory}
            onBack={() => (latestNDI && !hasAnyRedFlag(profile) ? setView('ndi_result') : setView('welcome'))}
            onClearAll={handleClearAll}
          />
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-[#E6E2D9]/80 bg-[#FAF9F5]/70 py-4 text-center text-[11px] text-[#7A8782] px-4">
        颈愈 · 麦肯基坐位颈椎康复引导与 NDI 评估网页版 · 免登录即开即用 · 仅供健康科普与康复随访记录
      </footer>
    </div>
  );
}

export default App;

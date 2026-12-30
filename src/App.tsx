import React, { useState, useEffect, useRef } from 'react';
import { Lock, X } from 'lucide-react';
import { UserProfile, Lesson, Unit, UnitTopicComprehensive } from './types';
import { COMPREHENSIVE_UNITS } from './data/comprehensiveUnits';
import { UserService } from './services/UserService';
import { isCloudProduction, isEmulator } from './services/FirebaseService';
import { Header } from './components/common/Header';
import { Navigation, NavTab } from './components/common/Navigation';
import { GasSetupModal } from './components/common/GasSetupModal';
import { HeartRefillModal } from './components/common/HeartRefillModal';
import { AuthScreen } from './components/screens/AuthScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { LearningPathScreen } from './components/screens/LearningPathScreen';
import { LessonRunnerScreen } from './components/screens/LessonRunnerScreen';
import { UnitTopicRunnerScreen } from './components/screens/UnitTopicRunnerScreen';
import { OctarTutorScreen } from './components/screens/OctarTutorScreen';
import { SpeakingScreen } from './components/screens/SpeakingScreen';
import { AITeacherScreen } from './components/screens/AITeacherScreen';
import { LeaderboardScreen } from './components/screens/LeaderboardScreen';
import { RewardsScreen } from './components/screens/RewardsScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { LoginScreen } from './components/screens/LoginScreen';
import { RegisterScreen } from './components/screens/RegisterScreen';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { StudyReminderModal } from './components/common/StudyReminderModal';
import { getDailyReminderMessage, sendSystemNotification } from './utils/reminderHelper';
import { sounds } from './utils/soundEffects';

export function App() {
  const [user, setUser] = useState<UserProfile>(() => UserService.getUser());
  
  // 🔒 Authentication session state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [syncError, setSyncError] = useState(false);

  // Auto-check Local Storage session: If session active, skip Login screen and go to HOME
  const [currentTab, setCurrentTab] = useState<NavTab>(() => {
    return UserService.isSessionActive() ? 'HOME' : 'LOGIN';
  });

  // Notice toast when user attempts to access menus without logging in
  const [loginNotice, setLoginNotice] = useState<string | null>(null);
  const loginNoticeTimerRef = useRef<any>(null);

  // Modals & Navigation
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isGasModalOpen, setIsGasModalOpen] = useState(false);
  const [isHeartModalOpen, setIsHeartModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  // Active Lesson Runner & Comprehensive Unit Topic
  const [activeLesson, setActiveLesson] = useState<{ lesson: Lesson; unit: Unit } | null>(null);
  const [activeUnitTopic, setActiveUnitTopic] = useState<{ unit: UnitTopicComprehensive; initialTab?: 'overview' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game' } | null>(null);

  const triggerLoginRequiredNotice = () => {
    try {
      sounds.playWrong();
    } catch (e) {}
    setLoginNotice('Vui lòng đăng nhập để bắt đầu học.');
    if (loginNoticeTimerRef.current) {
      clearTimeout(loginNoticeTimerRef.current);
    }
    loginNoticeTimerRef.current = setTimeout(() => {
      setLoginNotice(null);
    }, 3500);
  };

  useEffect(() => {
    return () => {
      if (loginNoticeTimerRef.current) {
        clearTimeout(loginNoticeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const unsubscribe = UserService.observeSession(profile => {
      setUser(profile || UserService.getUser());
      setIsLoggedIn(!!profile);
      setCurrentTab(profile ? 'HOME' : 'LOGIN');
      setIsMobileNavOpen(false);
      setIsHeartModalOpen(false);
      setIsReminderModalOpen(false);
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setIsAuthModalOpen(false);
      setAuthReady(true);
      setSyncError(false);
    }, message => { setLoginNotice(message); setAuthReady(true); });
    const onSyncError = () => setSyncError(true);
    window.addEventListener('octareng-sync-error', onSyncError);
    return () => { unsubscribe(); window.removeEventListener('octareng-sync-error', onSyncError); };
  }, []);

  // Handle URL action parameters (e.g., ?action=study or #study from notification click)
  useEffect(() => {
    const handleUrlActions = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        if (params.get('action') === 'study' || window.location.hash === '#study') {
          if (UserService.isSessionActive()) {
            setIsReminderModalOpen(true);
            setCurrentTab('PATH');
          }
          // Clean URL params gracefully
          const newUrl = window.location.pathname;
          window.history.replaceState({}, document.title, newUrl);
        }
      } catch (e) {}
    };

    if (!authReady) return;
    handleUrlActions();

    // Listen for Service Worker notification click messages
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      const handleSwMessage = (event: MessageEvent) => {
        if (event.data?.type === 'OCTARENG_NOTIFICATION_CLICK') {
          if (UserService.isSessionActive()) {
            setIsReminderModalOpen(true);
            setCurrentTab('PATH');
          }
        }
      };
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
      return () => {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      };
    }
  }, [authReady]);

  // Automated Daily Study Reminder: Checks timer and triggers OS notification even without 'Nghe thu'
  useEffect(() => {
    const checkReminder = async () => {
      if (!isLoggedIn || !user || user.settings?.reminderEnabled === false) return;
      const targetTime = user.settings?.reminderTime || '20:00';
      const now = new Date();
      const currentHHMM = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const today = now.toISOString().split('T')[0];
      const triggeredKey = `octareng_reminder_triggered_${user.id}_${today}`;

      // Check if it is time to trigger (and not already triggered today)
      if (currentHHMM >= targetTime && !localStorage.getItem(triggeredKey)) {
        localStorage.setItem(triggeredKey, 'true');
        
        const todayMsg = getDailyReminderMessage();
        
        // 1. Send device OS system notification
        await sendSystemNotification(todayMsg, '/?action=study');

        // 2. If app is currently active in foreground, display in-app popup modal
        if (document.visibilityState === 'visible') {
          setIsReminderModalOpen(true);
        }
      }
    };

    checkReminder();
    const interval = setInterval(checkReminder, 15000);

    // Also check on visibility change (e.g. app returning from background / phone unlocked)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkReminder();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [user, isLoggedIn]);

  const handleUserUpdate = (updated: UserProfile) => {
    setUser(updated);
  };

  const handleSelectLesson = (lesson: Lesson, unit: Unit) => {
    if (!isLoggedIn) {
      triggerLoginRequiredNotice();
      return;
    }
    setActiveLesson({ lesson, unit });
  };

  const handleLogout = async () => {
    try {
      await UserService.logout();
      setUser(UserService.getUser());
      setIsLoggedIn(false);
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setCurrentTab('LOGIN');
    } catch (error) {
      setLoginNotice((error as Error).message || 'Không thể đăng xuất. Vui lòng thử lại.');
    }
  };

  const handleSelectNavTab = (tab: NavTab) => {
    // 🔒 Auth Guard: If student has not logged in, block all learning menus & show required notice
    if (!isLoggedIn) {
      triggerLoginRequiredNotice();
      if (currentTab !== 'LOGIN' && currentTab !== 'REGISTER' && currentTab !== 'WELCOME') {
        setCurrentTab('LOGIN');
      }
      return;
    }

    if (tab === 'HOME') {
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setCurrentTab('HOME');
      return;
    }

    if (tab === 'PATH') {
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setCurrentTab('PATH');
      return;
    }

    if (tab === 'VOCABULARY' || tab === 'GRAMMAR' || tab === 'LISTENING' || tab === 'TEST') {
      const activeOrFirstUnit = COMPREHENSIVE_UNITS.find(u => {
        const isUnlocked = user.unlockedUnits.includes(u.id);
        const progress = UserService.getUnitTopicProgress(u.id);
        return isUnlocked && progress.totalScore < 600;
      }) || COMPREHENSIVE_UNITS[0];

      const tabMapping: Record<string, 'vocabulary' | 'grammar' | 'reading' | 'sentence'> = {
        VOCABULARY: 'vocabulary',
        GRAMMAR: 'grammar',
        LISTENING: 'reading',
        TEST: 'sentence'
      };

      setActiveUnitTopic({ unit: activeOrFirstUnit, initialTab: tabMapping[tab] || 'overview' });
      setCurrentTab('PATH');
      return;
    }

    if (tab === 'SPEAKING') {
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setCurrentTab('SPEAKING');
      return;
    }

    if (tab === 'AI_TEACHER') {
      setActiveLesson(null);
      setActiveUnitTopic(null);
      setCurrentTab('AI_TEACHER');
      return;
    }

    setCurrentTab(tab);
  };

  if (!authReady) return <div role="status" className="min-h-screen flex items-center justify-center bg-pink-50 text-pink-800 font-bold">🐙 Đang kiểm tra phiên Firebase…</div>;
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100/40 via-rose-50/20 to-pink-100/40 p-1 sm:p-2.5 md:p-4 flex flex-col items-center justify-start text-slate-900 font-sans antialiased select-none overflow-x-hidden">
      
      {!isCloudProduction && <div className="w-full text-center bg-amber-100 text-amber-900 text-xs font-bold p-2 rounded-xl mb-2">BẢN THỬ NGHIỆM · {isEmulator ? 'Firebase Emulator (dữ liệu local)' : 'Firebase Cloud Test'} · Không phải web chính thức</div>}
      {syncError && isLoggedIn && <div role="alert" className="bg-rose-100 text-rose-900 p-3 rounded-xl text-xs font-bold">Đồng bộ tiến độ gặp lỗi. <button className="underline" onClick={async () => { if (await UserService.saveUser(UserService.getUser())) setSyncError(false); }}>Thử lại</button></div>}
      {/* 🔒 Floating Login Required Notice Toast */}
      {loginNotice && (
        <div 
          id="login-required-notice"
          data-testid="login-required-notice"
          role="alert"
          aria-live="assertive"
          className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md animate-bounce-in shadow-2xl"
        >
          <div className="bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 text-white border-2 border-rose-200 shadow-2xl flex items-center gap-3 backdrop-blur-md">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white/20 flex items-center justify-center text-xl shrink-0 border border-white/30 shadow-inner animate-pulse">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs sm:text-sm font-black text-white drop-shadow-xs">
                Thông báo
              </h4>
              <p className="text-xs sm:text-sm text-rose-100 font-extrabold mt-0.5 leading-snug">
                {loginNotice}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLoginNotice(null)}
              className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 flex items-center justify-center text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
              title="Đóng thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 🌸 Main App Shell Container with Rounded Corners, Delicate Border and Soft Elevation Shadow */}
      <div className="w-full max-w-7xl bg-gradient-to-br from-pink-50/50 via-rose-50/25 to-white rounded-2xl sm:rounded-3xl border-2 border-pink-200/90 shadow-xl sm:shadow-2xl shadow-rose-300/20 flex flex-col min-h-[calc(100vh-0.5rem)] sm:min-h-[calc(100vh-1.25rem)] md:min-h-[calc(100vh-2rem)] relative overflow-hidden">

        {/* Header Bar */}
        {isLoggedIn && <Header
          user={user}
          onOpenProfile={() => {
            if (!isLoggedIn) {
              triggerLoginRequiredNotice();
              if (currentTab !== 'LOGIN' && currentTab !== 'REGISTER' && currentTab !== 'WELCOME') {
                setCurrentTab('LOGIN');
              }
              return;
            }
            setCurrentTab('PROFILE');
          }}
          onOpenHome={() => {
            if (!isLoggedIn) {
              triggerLoginRequiredNotice();
              if (currentTab !== 'LOGIN' && currentTab !== 'REGISTER' && currentTab !== 'WELCOME') {
                setCurrentTab('LOGIN');
              }
              return;
            }
            handleSelectNavTab('HOME');
          }}
          onOpenGasModal={() => { setLoginNotice("Google Sheets đã tắt trên bản Firebase thử nghiệm."); }}
          onOpenHeartModal={() => {
            if (!isLoggedIn) {
              triggerLoginRequiredNotice();
              return;
            }
            setIsHeartModalOpen(true);
          }}
          onToggleMobileMenu={() => setIsMobileNavOpen(prev => !prev)}
        />}

        {/* Main Container with Sidebar + Content */}
        <div className="flex-1 w-full mx-auto flex flex-row gap-2 sm:gap-4 md:gap-6 px-1.5 sm:px-3 md:px-4 py-2 sm:py-4 md:py-6 mb-0">
          
          {/* Navigation Sidebar */}
          {isLoggedIn && <Navigation
            currentTab={currentTab}
            onSelectTab={handleSelectNavTab}
            isDoingExercise={Boolean(activeLesson || activeUnitTopic)}
            isMobileOpen={isMobileNavOpen}
            setIsMobileOpen={setIsMobileNavOpen}
          />}

          {/* Content Viewport */}
          <main className={`flex-1 min-w-0 ${!isLoggedIn ? "flex flex-col items-center justify-center py-5 sm:py-8" : ""}`}>
            {!isLoggedIn ? (
              <>
                {currentTab === 'REGISTER' && (
                  <RegisterScreen
                    onSuccess={(updatedUser) => {
                      handleUserUpdate(updatedUser);
                      setIsLoggedIn(true);
                      setCurrentTab('HOME');
                    }}
                    onBack={() => setCurrentTab('LOGIN')}
                  />
                )}

                {currentTab === 'WELCOME' && (
                  <WelcomeScreen
                    onGoToLogin={() => setCurrentTab('LOGIN')}
                    onGoToRegister={() => setCurrentTab('REGISTER')}
                    onClose={() => {
                      triggerLoginRequiredNotice();
                      setCurrentTab('LOGIN');
                    }}
                  />
                )}

                {(currentTab === 'LOGIN' || (currentTab !== 'REGISTER' && currentTab !== 'WELCOME')) && (
                  <LoginScreen
                    onSuccess={(updatedUser) => {
                      handleUserUpdate(updatedUser);
                      setIsLoggedIn(true);
                      setCurrentTab('HOME');
                    }}
                    onBack={() => setCurrentTab('WELCOME')}
                    onRegister={() => setCurrentTab('REGISTER')}
                  />
                )}
              </>
            ) : (
              <>
                {currentTab === 'HOME' && (
                  <HomeScreen
                    user={user}
                    onSelectUnitTopic={(topic, initialTab) => setActiveUnitTopic({ unit: topic, initialTab })}
                    onNavigateTab={handleSelectNavTab}
                    onOpenGasModal={() => { setLoginNotice("Google Sheets đã tắt trên bản Firebase thử nghiệm."); }}
                    onOpenHeartModal={() => setIsHeartModalOpen(true)}
                  />
                )}

                {currentTab === 'PATH' && (
                  <LearningPathScreen
                    user={user}
                    onSelectLesson={handleSelectLesson}
                    onSelectUnitTopic={(topic, initialTab) => setActiveUnitTopic({ unit: topic, initialTab })}
                    onNavigateTab={handleSelectNavTab}
                  />
                )}

                {currentTab === 'AI_TUTOR' && (
                  <OctarTutorScreen
                    user={user}
                  />
                )}

                {currentTab === 'SPEAKING' && (
                  <SpeakingScreen
                    user={user}
                    onUserUpdate={handleUserUpdate}
                  />
                )}

                {currentTab === 'AI_TEACHER' && (
                  <AITeacherScreen
                    user={user}
                    onUserUpdate={handleUserUpdate}
                  />
                )}

                {currentTab === 'LEADERBOARD' && (
                  <LeaderboardScreen
                    user={user}
                    onOpenGasModal={() => { setLoginNotice("Google Sheets đã tắt trên bản Firebase thử nghiệm."); }}
                  />
                )}

                {currentTab === 'REWARDS' && (
                  <RewardsScreen
                    user={user}
                    onUserUpdate={handleUserUpdate}
                    onOpenHeartModal={() => setIsHeartModalOpen(true)}
                  />
                )}

                {currentTab === 'PROFILE' && (
                  <ProfileScreen
                    user={user}
                    onUserUpdate={handleUserUpdate}
                    onOpenGasModal={() => { setLoginNotice("Google Sheets đã tắt trên bản Firebase thử nghiệm."); }}
                    onOpenAuthModal={handleLogout}
                    onLogout={handleLogout}
                  />
                )}

                {currentTab === 'SETTINGS' && (
                  <SettingsScreen
                    user={user}
                    onUserUpdate={handleUserUpdate}
                    onTriggerTestReminder={() => setIsReminderModalOpen(true)}
                  />
                )}
              </>
            )}
          </main>

        </div>

        {/* 🌸 Designed By App Footer styled as requested */}
        {isLoggedIn && <footer className="mt-auto px-3 sm:px-4 pb-5 pt-2">
          <div className="max-w-4xl mx-auto bg-[#ffeef4] rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 border-2 border-pink-300 shadow-xs flex flex-col items-center justify-center text-center relative overflow-hidden">
            
            {/* Top Cute Icon Row from Image: 📚 ⭐ 💖 🌟 🎓 💡 🏆 */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-lg sm:text-xl mb-1.5 select-none">
              <span>📚</span>
              <span>⭐</span>
              <span>💖</span>
              <span>🌟</span>
              <span>🎓</span>
              <span>💡</span>
              <span>🏆</span>
            </div>

            {/* Title: Designed by: */}
            <h3 className="text-sm sm:text-base font-black text-slate-800 tracking-tight mb-1">
              Designed by:
            </h3>

            {/* Team Members List */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 my-1 text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
              <span className="inline-flex items-center gap-1">
                ❤️ <strong className="text-pink-700 font-black">Bảo Trân</strong> – Class 8A7
              </span>
            </div>

            {/* School & Location Info */}
            <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-pink-600 tracking-wide mt-1">
              <span>🏫</span>
              <span>Cai Dau Secondary School, Chau Phu Commune, An Giang Province</span>
            </div>

            {/* Teacher Advisor */}
            <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 tracking-tight mt-1.5 pt-1.5 border-t border-pink-200/80 w-full max-w-md">
              <span>👩‍🏫</span>
              <span>Giáo viên hướng dẫn: <strong className="text-pink-800 font-black">Lý Thị Thanh Thúy-Môn Tin học</strong></span>
            </div>

          </div>
        </footer>}

      </div>

      {/* Active Lesson Runner Modal */}
      {isLoggedIn && activeLesson && (
        <LessonRunnerScreen
          lesson={activeLesson.lesson}
          unit={activeLesson.unit}
          user={user}
          onClose={() => setActiveLesson(null)}
          onComplete={(updatedUser) => {
            setUser(updatedUser);
            setActiveLesson(null);
          }}
          onOpenHeartModal={() => setIsHeartModalOpen(true)}
        />
      )}

      {/* Comprehensive 6-Part Unit Topic Modal */}
      {isLoggedIn && activeUnitTopic && (
        <UnitTopicRunnerScreen
          unit={activeUnitTopic.unit}
          initialTab={activeUnitTopic.initialTab}
          user={user}
          onClose={() => setActiveUnitTopic(null)}
          onUserUpdate={handleUserUpdate}
        />
      )}

      {/* Study Reminder Modal */}
      {isLoggedIn && (
        <StudyReminderModal
          isOpen={isReminderModalOpen}
          onClose={() => setIsReminderModalOpen(false)}
          onStartStudy={() => {
            setIsReminderModalOpen(false);
            setCurrentTab('PATH');
          }}
          streakCount={user.streak || 1}
        />
      )}

      {/* Google Apps Script Setup Modal */}
      <GasSetupModal
        isOpen={isGasModalOpen}
        onClose={() => setIsGasModalOpen(false)}
      />

      {/* Heart Refill Modal */}
      {isLoggedIn && (
        <HeartRefillModal
          isOpen={isHeartModalOpen}
          user={user}
          onClose={() => setIsHeartModalOpen(false)}
          onUserUpdate={handleUserUpdate}
        />
      )}

      {/* Auth Modal */}
      <AuthScreen
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(updatedUser) => {

          setUser(updatedUser);
          setIsLoggedIn(true);
        }}
      />

    </div>
  );
}

export default App;

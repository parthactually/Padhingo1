import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Auth Components
import { WelcomeScreen } from './components/auth/welcome-screen';
import { OnboardingWizard } from './components/auth/onboarding-wizard';
import { AdminLogin } from './components/auth/admin-login';
import { LogoutScreen } from './components/auth/logout-screen';

// Main App Components
import { ReadingFeed } from './components/reading-feed';
import { HomeLibrary } from './components/home-library';
import { ProfileStats } from './components/profile-stats';

// Dashboard Components
import { AdminDashboard } from './components/dashboards/admin-dashboard';
import { AuthorDashboard } from './components/dashboards/author-dashboard';

// Premium Components
import { PremiumUpgrade } from './components/premium/premium-upgrade';

// Addon Components
import { AddonSpinWheelBase, AddonSpinWheelIndicator } from './components/addons/spin-wheel';
import { AddonStreakShop } from './components/addons/streak-shop';
import { AddonQuestScreen } from './components/addons/quests';
import { AddonClubFeed } from './components/addons/clubs';
import { AddonLeaderboardReader, AddonLeaderboardAuthor } from './components/addons/leaderboards';
import { AddonQuoteProfile } from './components/addons/quote-highlight';
import { AddonAvatarBase } from './components/addons/avatar-pet';
import { SeasonalThemeProvider } from './components/addons/seasonal-themes';
import { AddonSmartQuiz } from './components/addons/smart-quizzes';

// UI Components
import { BookIcon, UserIcon, PlusIcon } from './components/icons';
import { tokens } from './components/design-tokens';

type UserRole = 'normal' | 'premium' | 'admin';
type AppState = 
  | 'welcome' 
  | 'admin-login' 
  | 'onboarding' 
  | 'home' 
  | 'reading' 
  | 'profile' 
  | 'admin-dashboard'
  | 'author-dashboard'
  | 'premium-upgrade'
  | 'logout'
  | 'streak-shop'
  | 'quests'
  | 'clubs'
  | 'leaderboard'
  | 'quotes'
  | 'pet-avatar';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  streak: number;
  xp: number;
  readingGoal: number;
  genres: string[];
  joinDate: string;
  // Addon-related fields
  dailySpinAvailable?: boolean;
  streakShields?: number;
  ownedItems?: string[];
  currentSeason?: 'halloween' | 'holiday' | 'spring' | 'summer' | 'none';
}

export default function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [isDark, setIsDark] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  
  // Addon states
  const [showSpinWheel, setShowSpinWheel] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedMood, setSelectedMood] = useState<any>(null);
  const [leaderboardType, setLeaderboardType] = useState<'reader' | 'author'>('reader');
  const [showMenu, setShowMenu] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark', !isDark);
  };

  // Auth Handlers
  const handleLogin = (type: 'email' | 'google' | 'apple') => {
    // Mock different user types for demo
    const mockUsers = {
      email: {
        id: '1',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'normal' as UserRole,
        streak: 7,
        xp: 2340,
        readingGoal: 10,
        genres: ['philosophy', 'self-help'],
        joinDate: '2024-01-15',
        dailySpinAvailable: true,
        streakShields: 2,
        ownedItems: ['glasses', 'scarf'],
        currentSeason: 'none'
      },
      google: {
        id: '2',
        name: 'Premium User',
        email: 'premium@example.com',
        role: 'premium' as UserRole,
        streak: 15,
        xp: 4680,
        readingGoal: 20,
        genres: ['philosophy', 'business', 'psychology'],
        joinDate: '2024-01-01',
        dailySpinAvailable: true,
        streakShields: 5,
        ownedItems: ['glasses', 'hat', 'crown'],
        currentSeason: 'holiday'
      },
      apple: {
        id: '3',
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'normal' as UserRole,
        streak: 3,
        xp: 890,
        readingGoal: 10,
        genres: ['fiction', 'history'],
        joinDate: '2024-02-01',
        dailySpinAvailable: false,
        streakShields: 0,
        ownedItems: [],
        currentSeason: 'spring'
      },
    };

    const selectedUser = mockUsers[type];
    setUser(selectedUser);
    
    // Check if user needs onboarding
    if (!selectedUser.genres.length) {
      setAppState('onboarding');
    } else {
      setAppState('home');
    }
  };

  const handleAdminLogin = (credentials: { username: string; password: string }) => {
    // Mock admin authentication
    if (credentials.username === 'admin' && credentials.password === 'demo123') {
      setUser({
        id: 'admin',
        name: 'Admin User',
        email: 'admin@readflow.app',
        role: 'admin',
        streak: 0,
        xp: 0,
        readingGoal: 0,
        genres: [],
        joinDate: '2024-01-01',
        dailySpinAvailable: false,
        streakShields: 0,
        ownedItems: [],
        currentSeason: 'none'
      });
      setAppState('admin-dashboard');
    }
  };

  const handleOnboardingComplete = (data: any) => {
    if (user) {
      setUser({
        ...user,
        readingGoal: data.readingGoal,
        genres: data.genres,
      });
    }
    setAppState('home');
  };

  const handleLogout = () => {
    setAppState('logout');
  };

  const handleUpgradeToPremium = (plan: string) => {
    if (user) {
      setUser({
        ...user,
        role: 'premium',
      });
    }
    setAppState('profile');
  };

  // XP Calculation with Premium Bonus
  const getEffectiveXP = () => {
    if (!user) return 0;
    return user.role === 'premium' ? user.xp * 2 : user.xp;
  };

  // Navigation Handlers
  const navigateToReading = () => setAppState('reading');
  const navigateToHome = () => setAppState('home');
  const navigateToProfile = () => setAppState('profile');
  const navigateToAuthorDashboard = () => setAppState('author-dashboard');
  const navigateToPremiumUpgrade = () => setAppState('premium-upgrade');
  
  // Addon Navigation Handlers
  const navigateToStreakShop = () => setAppState('streak-shop');
  const navigateToQuests = () => setAppState('quests');
  const navigateToClubs = () => setAppState('clubs');
  const navigateToLeaderboard = (type: 'reader' | 'author' = 'reader') => {
    setLeaderboardType(type);
    setAppState('leaderboard');
  };
  const navigateToQuotes = () => setAppState('quotes');
  const navigateToPetAvatar = () => setAppState('pet-avatar');
  
  // Addon Handlers
  const handleSpinWheelReward = (reward: any) => {
    if (user) {
      setUser({
        ...user,
        xp: user.xp + (reward.type === 'xp' ? parseInt(reward.value) : 0),
        streakShields: user.streakShields + (reward.type === 'shield' ? parseInt(reward.value) : 0),
        dailySpinAvailable: false
      });
    }
    setShowSpinWheel(false);
  };

  const renderCurrentScreen = () => {
    switch (appState) {
      case 'welcome':
        return (
          <WelcomeScreen
            isDark={isDark}
            onLogin={handleLogin}
            onAdminAccess={() => setAppState('admin-login')}
          />
        );

      case 'admin-login':
        return (
          <AdminLogin
            isDark={isDark}
            onLogin={handleAdminLogin}
            onBack={() => setAppState('welcome')}
          />
        );

      case 'onboarding':
        return (
          <OnboardingWizard
            isDark={isDark}
            onComplete={handleOnboardingComplete}
          />
        );

      case 'home':
        return (
          <HomeLibrary
            isDark={isDark}
            onBookPress={(bookId) => console.log('Selected book:', bookId)}
            onStartReading={navigateToReading}
            selectedMood={selectedMood}
          />
        );

      case 'streak-shop':
        return (
          <AddonStreakShop
            isDark={isDark}
            userXP={user?.xp || 0}
            ownedItems={user?.ownedItems || []}
            onPurchase={(item) => {
              if (user) {
                setUser({
                  ...user,
                  xp: user.xp - item.price,
                  ownedItems: [...(user.ownedItems || []), item.id]
                });
              }
            }}
            onClose={navigateToHome}
          />
        );

      case 'quests':
        return (
          <AddonQuestScreen
            isDark={isDark}
            onQuestClaim={(questId) => {
              if (user) {
                setUser({ ...user, xp: user.xp + 50 });
              }
            }}
            onClose={navigateToHome}
          />
        );

      case 'clubs':
        return (
          <AddonClubFeed
            isDark={isDark}
            currentUserId={user?.id}
            onClose={navigateToHome}
          />
        );

      case 'leaderboard':
        return leaderboardType === 'reader' ? (
          <AddonLeaderboardReader
            isDark={isDark}
            type="reader"
            currentUserId={user?.id}
            onClose={navigateToHome}
          />
        ) : (
          <AddonLeaderboardAuthor
            isDark={isDark}
            type="author"
            currentUserId={user?.id}
            onClose={navigateToHome}
          />
        );

      case 'quotes':
        return (
          <AddonQuoteProfile
            isDark={isDark}
            onQuoteShare={(quote, platform) => {
              console.log('Sharing quote to', platform, quote);
            }}
            onQuoteDelete={(quoteId) => {
              console.log('Deleting quote', quoteId);
            }}
            onClose={navigateToProfile}
          />
        );

      case 'pet-avatar':
        return (
          <AddonAvatarBase
            isDark={isDark}
            currentStreak={user?.streak || 0}
            totalXP={user?.xp || 0}
            onClose={navigateToProfile}
          />
        );

      case 'reading':
        return (
          <ReadingFeed
            isDark={isDark}
            isPremium={user?.role === 'premium'}
            onProfilePress={navigateToProfile}
            selectedMood={selectedMood}
          />
        );

      case 'profile':
        return (
          <ProfileStats
            isDark={isDark}
            isPremium={user?.role === 'premium'}
            onBack={navigateToHome}
            onLogout={handleLogout}
            onPublish={navigateToAuthorDashboard}
            onUpgradePremium={navigateToPremiumUpgrade}
            onStreakShop={navigateToStreakShop}
            onLeaderboard={() => navigateToLeaderboard('reader')}
            onQuotes={navigateToQuotes}
            onPetAvatar={navigateToPetAvatar}
          />
        );

      case 'admin-dashboard':
        return (
          <AdminDashboard
            isDark={isDark}
            onLogout={handleLogout}
          />
        );

      case 'author-dashboard':
        return (
          <AuthorDashboard
            isDark={isDark}
            onBack={navigateToProfile}
          />
        );

      case 'premium-upgrade':
        return (
          <PremiumUpgrade
            isDark={isDark}
            onUpgrade={handleUpgradeToPremium}
            onClose={navigateToProfile}
          />
        );

      case 'logout':
        return (
          <LogoutScreen
            isDark={isDark}
            streak={user?.streak || 0}
            isAdmin={user?.role === 'admin'}
            onReenterAsAdmin={() => setAppState('admin-login')}
          />
        );

      default:
        return null;
    }
  };

  // Show auth screens without navigation
  if (['welcome', 'admin-login', 'onboarding', 'logout'].includes(appState)) {
    return (
      <div className={`${isDark ? 'dark' : ''}`}>
        <div 
          className={`relative min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} overflow-x-hidden`}
          style={{ 
            maxWidth: '100vw',
            width: '100%',
            margin: '0 auto'
          }}
        >
          {/* Mobile-optimized header */}
          <div className="fixed top-0 left-0 right-0 z-50 p-4">
            <div className="flex items-center justify-between">
              {/* Menu Dropdown - only show on non-welcome screens */}
              {appState !== 'welcome' && (
                <div className="relative">
                  <button
                    onClick={() => setShowMenu(!showMenu)}
                    className={`p-3 rounded-xl transition-all duration-200 futuristic-font ${
                      isDark ? 'bg-gray-800/90 text-blue-400 tech-glow' : 'bg-white/90 text-blue-600'
                    } backdrop-blur-sm touch-manipulation`}
                    style={{ boxShadow: tokens.shadow.card }}
                  >
                    <span className="text-lg">☰</span>
                  </button>
                  
                  {/* Dropdown Menu */}
                  {showMenu && (
                    <div className={`absolute top-16 left-0 ${
                      isDark ? 'bg-gray-800/95' : 'bg-white/95'
                    } backdrop-blur-sm rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'} p-2 min-w-[140px] futuristic-font`}
                    style={{ boxShadow: tokens.shadow.card }}>
                      <button
                        onClick={() => {
                          if (user) {
                            navigateToHome();
                          } else {
                            setAppState('welcome');
                          }
                          setShowMenu(false);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                          isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                        } touch-manipulation`}
                      >
                        <span>🏠</span>
                        <span className="text-sm">Home</span>
                      </button>
                      
                      <button
                        onClick={() => {
                          toggleTheme();
                          setShowMenu(false);
                        }}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                          isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                        } touch-manipulation`}
                      >
                        <span>{isDark ? '☀️' : '🌙'}</span>
                        <span className="text-sm">{isDark ? 'Light' : 'Dark'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
              
              <div className="flex-1" />
              
              {/* App Title/Logo for welcome screen */}
              {appState === 'welcome' && (
                <button
                  onClick={toggleTheme}
                  className={`p-3 rounded-xl transition-all duration-200 futuristic-font ${
                    isDark ? 'bg-gray-800/90 text-yellow-400' : 'bg-white/90 text-gray-600'
                  } backdrop-blur-sm touch-manipulation`}
                  style={{ boxShadow: tokens.shadow.card }}
                >
                  <span className="text-lg">{isDark ? '☀️' : '🌙'}</span>
                </button>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={appState}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: parseFloat(tokens.animation.normal) / 1000,
                ease: tokens.easing.easeInOut 
              }}
              className="min-h-screen"
            >
              {renderCurrentScreen()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Show admin dashboard without bottom navigation
  if (appState === 'admin-dashboard') {
    return (
      <div className={`${isDark ? 'dark' : ''}`}>
        <div 
          className={`relative min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} overflow-x-hidden`}
          style={{ 
            maxWidth: '100vw',
            width: '100%',
            margin: '0 auto'
          }}
        >
          {/* Mobile-optimized header */}
          <div className="fixed top-0 left-0 right-0 z-50 p-4">
            <div className="flex items-center justify-between">
              {/* Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className={`p-3 rounded-xl transition-all duration-200 futuristic-font ${
                    isDark ? 'bg-gray-800/90 text-blue-400 tech-glow' : 'bg-white/90 text-blue-600'
                  } backdrop-blur-sm touch-manipulation`}
                  style={{ boxShadow: tokens.shadow.card }}
                >
                  <span className="text-lg">☰</span>
                </button>
                
                {/* Dropdown Menu */}
                {showMenu && (
                  <div className={`absolute top-16 left-0 ${
                    isDark ? 'bg-gray-800/95' : 'bg-white/95'
                  } backdrop-blur-sm rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'} p-2 min-w-[140px] futuristic-font`}
                  style={{ boxShadow: tokens.shadow.card }}>
                    <button
                      onClick={() => {
                        setAppState('welcome');
                        setShowMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                      } touch-manipulation`}
                    >
                      <span>🏠</span>
                      <span className="text-sm">Home</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        toggleTheme();
                        setShowMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                      } touch-manipulation`}
                    >
                      <span>{isDark ? '☀️' : '🌙'}</span>
                      <span className="text-sm">{isDark ? 'Light' : 'Dark'}</span>
                    </button>
                  </div>
                )}
              </div>
              
              <div className="flex-1 text-center">
                <span className={`futuristic-font text-lg ${isDark ? 'text-blue-400 neon-text' : 'text-blue-600'}`}>
                  Admin Panel
                </span>
              </div>
              
              <div className="w-12" />
            </div>
          </div>

          <div className="pt-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={appState}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ 
                  duration: parseFloat(tokens.animation.normal) / 1000,
                  ease: tokens.easing.easeInOut 
                }}
              >
                {renderCurrentScreen()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }

  // Main app with navigation
  return (
    <div className={`${isDark ? 'dark' : ''}`}>
      <SeasonalThemeProvider currentSeason={user?.currentSeason || 'none'} isDark={isDark}>
        <div 
          className={`relative min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} overflow-x-hidden`}
          style={{ 
            maxWidth: '100vw',
            width: '100%',
            margin: '0 auto'
          }}
        >
        {/* Mobile-optimized header - hide on quest screen */}
        {appState !== 'quests' && (
          <div className="fixed top-0 left-0 right-0 z-50 p-4">
            <div className="flex items-center gap-3">
              {/* Menu Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className={`p-3 rounded-xl transition-all duration-200 futuristic-font ${
                    isDark ? 'bg-gray-800/90 text-blue-400 tech-glow' : 'bg-white/90 text-blue-600'
                  } backdrop-blur-sm touch-manipulation`}
                  style={{ boxShadow: tokens.shadow.card }}
                >
                  <span className="text-lg">☰</span>
                </button>
              
              {/* Expanded Dropdown Menu */}
              {showMenu && (
                <div className={`absolute top-16 left-0 ${
                  isDark ? 'bg-gray-800/95' : 'bg-white/95'
                } backdrop-blur-sm rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'} p-2 min-w-[200px] futuristic-font`}
                style={{ boxShadow: tokens.shadow.card }}>
                  <button
                    onClick={() => {
                      if (['profile', 'author-dashboard', 'premium-upgrade', 'streak-shop', 'quests', 'clubs', 'leaderboard', 'quotes', 'pet-avatar'].includes(appState)) {
                        navigateToHome();
                      } else {
                        setAppState('welcome');
                      }
                      setShowMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                    } touch-manipulation`}
                  >
                    <span>🏠</span>
                    <span className="text-sm">Home</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      toggleTheme();
                      setShowMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-100 text-gray-700'
                    } touch-manipulation`}
                  >
                    <span>{isDark ? '☀️' : '🌙'}</span>
                    <span className="text-sm">{isDark ? 'Light' : 'Dark'}</span>
                  </button>

                  {/* Mood Filter in Dropdown */}
                  {!['profile', 'author-dashboard', 'premium-upgrade', 'streak-shop', 'quests', 'clubs', 'leaderboard', 'quotes', 'pet-avatar'].includes(appState) && (
                    <>
                      <div className={`h-px ${isDark ? 'bg-gray-700' : 'bg-gray-200'} my-2`} />
                      
                      <div className="p-2">
                        <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Mood Filter
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'calm', emoji: '😌', label: 'Calm' },
                            { id: 'motivated', emoji: '💪', label: 'Motivated' },
                            { id: 'curious', emoji: '🤔', label: 'Curious' },
                            { id: 'focused', emoji: '🎯', label: 'Focused' },
                            { id: 'creative', emoji: '🎨', label: 'Creative' },
                            { id: 'relaxed', emoji: '🧘', label: 'Relaxed' }
                          ].map((mood) => (
                            <button
                              key={mood.id}
                              onClick={() => {
                                setSelectedMood(selectedMood?.id === mood.id ? null : mood);
                                setShowMenu(false);
                              }}
                              className={`p-2 rounded-lg text-center transition-colors touch-manipulation ${
                                selectedMood?.id === mood.id
                                  ? (isDark ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white')
                                  : (isDark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600')
                              }`}
                            >
                              <div className="text-lg">{mood.emoji}</div>
                              <div className="text-xs">{mood.label}</div>
                            </button>
                          ))}
                        </div>
                        {selectedMood && (
                          <button
                            onClick={() => {
                              setSelectedMood(null);
                              setShowMenu(false);
                            }}
                            className={`w-full mt-2 p-2 rounded-lg text-sm transition-colors ${
                              isDark ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                            }`}
                          >
                            Clear Filter
                          </button>
                        )}
                      </div>

                      <div className={`h-px ${isDark ? 'bg-gray-700' : 'bg-gray-200'} my-2`} />
                      
                      {/* Goal Setting */}
                      <div className="p-2">
                        <p className={`text-xs mb-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Daily Goal
                        </p>
                        <div className="grid grid-cols-4 gap-2">
                          {[5, 10, 15, 20].map((goal) => (
                            <button
                              key={goal}
                              onClick={() => {
                                if (user) {
                                  setUser({ ...user, readingGoal: goal });
                                }
                                setShowMenu(false);
                              }}
                              className={`p-2 rounded-lg text-center transition-colors touch-manipulation ${
                                user?.readingGoal === goal
                                  ? (isDark ? 'bg-green-600 text-white' : 'bg-green-500 text-white')
                                  : (isDark ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600')
                              }`}
                            >
                              <div className="text-sm font-medium">{goal}</div>
                              <div className="text-xs">min</div>
                            </button>
                          ))}
                        </div>
                        <div className={`mt-2 text-xs text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          Current: {user?.readingGoal || 10} minutes
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            
            {/* Compact Search Bar - only on main pages */}
            {!['profile', 'author-dashboard', 'premium-upgrade', 'streak-shop', 'quests', 'clubs', 'leaderboard', 'quotes', 'pet-avatar'].includes(appState) && (
              <div className={`flex-1 max-w-xs ${
                isDark ? 'bg-gray-800/90' : 'bg-white/90'
              } backdrop-blur-sm rounded-xl border ${isDark ? 'border-gray-700' : 'border-gray-200'} futuristic-font`}>
                <div className="flex items-center p-2">
                  <span className="text-gray-400 text-sm mr-2">🔍</span>
                  <input
                    type="text"
                    placeholder="Search..."
                    className={`flex-1 bg-transparent border-none outline-none text-sm ${
                      isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        )}

        {/* Page Content */}
        <div className={appState === 'quests' ? '' : 'pt-20'}>
          <AnimatePresence mode="wait">
            <motion.div
              key={appState}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ 
                duration: parseFloat(tokens.animation.normal) / 1000,
                ease: tokens.easing.easeInOut 
              }}
            >
              {renderCurrentScreen()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Addon Features */}
        {/* Daily Spin Wheel */}
        {user?.dailySpinAvailable && appState === 'home' && (
          <div className="fixed top-20 right-4 z-40">
            <AddonSpinWheelIndicator
              isDark={isDark}
              isAvailable={true}
              onClick={() => setShowSpinWheel(true)}
            />
          </div>
        )}

        {/* Spin Wheel Modal */}
        <AnimatePresence>
          {showSpinWheel && (
            <AddonSpinWheelBase
              isDark={isDark}
              isAvailable={user?.dailySpinAvailable || false}
              onReward={handleSpinWheelReward}
              onClose={() => setShowSpinWheel(false)}
            />
          )}
        </AnimatePresence>

        {/* Quiz Modal */}
        <AnimatePresence>
          {showQuiz && (
            <AddonSmartQuiz
              chapterTitle="Philosophy Chapter 3"
              questions={[]}
              isDark={isDark}
              onComplete={(score, xp) => {
                if (user) {
                  setUser({ ...user, xp: user.xp + xp });
                }
                setShowQuiz(false);
              }}
              onSkip={() => setShowQuiz(false)}
            />
          )}
        </AnimatePresence>

        {/* Mood-filtered content overlay */}
        {selectedMood && appState === 'home' && (
          <div className="fixed inset-0 z-40 bg-black/50" onClick={() => setSelectedMood(null)}>
            <div className={`h-full ${isDark ? 'bg-gray-900' : 'bg-gray-50'} pt-20`} onClick={(e) => e.stopPropagation()}>
              <div className="px-4 py-6">
                <div className="flex items-center justify-between mb-6">
                  <div className={`px-4 py-2 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <span className="text-2xl mr-2">{selectedMood.emoji}</span>
                    <span className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      {selectedMood.label} Books
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedMood(null)}
                    className={`p-3 rounded-xl transition-colors touch-manipulation ${isDark ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}
                  >
                    ✕
                  </button>
                </div>
                
                {/* Simple mood-filtered book list */}
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((book) => (
                    <div
                      key={book}
                      onClick={() => {
                        setSelectedMood(null);
                        navigateToReading();
                      }}
                      className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                        isDark 
                          ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' 
                          : 'bg-white border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <h3 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>
                        {selectedMood.label} Book {book}
                      </h3>
                      <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Perfect for your {selectedMood.label.toLowerCase()} mood
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation - Mobile Optimized */}
        {!['profile', 'author-dashboard', 'premium-upgrade', 'streak-shop', 'quests', 'clubs', 'leaderboard', 'quotes', 'pet-avatar'].includes(appState) && (
          <div 
            className={`fixed bottom-0 left-0 right-0 ${
              isDark ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-200'
            } border-t backdrop-blur-sm futuristic-font glass-effect safe-area-bottom`}
            style={{ 
              maxWidth: '100vw',
              width: '100%',
              margin: '0 auto'
            }}
          >
            <div className="flex items-center justify-around py-3 px-4 max-w-md mx-auto">
              {/* Library */}
              <button
                onClick={navigateToHome}
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200 touch-manipulation ${
                  appState === 'home' 
                    ? (isDark ? 'text-blue-400 tech-glow' : 'text-blue-600 tech-glow')
                    : (isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')
                }`}
              >
                <BookIcon 
                  size={22} 
                  color={appState === 'home' 
                    ? (isDark ? '#60A5FA' : '#2563EB')
                    : (isDark ? '#9CA3AF' : '#6B7280')
                  }
                />
                <span style={{ fontSize: '11px' }} className="leading-none font-medium">
                  Library
                </span>
              </button>

              {/* Read */}
              <button
                onClick={navigateToReading}
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200 touch-manipulation ${
                  appState === 'reading' 
                    ? (isDark ? 'text-blue-400 tech-glow' : 'text-blue-600 tech-glow')
                    : (isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')
                }`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all ${
                  appState === 'reading' 
                    ? 'bg-blue-500 neon-text' 
                    : (isDark ? 'bg-gray-700' : 'bg-gray-300')
                }`}>
                  <span className={`text-sm font-bold ${
                    appState === 'reading' ? 'text-white' : (isDark ? 'text-gray-400' : 'text-gray-600')
                  }`}>
                    A
                  </span>
                </div>
                <span style={{ fontSize: '11px' }} className="leading-none font-medium">
                  Read
                </span>
              </button>

              {/* Social Hub (combines Quests + Clubs) */}
              <button
                onClick={() => {
                  // Toggle between quests and clubs
                  if (appState === 'quests') {
                    navigateToClubs();
                  } else {
                    navigateToQuests();
                  }
                }}
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200 touch-manipulation ${
                  ['quests', 'clubs'].includes(appState)
                    ? (isDark ? 'text-blue-400 tech-glow' : 'text-blue-600 tech-glow')
                    : (isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')
                }`}
              >
                <div className="relative">
                  <span className="text-xl">
                    {appState === 'clubs' ? '👥' : '🎯'}
                  </span>
                  {/* Social indicator */}
                  <div className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
                    isDark ? 'bg-blue-400' : 'bg-blue-600'
                  } opacity-75`} />
                </div>
                <span style={{ fontSize: '11px' }} className="leading-none font-medium">
                  Social
                </span>
              </button>

              {/* Profile */}
              <button
                onClick={navigateToProfile}
                className={`flex flex-col items-center space-y-1 p-3 rounded-xl transition-all duration-200 touch-manipulation ${
                  appState === 'profile' 
                    ? (isDark ? 'text-blue-400 tech-glow' : 'text-blue-600 tech-glow')
                    : (isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-500 hover:text-gray-700')
                }`}
              >
                <div className="relative">
                  <UserIcon 
                    size={22} 
                    color={appState === 'profile' 
                      ? (isDark ? '#60A5FA' : '#2563EB')
                      : (isDark ? '#9CA3AF' : '#6B7280')
                    }
                  />
                  {user?.role === 'premium' && (
                    <span className="absolute -top-1 -right-1 text-xs neon-text">👑</span>
                  )}
                </div>
                <span style={{ fontSize: '11px' }} className="leading-none font-medium">
                  Profile
                </span>
              </button>
            </div>
          </div>
        )}


      </div>
      </SeasonalThemeProvider>
    </div>
  );
}
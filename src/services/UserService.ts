import { UserProfile, LearningHistoryItem, UserSettings, LessonType, UnitTopicProgress } from '../types';
import { GoogleSheetsService } from './GoogleSheetsService';

const USER_STORAGE_KEY = 'octareng_user_profile';
const ACCOUNTS_DB_KEY = 'octareng_student_accounts';
const ACTIVE_SESSION_KEY = 'octareng_session_active';

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  language: 'vi',
  notifications: true,
  soundEffects: true,
  bgMusic: false,
  reminderEnabled: true,
  reminderTime: '20:00'
};

export const DEFAULT_STUDENT_PROFILE: Omit<UserProfile, 'id' | 'email' | 'fullName' | 'className' | 'avatar'> = {
  level: 1,
  xp: 0,
  coins: 50,
  hearts: 5,
  maxHearts: 5,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedLessons: [],
  completedVocabulary: [],
  completedGrammar: [],
  completedReading: [],
  completedListening: [],
  completedWriting: [],
  completedSpeaking: [],
  lessonStars: {},
  lessonScores: {},
  unlockedUnits: [1],
  totalStudyTime: 0,
  badges: ['badge_first_step'],
  history: [],
  settings: DEFAULT_SETTINGS
};

export class UserService {
  public static getUser(): UserProfile {
    if (typeof window === 'undefined') {
      return {
        id: 'st_guest',
        fullName: 'Học Sinh',
        email: 'hocsinh@octareng.edu.vn',
        className: 'Lớp 8A1',
        avatar: '🚀',
        ...DEFAULT_STUDENT_PROFILE
      };
    }

    const stored = localStorage.getItem(USER_STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          return {
            ...DEFAULT_STUDENT_PROFILE,
            ...parsed,
            settings: {
              ...DEFAULT_SETTINGS,
              ...(parsed.settings || {})
            },
            unlockedUnits: Array.isArray(parsed.unlockedUnits) && parsed.unlockedUnits.length > 0 ? parsed.unlockedUnits : [1],
            completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
            completedVocabulary: Array.isArray(parsed.completedVocabulary) ? parsed.completedVocabulary : [],
            completedGrammar: Array.isArray(parsed.completedGrammar) ? parsed.completedGrammar : [],
            completedReading: Array.isArray(parsed.completedReading) ? parsed.completedReading : [],
            completedListening: Array.isArray(parsed.completedListening) ? parsed.completedListening : [],
            completedWriting: Array.isArray(parsed.completedWriting) ? parsed.completedWriting : [],
            completedSpeaking: Array.isArray(parsed.completedSpeaking) ? parsed.completedSpeaking : [],
            badges: Array.isArray(parsed.badges) ? parsed.badges : ['badge_first_step'],
            unlockedItems: Array.isArray(parsed.unlockedItems) ? parsed.unlockedItems : [],
            activeFrame: typeof parsed.activeFrame === 'string' ? parsed.activeFrame : undefined,
            activeTitle: typeof parsed.activeTitle === 'string' ? parsed.activeTitle : undefined,
            streakFreezeCount: typeof parsed.streakFreezeCount === 'number' ? parsed.streakFreezeCount : 0,
            unlockedCoinMilestones: Array.isArray(parsed.unlockedCoinMilestones) ? parsed.unlockedCoinMilestones : [],
            history: Array.isArray(parsed.history) ? parsed.history : [],
            lessonStars: parsed.lessonStars || {},
            lessonScores: parsed.lessonScores || {}
          };
        }
      } catch {
        // fallback
      }
    }

    const defaultUser: UserProfile = {
      id: 'st_demo',
      fullName: 'Bảo Anh',
      email: 'baoanh.lop8a1@gmail.com',
      className: 'Lớp 8A1',
      avatar: '🚀',
      ...DEFAULT_STUDENT_PROFILE
    };
    this.saveLocally(defaultUser);
    return defaultUser;
  }

  public static isSessionActive(): boolean {
    if (typeof window === 'undefined') return false;
    const sessionFlag = localStorage.getItem(ACTIVE_SESSION_KEY);
    const userProfile = localStorage.getItem(USER_STORAGE_KEY);
    return sessionFlag === 'true' && !!userProfile;
  }

  public static setSessionActive(user: UserProfile): UserProfile {
    if (typeof window === 'undefined') return user;
    const checkedUser = this.checkDailyStreakForUser(user);
    this.saveLocally(checkedUser);
    localStorage.setItem(ACTIVE_SESSION_KEY, 'true');
    return checkedUser;
  }

  public static logout(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  }

  public static saveLocally(user: UserProfile): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  }

  public static async saveUser(user: UserProfile, password?: string): Promise<void> {
    this.saveLocally(user);

    // Save account to local accounts database for multi-user support
    if (typeof window !== 'undefined' && user.email) {
      try {
        const rawAccounts = localStorage.getItem(ACCOUNTS_DB_KEY);
        const accounts = rawAccounts ? JSON.parse(rawAccounts) : {};
        accounts[user.email.toLowerCase()] = {
          user,
          password: password || accounts[user.email.toLowerCase()]?.password || ''
        };
        localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(accounts));
      } catch (e) {
        console.error('Error saving local account:', e);
      }
    }

    // Sync to Google Sheets via Google Apps Script Web App API
    GoogleSheetsService.syncStudentToSheet(user, password).catch(err => {
      console.log('Google Sheets sync background process:', err);
    });
  }

  private static getDaysDifference(dateStr1: string, dateStr2: string): number {
    if (!dateStr1 || !dateStr2) return 999;
    const d1 = new Date(dateStr1 + 'T00:00:00');
    const d2 = new Date(dateStr2 + 'T00:00:00');
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 999;
    const diffTime = d2.getTime() - d1.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  public static updateProfile(updates: Partial<UserProfile>): UserProfile {
    const user = this.getUser();
    const updated = { ...user, ...updates };
    this.saveUser(updated);
    return updated;
  }

  public static checkDailyStreak(): UserProfile {
    const user = this.getUser();
    return this.checkDailyStreakForUser(user);
  }

  public static checkDailyStreakForUser(user: UserProfile): UserProfile {
    const today = new Date().toISOString().split('T')[0];

    if (!user.lastActiveDate) {
      return user;
    }

    if (user.lastActiveDate === today) {
      return user;
    }

    const diffDays = this.getDaysDifference(user.lastActiveDate, today);

    let updatedStreak = user.streak || 0;
    let updatedStreakFreeze = user.streakFreezeCount || 0;

    if (diffDays > 1) {
      if (updatedStreakFreeze > 0) {
        // Protected by streak freeze!
        updatedStreakFreeze -= 1;
      } else {
        // Skipped 1 or more days -> Streak resets to 0 until completing a task again
        updatedStreak = 0;
      }
    }

    const updatedUser: UserProfile = {
      ...user,
      streak: updatedStreak,
      streakFreezeCount: updatedStreakFreeze,
      hearts: user.maxHearts // refill hearts on new day
    };

    if (updatedStreak !== user.streak || user.hearts !== user.maxHearts) {
      this.saveUser(updatedUser);
    }
    return updatedUser;
  }

  public static addRewards(xpGained: number, coinsGained: number): { user: UserProfile; leveledUp: boolean } {
    const user = this.getUser();
    let newXP = user.xp + xpGained;
    let newCoins = user.coins + coinsGained;
    let newLevel = user.level;
    let leveledUp = false;

    const xpForNextLevel = newLevel * 150;
    if (newXP >= xpForNextLevel) {
      newLevel += 1;
      leveledUp = true;
    }

    const updated = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel
    };

    this.saveUser(updated);
    return { user: updated, leveledUp };
  }

  public static deductHeart(): { user: UserProfile; outOfHearts: boolean } {
    const user = this.getUser();
    const newHearts = Math.max(0, user.hearts - 1);
    const updated = { ...user, hearts: newHearts };
    this.saveUser(updated);
    return { user: updated, outOfHearts: newHearts === 0 };
  }

  public static refillHearts(): UserProfile {
    const user = this.getUser();
    const updated = { ...user, hearts: user.maxHearts };
    this.saveUser(updated);
    return updated;
  }

  public static isEmailRegisteredLocally(email: string): boolean {
    if (typeof window === 'undefined' || !email) return false;
    const clean = email.trim().toLowerCase();
    try {
      // 1. Check local accounts database
      const raw = localStorage.getItem(ACCOUNTS_DB_KEY);
      if (raw) {
        const accounts = JSON.parse(raw);
        if (accounts && typeof accounts === 'object') {
          for (const key of Object.keys(accounts)) {
            if (key.trim().toLowerCase() === clean) {
              return true;
            }
            if (accounts[key]?.user?.email && accounts[key].user.email.trim().toLowerCase() === clean) {
              return true;
            }
          }
        }
      }

      // 2. Check current active stored profile
      const stored = localStorage.getItem(USER_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed?.email && parsed.email.trim().toLowerCase() === clean) {
          if (parsed.id !== 'st_guest' && parsed.id !== 'st_demo') {
            return true;
          }
        }
      }
    } catch (e) {
      console.error('Error checking local email existence:', e);
    }
    return false;
  }

  public static async checkEmailExists(email: string): Promise<boolean> {
    const clean = (email || '').trim().toLowerCase();
    if (!clean) return false;

    // 1. Check local storage
    if (this.isEmailRegisteredLocally(clean)) {
      return true;
    }

    // 2. Check remote Google Sheets / cloud database
    try {
      const existsOnSheet = await GoogleSheetsService.checkEmailExistsOnSheet(clean);
      if (existsOnSheet) {
        return true;
      }
    } catch (err) {
      console.warn('Error checking remote email existence:', err);
    }

    return false;
  }

  public static isValidGmail(email: string): boolean {
    const clean = (email || '').trim().toLowerCase();
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(clean);
  }

  public static async registerNewStudent(
    studentData: { fullName: string; className: string; email: string; avatar: string; password?: string }
  ): Promise<{ success: boolean; message: string; user?: UserProfile }> {
    const cleanEmail = (studentData.email || '').trim().toLowerCase();
    if (!cleanEmail) {
      return { success: false, message: 'Vui lòng nhập địa chỉ Gmail.' };
    }

    if (!this.isValidGmail(cleanEmail)) {
      return { success: false, message: 'Vui lòng nhập đúng địa chỉ Gmail có dạng @gmail.com.' };
    }

    // Step 1: Check if email already exists anywhere (locally or on remote sheet)
    const alreadyExists = await this.checkEmailExists(cleanEmail);
    if (alreadyExists || this.isEmailRegisteredLocally(cleanEmail) || !!this.getLocalAccount(cleanEmail)) {
      return {
        success: false,
        message: 'Gmail này đã được sử dụng. Vui lòng nhập Gmail mới hoàn toàn.'
      };
    }

    // Step 2: Create new student profile
    const newProfile: UserProfile = {
      id: `std_${Date.now()}`,
      fullName: studentData.fullName.trim(),
      email: cleanEmail,
      className: studentData.className.trim() || 'Lớp 8A1',
      avatar: studentData.avatar || '🚀',
      ...DEFAULT_STUDENT_PROFILE,
      coins: 100
    };

    // Step 3: Register to remote Google Sheets with duplicate safety
    const sheetRes = await GoogleSheetsService.registerStudentOnSheet(newProfile, studentData.password);
    if (sheetRes && sheetRes.success === false) {
      return {
        success: false,
        message: 'Gmail này đã được sử dụng. Vui lòng nhập Gmail mới hoàn toàn.'
      };
    }

    // Step 4: Save locally only upon confirmed unique registration
    this.saveLocally(newProfile);
    this.setSessionActive(newProfile);

    if (typeof window !== 'undefined') {
      try {
        const rawAccounts = localStorage.getItem(ACCOUNTS_DB_KEY);
        const accounts = rawAccounts ? JSON.parse(rawAccounts) : {};
        accounts[cleanEmail] = {
          user: newProfile,
          password: studentData.password || ''
        };
        localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(accounts));
      } catch (e) {
        console.error('Error saving local account:', e);
      }
    }

    return {
      success: true,
      message: 'Đăng ký tài khoản học sinh thành công!',
      user: newProfile
    };
  }

  public static async authenticateStudent(
    email: string,
    password: string,
    className?: string
  ): Promise<{ success: boolean; user?: UserProfile; message: string }> {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPassword = (password || '').trim();
    const cleanClassName = (className || '').trim() || 'Lớp 8';

    if (!cleanEmail) {
      return { success: false, message: 'Vui lòng nhập địa chỉ Gmail.' };
    }

    if (!this.isValidGmail(cleanEmail)) {
      return { success: false, message: 'Vui lòng nhập đúng địa chỉ Gmail có dạng @gmail.com.' };
    }

    if (!cleanPassword) {
      return { success: false, message: 'Vui lòng nhập mật khẩu.' };
    }

    // Step 1: Check in Local Accounts DB
    const localAcc = this.getLocalAccount(cleanEmail);
    if (localAcc && localAcc.user) {
      const storedPass = (localAcc.password || '').trim();
      if (storedPass) {
        if (storedPass === cleanPassword) {
          // Correct password -> Login into existing old account with all stats preserved
          if (cleanClassName && cleanClassName !== 'Lớp 8') {
            localAcc.user.className = cleanClassName;
          }
          const activeUser = this.setSessionActive(localAcc.user);
          this.saveLocally(localAcc.user);
          this.saveUser(localAcc.user, cleanPassword);
          return {
            success: true,
            user: activeUser,
            message: 'Đăng nhập thành công!'
          };
        } else {
          // Gmail exists locally, but password does not match -> DO NOT create new account
          return {
            success: false,
            message: 'Mật khẩu không đúng, vui lòng nhập lại.'
          };
        }
      } else {
        // Local account exists but had no password recorded: assign this password & log in
        localAcc.password = cleanPassword;
        if (cleanClassName && cleanClassName !== 'Lớp 8') {
          localAcc.user.className = cleanClassName;
        }
        this.saveUser(localAcc.user, cleanPassword);
        const activeUser = this.setSessionActive(localAcc.user);
        return {
          success: true,
          user: activeUser,
          message: 'Đăng nhập thành công!'
        };
      }
    }

    // Step 2: Query remote Google Sheets / Cloud Database if connected
    const gasUrl = GoogleSheetsService.getGasUrl();
    if (gasUrl) {
      try {
        const sheetRes = await GoogleSheetsService.fetchStudentFromSheet(cleanEmail, cleanPassword);
        
        if (sheetRes && sheetRes.success === true && sheetRes.user) {
          // Found on sheet with correct password!
          const studentProfile: UserProfile = {
            ...DEFAULT_STUDENT_PROFILE,
            ...(sheetRes.user as UserProfile),
            id: sheetRes.user.id || `std_${Date.now()}`,
            fullName: sheetRes.user.fullName || cleanEmail.split('@')[0],
            email: cleanEmail,
            className: (cleanClassName !== 'Lớp 8' ? cleanClassName : sheetRes.user.className) || 'Lớp 8',
            avatar: sheetRes.user.avatar || '🚀'
          };
          this.saveLocally(studentProfile);
          this.setSessionActive(studentProfile);
          this.saveUser(studentProfile, cleanPassword);
          return {
            success: true,
            user: studentProfile,
            message: 'Đăng nhập thành công!'
          };
        }

        if (sheetRes && sheetRes.message) {
          const msg = sheetRes.message.toLowerCase();
          if (msg.includes('mật khẩu') || msg.includes('password') || msg.includes('incorrect') || msg.includes('không chính xác') || msg.includes('không đúng')) {
            return {
              success: false,
              message: 'Mật khẩu không đúng, vui lòng nhập lại.'
            };
          }
        }

        // Check if email actually exists on the sheet -> wrong password
        const emailExistsOnSheet = await GoogleSheetsService.checkEmailExistsOnSheet(cleanEmail);
        if (emailExistsOnSheet) {
          return {
            success: false,
            message: 'Mật khẩu không đúng, vui lòng nhập lại.'
          };
        }
      } catch (err) {
        console.warn('Error authenticating with Google Sheets:', err);
      }
    }

    // Step 3: Check if email exists locally under any other key/stored profile
    if (this.isEmailRegisteredLocally(cleanEmail)) {
      return {
        success: false,
        message: 'Mật khẩu không đúng, vui lòng nhập lại.'
      };
    }

    // Step 4: Gmail does NOT exist yet -> AUTOMATICALLY create new student account!
    // Format a clean student name from email prefix
    const emailPrefix = cleanEmail.split('@')[0] || 'Học Sinh';
    const formattedName = emailPrefix
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Học Sinh';

    const newStudentProfile: UserProfile = {
      id: `std_${Date.now()}`,
      fullName: formattedName,
      email: cleanEmail,
      className: cleanClassName,
      avatar: '🚀',
      level: 1,
      xp: 0,
      coins: 0,
      hearts: 5,
      maxHearts: 5,
      streak: 1,
      lastActiveDate: new Date().toISOString().split('T')[0],
      completedLessons: [],
      completedVocabulary: [],
      completedGrammar: [],
      completedReading: [],
      completedListening: [],
      completedWriting: [],
      completedSpeaking: [],
      lessonStars: {},
      lessonScores: {},
      unlockedUnits: [1],
      totalStudyTime: 0,
      badges: [],
      unlockedItems: [],
      history: [],
      settings: DEFAULT_SETTINGS
    };

    // Save to local accounts database
    if (typeof window !== 'undefined') {
      try {
        const rawAccounts = localStorage.getItem(ACCOUNTS_DB_KEY);
        const accounts = rawAccounts ? JSON.parse(rawAccounts) : {};
        accounts[cleanEmail] = {
          user: newStudentProfile,
          password: cleanPassword
        };
        localStorage.setItem(ACCOUNTS_DB_KEY, JSON.stringify(accounts));
      } catch (e) {
        console.error('Error saving new student account:', e);
      }
    }

    // Register to Google Sheets if connected
    if (gasUrl) {
      try {
        await GoogleSheetsService.registerStudentOnSheet(newStudentProfile, cleanPassword);
      } catch (e) {
        console.warn('Error registering new student to Google Sheets:', e);
      }
    }

    // Save locally and activate session
    this.saveLocally(newStudentProfile);
    this.setSessionActive(newStudentProfile);

    return {
      success: true,
      user: newStudentProfile,
      message: 'Tạo tài khoản và đăng nhập thành công!'
    };
  }

  public static getLocalAccount(email: string): { user: UserProfile; password?: string } | null {
    if (typeof window === 'undefined' || !email) return null;
    const cleanEmail = email.trim().toLowerCase();
    try {
      const raw = localStorage.getItem(ACCOUNTS_DB_KEY);
      if (raw) {
        const accounts = JSON.parse(raw);
        if (accounts && typeof accounts === 'object') {
          if (accounts[cleanEmail]) return accounts[cleanEmail];
          for (const k of Object.keys(accounts)) {
            if (k.trim().toLowerCase() === cleanEmail) {
              return accounts[k];
            }
            if (accounts[k]?.user?.email && accounts[k].user.email.trim().toLowerCase() === cleanEmail) {
              return accounts[k];
            }
          }
        }
      }
    } catch (e) {
      console.error('Error fetching local account:', e);
    }
    return null;
  }

  public static recordLessonCompletion(
    lessonId: string, 
    lessonTitle: string, 
    unitTitle: string, 
    unitId: number,
    score: number, 
    xpEarned: number, 
    coinsEarned: number,
    lessonType?: LessonType
  ): { user: UserProfile; leveledUp: boolean } {
    const user = this.getUser();
    
    let stars = 1;
    if (score >= 90) stars = 3;
    else if (score >= 70) stars = 2;

    const updatedCompletedLessons = Array.from(new Set([...(user.completedLessons || []), lessonId]));
    const updatedStars = { ...(user.lessonStars || {}), [lessonId]: Math.max((user.lessonStars || {})[lessonId] || 0, stars) };
    const updatedScores = { ...(user.lessonScores || {}), [lessonId]: Math.max((user.lessonScores || {})[lessonId] || 0, score) };
    const updatedUnlockedUnits = Array.from(new Set([...(user.unlockedUnits || [1]), unitId, unitId + 1]));

    const vocabList = Array.from(user.completedVocabulary || []);
    const grammarList = Array.from(user.completedGrammar || []);
    const readingList = Array.from(user.completedReading || []);
    const listeningList = Array.from(user.completedListening || []);
    const writingList = Array.from(user.completedWriting || []);
    const speakingList = Array.from(user.completedSpeaking || []);

    if (lessonType === 'VOCABULARY' && !vocabList.includes(lessonId)) vocabList.push(lessonId);
    if (lessonType === 'GRAMMAR' && !grammarList.includes(lessonId)) grammarList.push(lessonId);
    if (lessonType === 'READING' && !readingList.includes(lessonId)) readingList.push(lessonId);
    if (lessonType === 'LISTENING' && !listeningList.includes(lessonId)) listeningList.push(lessonId);
    if (lessonType === 'WRITING' && !writingList.includes(lessonId)) writingList.push(lessonId);
    if (lessonType === 'SPEAKING' && !speakingList.includes(lessonId)) speakingList.push(lessonId);

    const newHistoryItem: LearningHistoryItem = {
      id: `h_${Date.now()}`,
      lessonId,
      lessonTitle,
      unitTitle,
      completedAt: new Date().toLocaleDateString('vi-VN'),
      score,
      xpEarned,
      coinsEarned
    };

    let newXP = user.xp + xpEarned;
    let newCoins = user.coins + coinsEarned;
    let newLevel = user.level;
    let leveledUp = false;

    if (newXP >= newLevel * 150) {
      newLevel += 1;
      leveledUp = true;
    }

    const today = new Date().toISOString().split('T')[0];
    let newStreak = user.streak || 0;
    if (user.lastActiveDate !== today) {
      if (!user.lastActiveDate) {
        newStreak = 1;
      } else {
        const diffDays = this.getDaysDifference(user.lastActiveDate, today);
        if (diffDays === 1) {
          newStreak = (user.streak || 0) + 1;
        } else {
          newStreak = 1;
        }
      }
    }

    const updatedUser: UserProfile = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel,
      streak: newStreak,
      lastActiveDate: today,
      completedLessons: updatedCompletedLessons,
      completedVocabulary: vocabList,
      completedGrammar: grammarList,
      completedReading: readingList,
      completedListening: listeningList,
      completedWriting: writingList,
      completedSpeaking: speakingList,
      lessonStars: updatedStars,
      lessonScores: updatedScores,
      unlockedUnits: updatedUnlockedUnits,
      totalStudyTime: (user.totalStudyTime || 0) + 5,
      history: [newHistoryItem, ...(user.history || [])]
    };
    
    GoogleSheetsService.syncStudentToSheet(updatedUser);
    this.saveUser(updatedUser);
    return { user: updatedUser, leveledUp };
  }

  public static getUnitTopicProgress(unitId: number): UnitTopicProgress {
    const user = this.getUser();
    const existing = user.unitTopicProgress?.[unitId];
    if (existing) return existing;
    return {
      unitId,
      vocabScore: 0,
      vocabularyScore: 0,
      grammarScore: 0,
      readingScore: 0,
      sentenceScore: 0,
      writingScore: 0,
      gameScore: 0,
      totalScore: 0,
      isCompleted: false,
      stars: 0,
      unlockedSections: ['VOCABULARY', 'GRAMMAR', 'READING', 'LISTENING', 'SENTENCE', 'WRITING', 'GAME']
    };
  }

  public static recordUnitTopicSectionCompletion(
    unitId: number,
    unitTitle: string,
    sectionType: 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game',
    sectionName: string,
    score: number, // 0 - 100
    xpEarned: number,
    coinsEarned: number
  ): { user: UserProfile; progress: UnitTopicProgress; leveledUp: boolean } {
    const user = this.getUser();
    const currentProgress = this.getUnitTopicProgress(unitId);

    const scoreKeyMap = {
      vocabulary: 'vocabularyScore',
      grammar: 'grammarScore',
      reading: 'readingScore',
      listening: 'listeningScore',
      sentence: 'sentenceScore',
      writing: 'writingScore',
      game: 'gameScore'
    } as const;

    const key = scoreKeyMap[sectionType];
    const oldScore = currentProgress[key] || 0;
    const newScore = Math.max(oldScore, score);

    const updatedUnitProgress: UnitTopicProgress = {
      ...currentProgress,
      [key]: newScore
    };

    const total = 
      (updatedUnitProgress.vocabularyScore || 0) +
      (updatedUnitProgress.grammarScore || 0) +
      (updatedUnitProgress.readingScore || 0) +
      (updatedUnitProgress.listeningScore || 0) +
      (updatedUnitProgress.sentenceScore || 0) +
      (updatedUnitProgress.writingScore || 0) +
      (updatedUnitProgress.gameScore || 0);

    updatedUnitProgress.totalScore = total;
    updatedUnitProgress.lastCompletedAt = new Date().toISOString();

    let stars = 0;
    if (total >= 500) stars = 3;
    else if (total >= 300) stars = 2;
    else if (total >= 150) stars = 1;
    updatedUnitProgress.stars = stars;

    if (total >= 300) {
      updatedUnitProgress.isCompleted = true;
    }

    const allUnitProgress = {
      ...(user.unitTopicProgress || {}),
      [unitId]: updatedUnitProgress
    };

    // Add to history
    const historyItem: LearningHistoryItem = {
      id: `ut_${unitId}_${sectionType}_${Date.now()}`,
      lessonId: `unit_${unitId}_${sectionType}`,
      lessonTitle: `Unit ${unitId}: ${sectionName}`,
      unitTitle: unitTitle,
      completedAt: new Date().toLocaleDateString('vi-VN'),
      score,
      xpEarned,
      coinsEarned
    };

    let newXP = user.xp + xpEarned;
    let newCoins = user.coins + coinsEarned;
    let newLevel = user.level;
    let leveledUp = false;

    if (newXP >= newLevel * 150) {
      newLevel += 1;
      leveledUp = true;
    }

    const today = new Date().toISOString().split('T')[0];
    let newStreak = user.streak || 0;
    if (user.lastActiveDate !== today) {
      if (!user.lastActiveDate) {
        newStreak = 1;
      } else {
        const diffDays = this.getDaysDifference(user.lastActiveDate, today);
        if (diffDays === 1) {
          newStreak = (user.streak || 0) + 1;
        } else {
          newStreak = 1;
        }
      }
    }

    const updatedUnlockedUnits = Array.from(new Set([...(user.unlockedUnits || [1]), unitId, unitId + 1]));

    const updatedUser: UserProfile = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel,
      streak: newStreak,
      lastActiveDate: today,
      unitTopicProgress: allUnitProgress,
      unlockedUnits: updatedUnlockedUnits,
      totalStudyTime: (user.totalStudyTime || 0) + 5,
      history: [historyItem, ...(user.history || [])]
    };

    GoogleSheetsService.syncStudentToSheet(updatedUser);
    this.saveUser(updatedUser);
    return { user: updatedUser, progress: updatedUnitProgress, leveledUp };
  }
}

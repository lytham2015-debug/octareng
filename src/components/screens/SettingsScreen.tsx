import React, { useState, useEffect } from 'react';
import { GoogleSheetsService, DEFAULT_GAS_SCRIPT } from '../../services/GoogleSheetsService';
import { 
  FileSpreadsheet, CheckCircle2, Copy, RefreshCw, Settings, ExternalLink, 
  XCircle, ShieldCheck, Bell, Clock, Volume2, Sparkles, Check, AlertTriangle, Smartphone, Info
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { UserService } from '../../services/UserService';
import { UserProfile } from '../../types';
import { 
  getDailyReminderMessage, 
  checkNotificationPermission, 
  requestNotificationPermission, 
  sendSystemNotification,
  isNotificationSupported 
} from '../../utils/reminderHelper';

interface SettingsScreenProps {
  user?: UserProfile;
  onUserUpdate?: (user: UserProfile) => void;
  onTriggerTestReminder?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  user: initialUser,
  onUserUpdate,
  onTriggerTestReminder
}) => {
  const currentUser = initialUser || UserService.getUser();
  const [gasUrl, setGasUrl] = useState(GoogleSheetsService.getGasUrl());
  const [copiedScript, setCopiedScript] = useState(false);
  const [testing, setTesting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<string | null>(null);

  // Daily Reminder Settings State
  const [reminderEnabled, setReminderEnabled] = useState<boolean>(
    currentUser.settings?.reminderEnabled ?? true
  );
  const [reminderTime, setReminderTime] = useState<string>(
    currentUser.settings?.reminderTime || '20:00'
  );
  const [reminderStatusMsg, setReminderStatusMsg] = useState<string | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<NotificationPermission | 'unsupported'>('default');

  // Check initial notification permission
  useEffect(() => {
    setPermissionStatus(checkNotificationPermission());
  }, []);

  const handleSave = () => {
    sounds.playClick();
    GoogleSheetsService.setGasUrl(gasUrl);
    setConnectionStatus('Đã lưu URL thành công!');
    setTimeout(() => setConnectionStatus(null), 3000);
  };

  const handleRequestPermission = async () => {
    sounds.playClick();
    const result = await requestNotificationPermission();
    setPermissionStatus(result);
    if (result === 'granted') {
      setReminderStatusMsg('Cấp quyền thông báo thành công! 🎉 Thiết bị đã sẵn sàng nhận thông báo nhắc học.');
      // Send a confirmation system notification
      const todayMsg = getDailyReminderMessage();
      await sendSystemNotification(todayMsg);
    } else if (result === 'denied') {
      setReminderStatusMsg('Quyền thông báo bị từ chối. Hãy mở cài đặt trình duyệt để cho phép nhé!');
    }
    setTimeout(() => setReminderStatusMsg(null), 4500);
  };

  const handleSaveReminderSettings = async (newEnabled: boolean, newTime: string) => {
    sounds.playClick();
    setReminderEnabled(newEnabled);
    setReminderTime(newTime);

    const updatedUser = UserService.updateProfile({
      settings: {
        ...currentUser.settings,
        reminderEnabled: newEnabled,
        reminderTime: newTime
      }
    });

    if (onUserUpdate) {
      onUserUpdate(updatedUser);
    }

    // Auto-request permission if toggling on and still in default state
    if (newEnabled && isNotificationSupported()) {
      const currentPerm = checkNotificationPermission();
      if (currentPerm === 'default') {
        const perm = await requestNotificationPermission();
        setPermissionStatus(perm);
        if (perm === 'granted') {
          setReminderStatusMsg('Đã bật nhắc học & cấp quyền thông báo hệ thống thành công! 🎉');
        } else {
          setReminderStatusMsg('Đã lưu giờ nhắc học! (Vui lòng cấp quyền thông báo để nhận chuông khi đóng app)');
        }
      } else {
        setReminderStatusMsg('Đã lưu cài đặt nhắc học tự động thành công! 🔔');
      }
    } else {
      setReminderStatusMsg('Đã lưu cài đặt nhắc học thành công! 🔔');
    }

    setTimeout(() => setReminderStatusMsg(null), 3500);
  };

  const handleTestReminder = async () => {
    sounds.playReminder();
    const todayMsg = getDailyReminderMessage();
    
    // 1. Send real OS notification
    const sent = await sendSystemNotification(todayMsg);
    
    // 2. Trigger in-app modal if registered
    if (onTriggerTestReminder) {
      onTriggerTestReminder();
    }

    if (sent) {
      setReminderStatusMsg(`Đã gửi thông báo hệ thống: "${todayMsg.title}" 📲 Kiểm tra thanh thông báo thiết bị nhé!`);
    } else {
      setReminderStatusMsg(`${todayMsg.emoji} ${todayMsg.title}: "${todayMsg.quote}"`);
    }
    setTimeout(() => setReminderStatusMsg(null), 5000);
  };

  const handleTestConnection = async () => {
    sounds.playClick();
    GoogleSheetsService.setGasUrl(gasUrl);
    setTesting(true);
    setConnectionStatus(null);

    const res = await GoogleSheetsService.testConnection(gasUrl);
    setTesting(false);
    setConnectionStatus(res.message);

    if (res.success) {
      sounds.playCorrect();
    }
  };

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(DEFAULT_GAS_SCRIPT);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 3000);
  };

  const todayReminder = getDailyReminderMessage();

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-sky-600 rounded-3xl p-6 sm:p-7 shadow-xl border border-indigo-400/30 flex items-center gap-4 text-white relative overflow-hidden">
        <div className="p-4 bg-white/20 text-white rounded-2xl border border-white/20 shrink-0 z-10">
          <Settings className="w-8 h-8" />
        </div>
        <div className="z-10">
          <h2 className="text-xl sm:text-2xl font-black">Cấu Hình Cài Đặt & Hệ Thống</h2>
          <p className="text-xs sm:text-sm text-indigo-100 font-medium mt-1">
            Cài đặt nhắc học hằng ngày và lưu trữ dữ liệu Firebase
          </p>
        </div>
        <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-white/10 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Daily Study Reminder Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-lg border-2 border-slate-200/90 space-y-5">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-50 text-amber-700 rounded-2xl border border-amber-200 shrink-0">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <span>🔔 Nhắc Học Tiếng Anh Tự Động</span>
                <span className="text-[10px] bg-amber-100 text-amber-900 font-black px-2.5 py-0.5 rounded-full border border-amber-200">
                  Giữ Streak 🔥
                </span>
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Tự động gửi thông báo hệ thống khi đến giờ hẹn (kể cả khi app ở nền hoặc đã đóng)
              </p>
            </div>
          </div>

          {/* Toggle Switch */}
          <button
            type="button"
            onClick={() => handleSaveReminderSettings(!reminderEnabled, reminderTime)}
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              reminderEnabled ? 'bg-amber-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                reminderEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {reminderEnabled ? (
          <div className="space-y-4 animate-fade-in">
            
            {/* Notification Permission Status Box */}
            <div className="rounded-2xl p-4 border transition-all text-xs font-medium space-y-2.5">
              {permissionStatus === 'granted' ? (
                <div className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 p-3.5 rounded-xl text-emerald-900">
                  <div className="p-1 bg-emerald-500 text-white rounded-full shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-black block text-sm text-emerald-950">
                      Đã cho phép thông báo trên thiết bị ✅
                    </span>
                    <p className="text-xs text-emerald-800 mt-0.5">
                      Hệ thống sẽ tự động phát thông báo kèm chuông thông báo mặc định của thiết bị khi đến giờ nhắc học. Không cần mở app bấm "Nghe thử"!
                    </p>
                  </div>
                </div>
              ) : permissionStatus === 'denied' ? (
                <div className="flex items-start gap-3 bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-rose-900">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-black block text-sm text-rose-950">
                      Thông báo đang bị chặn trong trình duyệt ⚠️
                    </span>
                    <p className="text-xs text-rose-800 mt-0.5">
                      Để nhận thông báo khi đóng app: Hãy chạm vào biểu tượng <strong>ổ khóa 🔒</strong> hoặc <strong>Cài đặt trang web</strong> cạnh thanh địa chỉ &gt; Chọn <strong>Cho phép thông báo</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-sky-50 border border-sky-200 p-3.5 rounded-xl text-sky-900">
                  <div className="flex items-start gap-2.5">
                    <Smartphone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-black block text-sm text-sky-950">
                        Cấp quyền thông báo để không bỏ lỡ Streak 🔔
                      </span>
                      <p className="text-xs text-sky-800 mt-0.5">
                        Cho phép OctarEng gửi thông báo đến thanh trạng thái điện thoại khi đến giờ hẹn.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRequestPermission}
                    className="shrink-0 px-4 py-2 bg-sky-600 hover:bg-sky-700 active:scale-95 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Cho phép thông báo</span>
                  </button>
                </div>
              )}
            </div>

            {/* Time Picker */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-amber-50/70 p-4 sm:p-5 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-amber-600 shrink-0" />
                <div>
                  <span className="text-xs sm:text-sm font-black text-slate-800 block">Chọn giờ nhắc học hằng ngày</span>
                  <span className="text-[11px] text-slate-500 font-medium">Hệ thống sẽ gửi câu nhắc dí dỏm, độc đáo mỗi ngày</span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="time"
                  value={reminderTime}
                  onChange={(e) => handleSaveReminderSettings(reminderEnabled, e.target.value)}
                  className="px-3.5 py-2.5 bg-white border-2 border-amber-300 rounded-xl text-sm font-black text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-xs"
                />
              </div>
            </div>

            {/* Quick time preset buttons */}
            <div className="flex items-center gap-2 flex-wrap text-xs font-semibold">
              <span className="text-slate-500 text-xs font-black mr-1">Khung giờ gợi ý:</span>
              {['07:00', '12:00', '19:00', '20:00', '21:00'].map((timePreset) => (
                <button
                  key={timePreset}
                  type="button"
                  onClick={() => handleSaveReminderSettings(true, timePreset)}
                  className={`px-3 py-1.5 rounded-xl border text-xs transition-all ${
                    reminderTime === timePreset
                      ? 'bg-amber-500 text-white font-black border-amber-600 shadow-xs scale-105'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {timePreset}
                </button>
              ))}
            </div>

            {/* Today's Witty Reminder Preview */}
            <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200/80 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-black text-amber-900 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Câu nhắc dí dỏm hôm nay (thay đổi mỗi ngày):</span>
              </div>
              <p className="text-xs font-bold text-slate-800 pl-1 leading-relaxed">
                {todayReminder.emoji} "{todayReminder.quote}"
              </p>
            </div>

            {/* Test notification button */}
            <div className="pt-1 flex items-center justify-between">
              <button
                type="button"
                onClick={handleTestReminder}
                className="px-4 py-2.5 bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 font-black text-xs rounded-2xl border border-amber-300 transition-all flex items-center gap-2 shadow-xs"
              >
                <Volume2 className="w-4 h-4 text-amber-700" />
                <span>Thử phát thông báo hệ thống & âm thanh 🔔</span>
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs font-medium text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-200 italic">
            Đã tắt nhắc học hằng ngày. Bật lại công tắc phía trên để nhận câu nhắc vui nhộn và không bỏ lỡ Streak nhé! 🔥
          </p>
        )}

        {/* Reminder Status Message Display */}
        {reminderStatusMsg && (
          <div className="p-4 bg-amber-100 text-amber-900 border border-amber-300 rounded-2xl text-xs font-black flex items-center gap-2.5 animate-fade-in shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{reminderStatusMsg}</span>
          </div>
        )}

      </div>

      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200">
        <h3 className="font-extrabold text-slate-900">Lưu trữ dữ liệu Firebase</h3>
        <p className="text-xs text-slate-500 mt-2">Tiến độ được lưu theo tài khoản Firebase. Google Sheets cũ đã được tắt để bảo vệ dữ liệu web thật.</p>
      </div>
    </div>
  );
};

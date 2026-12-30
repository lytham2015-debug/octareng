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
            Cài đặt nhắc học hằng ngày và kết nối Google Sheets lưu trữ dữ liệu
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

      {/* Main Google Sheets Settings Card */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200 space-y-5">
        
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">Google Sheets Web App URL</h3>
            <p className="text-xs text-slate-500 font-medium">Kết nối với Google Apps Script Web App để đồng bộ dữ liệu học tập</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Web App URL (kết thúc bằng /exec)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={gasUrl}
                onChange={(e) => setGasUrl(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={handleSave}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-extrabold text-xs rounded-2xl shadow-md transition-all cursor-pointer shrink-0"
              >
                Lưu URL
              </button>
            </div>
          </div>

          {/* Test connection & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testing}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-bold text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${testing ? 'animate-spin' : ''}`} />
              <span>{testing ? 'Đang kiểm tra kết nối...' : 'Kiểm tra kết nối'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyCode}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-bold text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer"
            >
              {copiedScript ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedScript ? 'Đã sao chép mã GAS!' : 'Sao chép mã Google Apps Script'}</span>
            </button>
          </div>

          {/* Connection Status feedback */}
          {connectionStatus && (
            <div className={`p-4 rounded-2xl text-xs font-bold flex items-center gap-2.5 animate-fade-in ${
              connectionStatus.includes('thành công') || connectionStatus.includes('Ready') 
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}>
              {connectionStatus.includes('thành công') || connectionStatus.includes('Ready') ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{connectionStatus}</span>
            </div>
          )}

          {/* Quick Guide */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-xs space-y-2 text-slate-600">
            <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Hướng dẫn triển khai Google Apps Script:
            </span>
            <ol className="list-decimal list-inside space-y-1 text-slate-600 text-[11px] leading-relaxed pl-1">
              <li>Mở Google Sheets mới &gt; Chọn <strong>Tiện ích mở rộng (Extensions)</strong> &gt; <strong>Apps Script</strong>.</li>
              <li>Dán mã đã sao chép từ nút ở trên vào trình soạn thảo.</li>
              <li>Bấm <strong>Triển khai (Deploy)</strong> &gt; <strong>Tùy chọn triển khai mới (New deployment)</strong>.</li>
              <li>Chọn loại <strong>Ứng dụng web (Web App)</strong> &gt; Ai có quyền truy cập: <strong>Bất kỳ ai (Anyone)</strong>.</li>
              <li>Sao chép <strong>URL ứng dụng web</strong> và dán vào ô nhập ở trên.</li>
            </ol>
          </div>
        </div>

      </div>

    </div>
  );
};

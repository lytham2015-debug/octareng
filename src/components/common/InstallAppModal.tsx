import React, { useState } from 'react';
import { X, Download, Smartphone, Laptop, CheckCircle2, Share2, MoreVertical, PlusSquare, ArrowRight, Sparkles } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: any;
  onInstalled: () => void;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  onInstalled
}) => {
  const [activeTab, setActiveTab] = useState<'iphone' | 'android' | 'desktop'>('iphone');
  const [isPrompting, setIsPrompting] = useState(false);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    sounds.playClick();
    if (deferredPrompt) {
      try {
        setIsPrompting(true);
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          sounds.playReward();
          onInstalled();
          onClose();
        }
      } catch (err) {
        console.log('Installation prompt error:', err);
      } finally {
        setIsPrompting(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-4 border-pink-200 transform animate-scale-up">
        
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 p-6 text-white relative">
          <button
            onClick={() => { sounds.playClick(); onClose(); }}
            className="absolute top-4 right-4 w-9 h-9 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-all"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg border-2 border-pink-200 shrink-0">
              <img src="/icon.svg" alt="OctarEng App Icon" className="w-13 h-13 rounded-xl" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-[11px] font-black text-amber-200 uppercase tracking-wide">
                <Sparkles className="w-3 h-3" />
                <span>Ứng Dụng PWA Tiện Lợi</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white leading-tight mt-1">
                OCTARENG
              </h3>
              <p className="text-xs text-pink-100 font-bold">
                Tạm biệt nỗi sợ Tiếng Anh: Tự tin luyện nói và hành trình chinh phục Tiếng Anh lớp 8
              </p>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* Direct Install Button if supported */}
          {deferredPrompt && (
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-2xl border-2 border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
              <div>
                <p className="text-sm font-black text-emerald-950 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  Trình duyệt hỗ trợ cài trực tiếp!
                </p>
                <p className="text-xs text-emerald-700 font-medium mt-0.5">
                  Bấm để đưa ứng dụng ra màn hình chính ngay.
                </p>
              </div>
              <button
                onClick={handleNativeInstall}
                disabled={isPrompting}
                className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 shrink-0 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>{isPrompting ? 'Đang cài đặt...' : 'Cài đặt ngay'}</span>
              </button>
            </div>
          )}

          {/* Platform Tabs */}
          <div>
            <p className="text-xs font-black text-slate-500 uppercase tracking-wider mb-2">
              Hướng dẫn cài đặt nhanh theo thiết bị:
            </p>
            <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => { sounds.playClick(); setActiveTab('iphone'); }}
                className={`py-2 px-1 text-center font-black text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'iphone'
                    ? 'bg-white text-rose-600 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone/iPad</span>
              </button>
              <button
                onClick={() => { sounds.playClick(); setActiveTab('android'); }}
                className={`py-2 px-1 text-center font-black text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'android'
                    ? 'bg-white text-rose-600 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android</span>
              </button>
              <button
                onClick={() => { sounds.playClick(); setActiveTab('desktop'); }}
                className={`py-2 px-1 text-center font-black text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'desktop'
                    ? 'bg-white text-rose-600 shadow-sm border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Máy tính</span>
              </button>
            </div>
          </div>

          {/* Guide Steps */}
          <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-3.5">
            {activeTab === 'iphone' && (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-pink-100 text-pink-700 font-black text-xs flex items-center justify-center shrink-0 border border-pink-200">
                    1
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Mở trình duyệt <b>Safari</b> trên iPhone và bấm biểu tượng <b>Chia sẻ</b> (<Share2 className="inline w-3.5 h-3.5 text-sky-600 mx-0.5 -mt-0.5" /> ở thanh dưới màn hình).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-pink-100 text-pink-700 font-black text-xs flex items-center justify-center shrink-0 border border-pink-200">
                    2
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Cuộn xuống và chọn mục <b className="text-pink-600">"Thêm vào Màn hình chính"</b> (<PlusSquare className="inline w-3.5 h-3.5 text-pink-600 mx-0.5 -mt-0.5" /> <i>Add to Home Screen</i>).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-pink-100 text-pink-700 font-black text-xs flex items-center justify-center shrink-0 border border-pink-200">
                    3
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Bấm <b>"Thêm"</b> (Add) ở góc trên bên phải màn hình để hoàn tất!
                  </p>
                </div>
              </>
            )}

            {activeTab === 'android' && (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 border border-emerald-200">
                    1
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Mở trình duyệt <b>Chrome</b> hoặc <b>Cốc Cốc</b> trên điện thoại.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 border border-emerald-200">
                    2
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Bấm nút <b>Menu 3 chấm</b> (<MoreVertical className="inline w-3.5 h-3.5 text-slate-600 mx-0.5 -mt-0.5" />) ở góc trên bên phải.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 font-black text-xs flex items-center justify-center shrink-0 border border-emerald-200">
                    3
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Chọn <b className="text-emerald-700">"Cài đặt ứng dụng"</b> hoặc <b>"Thêm vào Màn hình chính"</b> và xác nhận.
                  </p>
                </div>
              </>
            )}

            {activeTab === 'desktop' && (
              <>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 font-black text-xs flex items-center justify-center shrink-0 border border-sky-200">
                    1
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Trên thanh địa chỉ (URL) của trình duyệt <b>Chrome</b> hoặc <b>Edge</b>, tìm biểu tượng <b>Cài đặt ứng dụng</b> (<Download className="inline w-3.5 h-3.5 text-sky-600 mx-0.5 -mt-0.5" /> bên phải thanh địa chỉ).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-700 font-black text-xs flex items-center justify-center shrink-0 border border-sky-200">
                    2
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium pt-0.5">
                    Bấm nút <b>"Cài đặt"</b> để OctarEng chạy toàn màn hình mượt mà như một phần mềm độc lập!
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Benefits summary */}
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 bg-slate-100/80 px-3.5 py-2 rounded-xl border border-slate-200">
            <span>✨</span>
            <span>Sau khi cài, app chạy toàn màn hình, mượt mà và mở nhanh từ Màn hình chính!</span>
          </div>

          {/* Bottom Action Button */}
          <button
            onClick={() => { sounds.playClick(); onClose(); }}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Đã hiểu & Đóng</span>
            <ArrowRight className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
};

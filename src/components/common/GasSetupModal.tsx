import React, { useState } from 'react';
import { GoogleSheetsService, DEFAULT_GAS_SCRIPT } from '../../services/GoogleSheetsService';
import { UserService } from '../../services/UserService';
import { FileSpreadsheet, CheckCircle2, Copy, ExternalLink, RefreshCw, X, ShieldAlert } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface GasSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GasSetupModal: React.FC<GasSetupModalProps> = ({ isOpen, onClose }) => {
  const [gasUrl, setGasUrl] = useState(GoogleSheetsService.getGasUrl());
  const [copiedScript, setCopiedScript] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handleSaveUrl = async () => {
    sounds.playClick();
    GoogleSheetsService.setGasUrl(gasUrl);
    setTesting(true);
    setTestResult(null);

    const testRes = await GoogleSheetsService.testConnection(gasUrl);

    setTesting(false);
    setTestResult(testRes);
    if (testRes.success) {
      sounds.playCorrect();
    }
  };

  const handleCopyCode = () => {
    sounds.playClick();
    navigator.clipboard.writeText(DEFAULT_GAS_SCRIPT);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border-2 border-slate-100 max-h-[90vh] overflow-y-auto relative">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600">
            <FileSpreadsheet className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Cấu hình Google Sheets</h2>
            <p className="text-xs text-slate-500 font-medium">Lưu trữ dữ liệu học sinh qua Google Apps Script</p>
          </div>
        </div>

        {/* Enter Web App URL section */}
        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-5 space-y-3">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
            1. Dán URL Web App Google Apps Script
          </label>
          <input
            type="url"
            value={gasUrl}
            onChange={(e) => setGasUrl(e.target.value)}
            placeholder="https://script.google.com/macros/s/.../exec"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              onClick={handleSaveUrl}
              disabled={testing}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md border-b-4 border-emerald-800 active:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              {testing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              <span>Lưu & Kiểm tra kết nối</span>
            </button>
          </div>

          {testResult && (
            <div className={`p-3 rounded-xl text-xs font-semibold flex items-start gap-2 ${
              testResult.success ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
            }`}>
              {testResult.success ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" /> : <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />}
              <span>{testResult.message}</span>
            </div>
          )}
        </div>

        {/* Setup Instructions */}
        <div className="space-y-4 text-xs text-slate-600 border-t border-slate-200 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-800 text-sm">2. Hướng dẫn lấy Mã Google Apps Script</h3>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 text-indigo-700 font-bold rounded-xl border border-indigo-200 hover:bg-indigo-100 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedScript ? 'Đã sao chép!' : 'Sao chép Mã Script'}</span>
            </button>
          </div>

          <ol className="list-decimal list-inside space-y-2 leading-relaxed bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200 text-amber-950 font-medium">
            <li>Tạo một <b>Trang tính Google Sheets</b> mới.</li>
            <li>Đổi tên sheet đầu tiên thành <b>Students</b>.</li>
            <li>Vào menu <b>Tiện ích mở rộng (Extensions)</b> &rarr; <b>Apps Script</b>.</li>
            <li>Bấm <b>Sao chép Mã Script</b> ở trên và dán đè vào màn hình biên tập Apps Script.</li>
            <li>Nhấn <b>Triển khai (Deploy)</b> &rarr; <b>Triển khai dưới dạng ứng dụng web</b>.</li>
            <li>Chọn <i>"Người thực thi: Tôi"</i> và <i>"Ai có quyền truy cập: Bất kỳ ai (Anyone)"</i>.</li>
            <li>Bấm Triển khai, Cấp quyền, sau đó sao chép <b>URL ứng dụng web</b> dán vào ô ở bước 1.</li>
          </ol>

          <a
            href="https://sheets.new"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 font-bold underline"
          >
            <span>Mở Google Sheets mới (sheets.new)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Modal Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-colors"
          >
            Đóng cửa sổ
          </button>
        </div>

      </div>
    </div>
  );
};

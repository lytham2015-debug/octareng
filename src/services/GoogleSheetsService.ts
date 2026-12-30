import { UserProfile, LeaderboardUser } from '../types';

export const GAS_WEB_APP_KEY = 'octareng_gas_web_app_url';
export const DEFAULT_GAS_URL = 'https://script.google.com/macros/s/AKfycbxRGuXOru6oN9DSCuOb7Tii0WfzYK1iJ9hR9Lf561hBNiLPXm_dE8Ej6mqmxDO6mnKL/exec';

export const DEFAULT_GAS_SCRIPT = `/**
 * OctarEng Google Apps Script Backend (Google Sheets Storage)
 * Sheet Name: "Students"
 *
 * HƯỚNG DẪN CÀI ĐẶT:
 * 1. Mở Google Sheets (Trang tính Google) mới.
 * 2. Đổi tên Sheet1 thành "Students".
 * 3. Vào Tiện ích mở rộng (Extensions) -> Apps Script.
 * 4. Dán toàn bộ mã này vào và Lưu (Ctrl+S).
 * 5. Bấm Triển khai (Deploy) -> Triển khai dưới dạng ứng dụng web (New deployment).
 * 6. Chọn "Người thực thi: Tôi" (Execute as me) & "Ai có quyền truy cập: Bất kỳ ai" (Anyone).
 * 7. Bấm Triển khai, Cấp quyền và Sao chép URL ứng dụng Web (Web App URL).
 * 8. Dán URL vào mục Cấu hình Google Sheets trong OctarEng!
 */

var SHEET_NAME = "Students";

var HEADERS = [
  "studentId",
  "fullName",
  "class",
  "email",
  "passwordHash",
  "avatar",
  "xp",
  "coins",
  "hearts",
  "level",
  "currentUnit",
  "currentLesson",
  "completedLessons",
  "badges",
  "streakDays",
  "averageScore",
  "createdAt",
  "lastLogin",
  "updatedAt"
];

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function registerStudent(studentData) {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();
  var email = (studentData.email || "").toString().toLowerCase().trim();

  for (var i = 1; i < data.length; i++) {
    if ((data[i][3] || "").toString().toLowerCase().trim() === email) {
      return { success: false, message: "Email đã tồn tại trên hệ thống Google Sheets!" };
    }
  }

  var now = new Date().toISOString();
  var studentId = studentData.studentId || studentData.id || "st_" + Date.now();
  var rowValues = [
    studentId,
    studentData.fullName || "",
    studentData.class || studentData.className || "Lớp 8A1",
    email,
    studentData.passwordHash || studentData.password || "",
    studentData.avatar || "🚀",
    Number(studentData.xp) || 0,
    Number(studentData.coins) || 0,
    Number(studentData.hearts) || 5,
    Number(studentData.level) || 1,
    Number(studentData.currentUnit) || 1,
    studentData.currentLesson || "",
    JSON.stringify(studentData.completedLessons || []),
    JSON.stringify(studentData.badges || []),
    Number(studentData.streakDays) || Number(studentData.streak) || 1,
    Number(studentData.averageScore) || 100,
    studentData.createdAt || now,
    studentData.lastLogin || now,
    now
  ];

  sheet.appendRow(rowValues);
  return { success: true, message: "Đăng ký thành công!", studentId: studentId };
}

function loginStudent(email, password) {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();
  var cleanEmail = (email || "").toString().toLowerCase().trim();

  for (var i = 1; i < data.length; i++) {
    var sheetEmail = (data[i][3] || "").toString().toLowerCase().trim();
    if (sheetEmail === cleanEmail) {
      var passInSheet = (data[i][4] || "").toString();
      if (password && passInSheet && passInSheet !== password) {
        return { success: false, message: "Mật khẩu không chính xác!" };
      }

      function safeParse(val, fallback) {
        try { return JSON.parse(val); } catch(e) { return fallback; }
      }

      var userObj = {
        id: data[i][0] || ("st_" + i),
        studentId: data[i][0] || ("st_" + i),
        fullName: data[i][1] || "Học sinh",
        className: data[i][2] || "Lớp 8A1",
        email: data[i][3] || cleanEmail,
        avatar: data[i][5] || "🚀",
        xp: Number(data[i][6]) || 0,
        coins: Number(data[i][7]) || 0,
        hearts: Number(data[i][8]) || 5,
        maxHearts: 5,
        level: Number(data[i][9]) || 1,
        currentUnit: Number(data[i][10]) || 1,
        currentLesson: data[i][11] || "",
        completedLessons: safeParse(data[i][12], []),
        badges: safeParse(data[i][13], []),
        streak: Number(data[i][14]) || 1,
        streakDays: Number(data[i][14]) || 1,
        averageScore: Number(data[i][15]) || 100,
        lastActiveDate: data[i][17] ? data[i][17].toString().split("T")[0] : new Date().toISOString().split("T")[0]
      };

      // update last login time
      sheet.getRange(i + 1, 18).setValue(new Date().toISOString());

      return { success: true, user: userObj };
    }
  }

  return { success: false, message: "Không tìm thấy tài khoản học sinh!" };
}

function updateStudent(studentData) {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();
  var sId = studentData.studentId || studentData.id;
  var email = (studentData.email || "").toString().toLowerCase().trim();

  var foundRow = -1;
  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === sId || ((data[i][3] || "").toString().toLowerCase().trim() === email && email !== "")) {
      foundRow = i + 1;
      break;
    }
  }

  var now = new Date().toISOString();
  var rowValues = [
    sId || ("st_" + Date.now()),
    studentData.fullName || "",
    studentData.class || studentData.className || "Lớp 8A1",
    email,
    studentData.passwordHash || studentData.password || (foundRow > 0 ? data[foundRow-1][4] : ""),
    studentData.avatar || "🚀",
    Number(studentData.xp) || 0,
    Number(studentData.coins) || 0,
    Number(studentData.hearts) || 5,
    Number(studentData.level) || 1,
    Number(studentData.currentUnit) || 1,
    studentData.currentLesson || "",
    JSON.stringify(studentData.completedLessons || []),
    JSON.stringify(studentData.badges || []),
    Number(studentData.streakDays) || Number(studentData.streak) || 1,
    Number(studentData.averageScore) || 100,
    foundRow > 0 ? data[foundRow-1][16] : now,
    now,
    now
  ];

  if (foundRow > 0) {
    sheet.getRange(foundRow, 1, 1, rowValues.length).setValues([rowValues]);
  } else {
    sheet.appendRow(rowValues);
  }

  return { success: true, message: "Cập nhật học sinh thành công!" };
}

function saveLearningProgress(studentId, progressData) {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === studentId) {
      if (progressData.xp !== undefined) sheet.getRange(i + 1, 7).setValue(Number(progressData.xp));
      if (progressData.coins !== undefined) sheet.getRange(i + 1, 8).setValue(Number(progressData.coins));
      if (progressData.hearts !== undefined) sheet.getRange(i + 1, 9).setValue(Number(progressData.hearts));
      if (progressData.level !== undefined) sheet.getRange(i + 1, 10).setValue(Number(progressData.level));
      if (progressData.completedLessons) sheet.getRange(i + 1, 13).setValue(JSON.stringify(progressData.completedLessons));
      sheet.getRange(i + 1, 19).setValue(new Date().toISOString());
      return { success: true, message: "Đã lưu tiến trình học tập!" };
    }
  }

  return { success: false, message: "Không tìm thấy studentId" };
}

function loadStudentProgress(studentId) {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();

  for (var i = 1; i < data.length; i++) {
    if (data[i][0] === studentId) {
      return {
        success: true,
        progress: {
          studentId: data[i][0],
          xp: Number(data[i][6]) || 0,
          coins: Number(data[i][7]) || 0,
          hearts: Number(data[i][8]) || 5,
          level: Number(data[i][9]) || 1,
          completedLessons: data[i][12] ? JSON.parse(data[i][12]) : []
        }
      };
    }
  }

  return { success: false, message: "Không tìm thấy học sinh!" };
}

function getLeaderboard() {
  var sheet = getOrCreateSheet();
  var data = sheet.getDataRange().getValues();
  var students = [];

  for (var i = 1; i < data.length; i++) {
    if (data[i][0]) {
      students.push({
        id: data[i][0],
        name: data[i][1] || "Học sinh",
        email: data[i][3],
        className: data[i][2] || "Lớp 8A1",
        avatar: data[i][5] || "🚀",
        level: Number(data[i][9]) || 1,
        xp: Number(data[i][6]) || 0,
        coins: Number(data[i][7]) || 0,
        streak: Number(data[i][14]) || 1
      });
    }
  }

  students.sort(function(a, b) { return b.xp - a.xp; });
  return { success: true, leaderboard: students.slice(0, 50) };
}

function doGet(e) {
  var action = e ? e.parameter.action : "";
  if (action === "getLeaderboard") {
    return ContentService.createTextOutput(JSON.stringify(getLeaderboard()))
      .setMimeType(ContentService.MimeType.JSON);
  }

  return ContentService.createTextOutput(JSON.stringify({ status: "ok", message: "OctarEng Google Apps Script API Active" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var contents = JSON.parse(e.postData.contents);
    var action = contents.action;
    var result = { success: false, message: "Hành động không hợp lệ" };

    if (action === "test" || action === "ping") {
      result = { success: true, message: "Connected successfully" };
    } else if (action === "registerStudent" || action === "register") {
      result = registerStudent(contents.student || contents.user || contents);
    } else if (action === "loginStudent" || action === "login") {
      result = loginStudent(contents.email, contents.password);
    } else if (action === "updateStudent" || action === "update" || action === "syncUser") {
      result = updateStudent(contents.student || contents.user || contents);
    } else if (action === "saveLearningProgress") {
      result = saveLearningProgress(contents.studentId, contents.progress || contents);
    } else if (action === "loadStudentProgress") {
      result = loadStudentProgress(contents.studentId);
    } else if (action === "getLeaderboard") {
      result = getLeaderboard();
    } else if (action === "getUser") {
      result = loginStudent(contents.email, contents.password);
    }

    return ContentService.createTextOutput(JSON.stringify(result))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;

export class GoogleSheetsService {
  public static getGasUrl(): string {
    if (typeof window === 'undefined') return DEFAULT_GAS_URL;
    const stored = localStorage.getItem(GAS_WEB_APP_KEY);
    if (stored && stored.trim().length > 0) {
      return stored.trim();
    }
    return DEFAULT_GAS_URL;
  }

  public static setGasUrl(url: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(GAS_WEB_APP_KEY, url.trim());
  }

  public static async sendGasRequest(payload: any): Promise<any> {
    const gasUrl = this.getGasUrl();
    if (!gasUrl) return null;

    // 1. Try local server proxy first (avoids browser CORS & redirects)
    try {
      const proxyRes = await fetch('/api/sheets/proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gasUrl, payload })
      });
      if (proxyRes.ok) {
        const data = await proxyRes.json();
        if (data && (data.success !== undefined || data.status !== undefined || data.leaderboard !== undefined || data.user !== undefined)) {
          return data;
        }
      }
    } catch {
      // Fallback to direct fetch
    }

    // 2. Fallback to direct fetch
    try {
      const directRes = await fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return await directRes.json();
    } catch (err) {
      console.warn('Direct GAS fetch error:', err);
      return null;
    }
  }

  public static async testConnection(targetUrl?: string): Promise<{ success: boolean; message: string }> {
    const url = targetUrl !== undefined ? targetUrl.trim() : this.getGasUrl();
    if (!url) {
      return { success: false, message: '❌ Connection failed' };
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'test' })
      });

      const resData = await response.json();
      if (resData && (resData.success === true || resData.status === 'ok')) {
        return { success: true, message: '✅ Connected successfully' };
      }
      return { success: false, message: '❌ Connection failed' };
    } catch (error) {
      console.error('Error testing Google Sheets GAS connection:', error);
      return { success: false, message: '❌ Connection failed' };
    }
  }

  public static async checkEmailExistsOnSheet(email: string): Promise<boolean> {
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanEmail) return false;

    try {
      // Check 1: Query loginStudent / getUser endpoint on Sheet
      const res = await this.sendGasRequest({
        action: 'loginStudent',
        email: cleanEmail
      });

      if (res) {
        if (res.success === true && res.user) {
          return true;
        }
        if (res.message && typeof res.message === 'string') {
          const msg = res.message.toLowerCase();
          if (msg.includes('mật khẩu') || msg.includes('đã tồn tại') || msg.includes('password') || msg.includes('already exists')) {
            return true;
          }
        }
      }

      // Check 2: Check in current leaderboard list from sheet
      const leaderboard = await this.fetchLeaderboardFromSheet();
      if (Array.isArray(leaderboard) && leaderboard.length > 0) {
        const found = leaderboard.some(s => (s.email || '').toString().trim().toLowerCase() === cleanEmail);
        if (found) return true;
      }
    } catch (err) {
      console.warn('Error verifying email on Google Sheets:', err);
    }

    return false;
  }

  public static async registerStudentOnSheet(user: UserProfile, password?: string): Promise<{ success: boolean; message?: string; studentId?: string }> {
    const gasUrl = this.getGasUrl();
    if (!gasUrl) {
      return { success: true, message: 'Đã lưu cục bộ.' };
    }

    try {
      const res = await this.sendGasRequest({
        action: 'registerStudent',
        student: user,
        password: password || ''
      });

      if (res) {
        if (res.success === false) {
          return {
            success: false,
            message: res.message || 'Gmail này đã được sử dụng. Vui lòng nhập Gmail mới hoàn toàn.'
          };
        }
        return {
          success: true,
          message: res.message || 'Đăng ký thành công!',
          studentId: res.studentId
        };
      }
    } catch (error) {
      console.error('Error registering student on Google Sheets via GAS:', error);
    }

    return { success: true };
  }

  public static async syncStudentToSheet(user: UserProfile, password?: string): Promise<boolean> {
    const gasUrl = this.getGasUrl();
    if (!gasUrl) {
      console.log('Google Apps Script URL is not set. Saving locally.');
      return false;
    }

    try {
      const resData = await this.sendGasRequest({
        action: 'updateStudent',
        student: user,
        password
      });

      return resData && resData.success === true;
    } catch (error) {
      console.error('Error syncing student data to Google Sheets via GAS:', error);
      return false;
    }
  }

  public static async fetchStudentFromSheet(email: string, password?: string): Promise<{ success: boolean; user?: Partial<UserProfile>; message?: string }> {
    const gasUrl = this.getGasUrl();
    if (!gasUrl) {
      return { success: false, message: 'Chưa cấu hình Google Apps Script URL' };
    }

    try {
      const resData = await this.sendGasRequest({
        action: 'loginStudent',
        email,
        password
      });

      if (resData) return resData;
      return { success: false, message: 'Lỗi kết nối tới Google Sheets' };
    } catch (error: any) {
      console.error('Error fetching student from Google Sheets:', error);
      return { success: false, message: error.message || 'Lỗi kết nối tới Google Sheets' };
    }
  }

  public static async fetchLeaderboardFromSheet(): Promise<LeaderboardUser[]> {
    const gasUrl = this.getGasUrl();
    if (!gasUrl) return [];

    try {
      let data: any = await this.sendGasRequest({ action: 'getLeaderboard' });

      // Fallback to GET if POST didn't return valid leaderboard
      if (!data || !data.success || !Array.isArray(data.leaderboard)) {
        const url = `${gasUrl}?action=getLeaderboard`;
        const getRes = await fetch(url);
        data = await getRes.json();
      }

      if (data && data.success && Array.isArray(data.leaderboard)) {
        return data.leaderboard.map((item: any, index: number) => ({
          id: item.id || `st_${index}`,
          name: item.name || item.fullName || 'Học sinh',
          email: item.email || item.emailStr || '',
          className: item.className || item.class || 'Lớp 8A1',
          avatar: item.avatar || '🚀',
          level: Number(item.level) || 1,
          xp: Number(item.xp) || 0,
          rank: index + 1,
          weeklyStreak: Number(item.streak) || Number(item.weeklyStreak) || 1
        }));
      }
    } catch (error) {
      console.error('Error fetching leaderboard from Google Sheets:', error);
    }
    return [];
  }
}


# OctarEng – Bản thử nghiệm Firebase

**Không phải web chính thức.** Đây là bản sao độc lập từ ZIP người dùng cung cấp. Không merge, push, deploy hoặc truy cập dữ liệu Google Sheets cũ. Không cần tài khoản Firebase thật để chạy chế độ mặc định.

## 1. Chạy trên Mac / máy tính cá nhân

Yêu cầu: Node.js 22 trở lên, npm, JDK 21 trở lên (Firebase CLI 14), Internet để tải dependencies và emulator ở lần đầu.

Mở thư mục `octareng-firebase-test` bằng VS Code. Mở 2 terminal.

**Terminal 1:**
```bash
npm ci
npm run emulators
```
Đợi thông báo All emulators ready. Auth ở cổng 9099; Firestore ở cổng 8080. Project ID giả lập: `demo-octareng-test`.

**Terminal 2:**
```bash
npm run dev
```
Mở http://localhost:3101 (hoặc http://127.0.0.1:3101). Dữ liệu và phiên đăng nhập tách biệt khỏi web thật. Dùng email, mật khẩu giả để thử.

Dữ liệu giả lập mặc định mất khi dừng emulator; nếu muốn giữ, chạy lệnh sau thay cho npm run emulators:
```bash
npx firebase emulators:start --project demo-octareng-test --only auth,firestore --export-on-exit=./.firebase-test-data --import=./.firebase-test-data
```
Lần đầu nếu chưa có thư mục dữ liệu thì bỏ cờ --import. Không commit thư mục này. Firebase CLI UI mặc định tắt để tránh yêu cầu tải thêm giao diện emulator. Có thể bật ở firebase.json nếu muốn.

## 2. Chức năng mới

- Tạo tài khoản email + mật khẩu qua Firebase; lưu hồ sơ học sinh bằng UID.
- Đăng nhập và báo lỗi; Google OAuth popup qua Firebase (cần kiểm thử trên cloud test).
- Forgot Password gửi yêu cầu đặt lại mật khẩu. Emulator ghi link giả lập ở terminal, không gửi email thật.
- Firebase quản lý phiên đăng nhập; tải lại trang khôi phục hồ sơ từ Firestore. Đăng xuất chờ đồng bộ tiến độ.
- Firestore collection `students/{uid}`: chỉ chủ tài khoản được get/create/update hồ sơ của mình. Không cho liệt kê toàn bộ hồ sơ, xóa hồ sơ, hoặc giả mạo UID/email người dùng khác.
- Điểm, XP, xu, tim, bài đã hoàn thành, lịch sử và cài đặt thuộc UserProfile được lưu. Lịch sử câu hỏi/study reminder lưu riêng theo UID trên trình duyệt như cũ, không đồng bộ đa thiết bị.
- Không ghi mật khẩu vào Local Storage, Firestore hay Google Sheets. Không đọc tài khoản legacy, không tự di chuyển dữ liệu cũ.
- Giao diện đăng nhập tập trung, có nút Google, đăng ký, quên mật khẩu. Giữ logo OctarEng, phối màu và giao diện học sau đăng nhập.

## 3. Kết nối Firebase CLOUD TEST (chỉ khi muốn test dịch vụ thật)

Không sử dụng project production. Tạo Firebase project riêng (ví dụ octareng-staging-xxxx), thêm ứng dụng Web, lấy Web app config.
Trong Firebase Console của **project test**:
1. Authentication > Sign-in method: Enable Email/Password & Google, chọn support email.
2. Authentication > Settings > Authorized domains: thêm localhost và domain staging nếu có.
3. Firestore Database: tạo database rồi dán nội dung firestore.rules vào Rules và Publish **ở project test**.
4. Tạo .env.local (không commit) từ các trường mẫu:

```dotenv
VITE_FIREBASE_MODE=cloud-test
VITE_FIREBASE_PROJECT_ID=your-test-project-id
VITE_FIREBASE_API_KEY=your-web-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-test-project-id.firebaseapp.com
VITE_FIREBASE_APP_ID=your-web-app-id
```

Khởi động lại npm run dev. Dừng cloud-test bằng cách xóa cấu hình VITE_FIREBASE_MODE hoặc chuyển thành emulator. Không gửi service account hay private key cho ai. Web API key không phải service account.

## 4. Kiểm thử

```bash
npm run lint
npm run build
# Khi emulator đang chạy:
npm run test:auth
```

Bài test tự động dùng email giả, kiểm thử: tạo tài khoản, lưu tiến độ, truy cập chưa đăng nhập, sai mật khẩu, khôi phục tài khoản & tiến độ, password reset request, cách ly A/B, không cho list collection, không giả UID/email, trùng email. 9/9 nhóm kiểm tra đã qua.
Browser smoke test (thêm Python + playwright, Chromium):
```bash
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser_smoke.py
```
Đã kiểm thử 5 nhóm giao diện: đăng ký/xác nhận mật khẩu, tải lại và restore session, đồng bộ/đăng xuất, sai mật khẩu/reset request/đăng nhập đúng, giao diện mobile. Xem previews/ để xem giao diện đã render.

## 5. Việc còn lại, trước khi merge web thật

- Google OAuth đã tích hợp nhưng bài thử popup bị chặn khi môi trường kiểm thử không tải được apis.google.com/js/api.js; chưa xác nhận đăng nhập Google thành công. Email reset chỉ kiểm tra yêu cầu và link giả lập, chưa thử việc gửi email thật. Cần project Firebase Cloud Test riêng để xác minh.
- Không di chuyển dữ liệu/tài khoản thật. Tài khoản cũ của web không tự động xuất hiện ở Firebase; cần phương án migration được phê duyệt (không tái sử dụng mật khẩu dạng plaintext).
- Bảng xếp hạng liên học sinh và Google Sheets tạm tắt để tránh lộ dữ liệu/hit hệ thống thật. Nếu cần, thêm dữ liệu leaderboard tối thiểu & chính sách quyền thích hợp trên cloud test; không mở đọc collection students.
- Hồ sơ hiện sử dụng snapshot toàn phần, chưa giải quyết xung đột khi học trên nhiều thiết bị đồng thời. XP chưa có xác thực server-side chống gian lận. Các API AI cũ chưa thêm kiểm tra ID token server-side; Authentication bảo vệ luồng UI/Firestore, không tự bảo vệ mọi Express endpoint. Chưa test toàn bộ tính năng học/AI, bảo mật và tải production.
- Firebase Authentication email chưa yêu cầu xác minh địa chỉ mail. Cần xác định yêu cầu xác minh email, chính sách quyền riêng tư đối với học sinh trước production.
- Chỉ khi người dùng duyệt: tạo branch riêng để review diff, chạy regression test chung, test Firebase staging, rồi mới xem xét merge/deploy.

## 6. Các file chính

- src/services/FirebaseService.ts – Emulator mặc định, cloud test qua env, Auth + Firestore.
- src/services/UserService.ts – tích hợp Auth & lưu UserProfile, giữ hàm xử lý học tập hiện có.
- src/App.tsx – xác thực phiên, điều hướng, đăng xuất.
- src/components/screens/LoginScreen.tsx và RegisterScreen.tsx – giao diện.
- firestore.rules, firebase.json – chính sách dữ liệu và môi trường test.
- tests/firebase.integration.ts, tests/browser_smoke.py – test.
- package-lock.json – dùng npm ci thay cho bun.lock của bản gốc.

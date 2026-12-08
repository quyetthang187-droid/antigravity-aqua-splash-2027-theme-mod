# Antigravity Custom Theme — Aqua Splash 2027 (PANTONE 14-4812) Rust Edition

Trình tùy biến giao diện **Aqua Splash — PANTONE 14-4812 (`#85CED1`, Color of the Year 2027)** dựng trên kiến trúc **Rust Native CLI + Silent Daemon + Lazy HTTP Media Server** cho **Antigravity** mà **không sửa file cài đặt gốc (`app.asar`)** và **tuyệt đối không đè lên các tác vụ, khung chat hay trình duyệt tích hợp**.

---

## Điểm nâng cấp so với bản `aqua-splash.zip` cũ

| Vấn đề ở bản `aqua-splash.zip` cũ | Giải pháp ở bản Aqua Splash 2027 Rust Edition |
| :--- | :--- |
| Chèn `#aqua-splash-root` ở `z-index: 2147483000` + `mix-blend-mode` **đè lên toàn bộ tác vụ, chữ & nút** | Nền artwork + hiệu ứng gợn nước GPU (`#agy-aqua-fx`) nằm hoàn toàn ở **`z-index: 0` phía sau UI**; thẻ trả lời AI, chat bubble, composer, sidebar & task nằm phía trên (`z-index: 1–3`) với độ tương phản sắc nét |
| Chạy vòng lặp JS `putImageData` từng pixel trên CPU gây giật, nóng máy | **0 vòng lặp CPU**, **0 `:has()`**, **0 live `backdrop-filter: blur(...)`**; dùng kính mờ pre-bake trên canvas offscreen + chuyển động CSS GPU (`transform`/`opacity`) tự dừng khi ẩn cửa sổ (`document.hidden`) |
| Che mất khung Split Browser khi mở webview bên phải | Cắt lỗ chính xác (`data-has-browser-hole` + `evenodd` `clip-path`) giữ trình duyệt nhúng sắc nét 100% |
| Phải sửa shortcut thủ công `--remote-debugging-port=9222`, cần Node >= 22 và giữ cửa sổ terminal chạy | **Cài 1 chạm qua `agy-theme.bat` / `scripts/install-win.ps1`**: tự biên dịch/chạy binary Rust native (`agy-theme.exe` + `agy-theme-daemon.exe`, ~1.6 MB RAM), tự gắn cờ CDP vào shortcut, tự đăng ký Windows Task Scheduler chạy ngầm không cửa sổ console |
| Không có giao diện chỉnh trực tiếp | Có nút **Custom theme** ngay trên thanh bên trái để mở **Aqua Splash 2027 Studio**: đổi 4 preset, chỉnh Dim/Blur, bật/tắt gợn nước Aqua, đổi viền khung nhập liệu, avatar User/Agent, tải ảnh tĩnh hoặc video `.mp4`/`.webm` động, câu chào custom, voice báo xong tác vụ |

---

## Bộ 6 Preset PANTONE 14-4812 Aqua Splash (`#85CED1`) đi kèm

1. **Aqua Splash 2027** *(Mặc định)* — Đầm pha lê sunlit lagoon rực rỡ với tia sáng caustic chuẩn PANTONE 14-4812 (`#85CED1`) + Electric Aqua (`#00F5E4`), bong bóng nước trong suốt & kính mờ sapphire sắc nét.
2. **Aqua Prism Aurora** — Dải lụa kính lỏng phát sáng kết hợp Aqua Splash (`#85CED1`), neon cyan (`#26F7EC`) và ánh nắng champagne (`#FFE285`).
3. **Coral Lagoon 2027** — Phối sắc xanh ngọc Aqua Splash hòa quyện hoàng hôn san hô hồng đào (`#FF7E96` / `#FFAB76`) ấm áp, rực rỡ.
4. **Bioluminescent Reef** — Đại dương đêm sâu phát quang xanh ngọc × tím sứa cực quang (`#00F5E4` × `#C084FC`), cực kỳ dịu mắt cho phiên code khuya.
5. **Aqua Crystal Light** — Chế độ sáng Sea-Glass nắng ban mai (`isLight: true`), mực chữ xanh sâu `#042830` rõ nét.
6. **Aqua Pure Flow** — Gradient CSS thuần PANTONE 14-4812 siêu nhẹ không ảnh nền, tối ưu tuyệt đối cho pin & RAM.

### Tính năng tương tác & trải nghiệm tích hợp (tất cả ở `z-index: 0`, không đè UI)
- **Đổi sắc đại dương theo giờ (Day/Night Ocean Cycle):** Tự động đổi preset theo giờ hệ thống (`Sáng → Aqua Crystal Light`, `Trưa/Chiều → Aqua Splash 2027`, `Hoàng hôn → Coral Lagoon 2027`, `Đêm → Bioluminescent Reef`).
- **Âm thanh đại dương tập trung code (Ocean Focus Ambience):** 3 chế độ âm thanh tổng hợp thuần Web Audio API (`Sóng biển`, `Mưa nước`, `Đáy biển`) 0 MB file nặng — bật/tắt ngay trong Studio hoặc bằng biểu tượng `🌊` ngay trên nút **Custom theme** ở sidebar trái.
- **Sóng nước khi Click + Ánh nước theo chuột + Nhịp sóng khi AI chạy + Chuông giọt nước pha lê** khi tác vụ hoàn thành.
- **Bộ Avatar giọt nước pha lê 2027** đồng bộ cho User & AI Agent + **Chữ chào Neon Aqua chuyển sắc** mượt mà.
- **Phím tắt mở nhanh Studio:** Nhấn **`Ctrl + Shift + T`** hoặc bấm **Custom theme** ở sidebar trái.

Ngoài ra bạn có thể chuyển sang tab **Video động** trong **Aqua Splash 2027 Studio** để nạp bất kỳ video `.mp4` / `.webm` nào — Rust Local HTTP Media Server (`127.0.0.1:47821`) sẽ stream mượt mà qua `Range 206` và chống trùng lặp theo MD5.

---

## Hướng dẫn cài đặt (tương tự `antigravity-custom-theme-mod`)

### Cách nhanh nhất trên Windows: Launcher tương tác

Chạy trực tiếp **`agy-theme.bat`** ở thư mục gốc (hoặc gọi từ PowerShell):

```powershell
.\agy-theme.bat install
```

Hoặc nhấp đúp `agy-theme.bat` để mở menu chọn `[1] Cai dat & chay ngam tu dong`.
Binary release đã được biên dịch sẵn trong `target/release/` (`agy-theme.exe` & `agy-theme-daemon.exe`) — **không cần Node.js hay Python khi chạy**.

### Cài đặt qua PowerShell / CLI trực tiếp

1. **Cài đặt tự khởi động và bật daemon nền (Windows):**

```powershell
powershell -ExecutionPolicy Bypass -File ".\scripts\install-win.ps1"
```

Lệnh trên sẽ:
- Kiểm tra/đóng gói `dist/theme_payload.js` (Lazy HTTP).
- Tự động gắn cờ `--remote-debugging-port=0` vào các shortcut `Antigravity.exe` nếu thiếu.
- Đăng ký Windows Scheduled Task `AntigravityCustomTheme` (có fallback Startup `.lnk`) chạy `agy-theme-daemon.exe` ngầm không cửa sổ console.

> **Lưu ý:** Nếu lần đầu Antigravity chưa mở kèm cổng CDP (`DevToolsActivePort`), hãy **thoát hẳn Antigravity** (chuột phải icon khay hệ thống -> Quit) rồi mở lại từ Start Menu / Desktop shortcut.

2. **Trên macOS / Linux:**

```bash
bash scripts/install-unix.sh
```

3. **Kiểm tra trạng thái & nghiệm thu live CDP:**

```powershell
.\target\release\agy-theme.exe status
.\target\release\agy-theme.exe verify
.\target\release\agy-theme.exe themes
```

Khi `verify` báo `PASS` (`themeActive: true`, `hasLiveBlurRule: false`, `hasSelectorCount: 0`, `settingsTriggerPresent: true`), hãy bấm mục **Custom theme** ở thanh bên trái Antigravity để tùy chỉnh trực tiếp!

---

## Gỡ cài đặt sạch sẽ

Dừng daemon nền, gỡ Scheduled Task / LaunchAgent / systemd và khôi phục giao diện gốc Antigravity ngay lập tức:

```powershell
.\agy-theme.bat uninstall
```

---

## Tự biên dịch lại từ mã nguồn (tùy chọn)

Chỉ cần Rust toolchain (`cargo`) khi bạn muốn chỉnh sửa code Rust:

```powershell
cargo build --release
.\target\release\agy-theme.exe build
cargo test
```

## Bonus: VS Code / Editor Color Theme (`vscode-extension/`)

Thư mục `vscode-extension/` đi kèm 2 theme màu chuẩn PANTONE 14-4812 (`Aqua Splash Deep` & `Aqua Splash Light`) dành riêng cho trình soạn thảo VS Code (nếu muốn sinh lại: `node vscode-extension/build-theme.js`).

---

## Giấy phép

Phát hành theo giấy phép **MIT** — phát triển trên nền kiến trúc Rust CDP Engine của [antigravity-custom-theme-mod](LICENSE).

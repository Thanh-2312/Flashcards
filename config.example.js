/**
 * =========================================================================
 * MẪU CẤU HÌNH BÍ MẬT CỤC BỘ (CONFIG TEMPLATE)
 * =========================================================================
 * File cấu hình thật config.js nằm trong .gitignore để bảo mật API Key cá nhân.
 * Lưu ý: Cấu hình kết nối Supabase (URL + anonKey công khai) nằm ở file
 * supabase_config.js để web trên GitHub Pages tự động kết nối trên mọi thiết bị.
 * Khi đăng nhập Supabase, Gemini API Key cũng tự động đồng bộ an toàn qua RLS.
 * =========================================================================
 */

window.APP_CONFIG = {
  // 1. Cấu hình Google Gemini API (Speaking & Writing AI Coach)
  GEMINI_API_KEY: "", // Nhập Gemini API Key (bắt đầu bằng AIza...)

  // Model Gemini dùng để dịch và chấm bài
  GEMINI_MODEL: "gemini-3.8-flash",

  // Trình độ mục tiêu mặc định ('b1', 'a2', hoặc 'b2')
  TARGET_LEVEL: "b1",

  // 2. Cấu hình Google Drive (Nhật ký giọng nói)
  GOOGLE_DRIVE: {
    CLIENT_ID: "", // Nhập Google OAuth Client ID
    FOLDER_NAME: "IELTS Speaking Voice"
  },

  // 3. Cấu hình Cloud Audio (Nghe đề thi Cambridge 12 - 20 trên điện thoại)
  AUDIO_RELEASE_URL: "https://github.com/Thanh-2312/Flashcards/releases/download/v1.0-audio/"
};

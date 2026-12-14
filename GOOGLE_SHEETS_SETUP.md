# Đồng bộ Flashcards bằng Google Sheets

Bạn học trên web Flashcards, không cần mở Google Sheets. Dùng cùng tài khoản Google và Client ID trên các thiết bị.

## Kết nối lần đầu

1. Dùng Google OAuth Client ID của tính năng Google Drive nếu đã có. Nếu chưa có, dùng [Google Cloud Console](https://console.cloud.google.com/auth/clients) để tạo một OAuth client kiểu **Web application**. Thêm `https://thanh-2312.github.io` vào **Authorized JavaScript origins**. Nếu dự án còn ở chế độ Testing, thêm tài khoản Google của bạn vào danh sách test users.
2. Bật [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com) và [Google Sheets API](https://console.cloud.google.com/apis/library/sheets.googleapis.com) trong cùng dự án. Chỉ cần Client ID công khai, không nhập mật khẩu hay client secret vào web.
3. Trên thiết bị có tiến độ đầy đủ nhất, nếu từng dùng Supabase, tải hết dữ liệu từ Supabase trước. Trong **Đồng bộ đám mây**, bấm **Sao lưu máy này**, nhập Client ID rồi bấm **Chọn Google Sheets**. Sau khi web tải lại, vào lại **Đồng bộ đám mây**, bấm **Kết nối Google** và cấp quyền trên cửa sổ Google.
4. Web tạo Sheet riêng tư **Flashcards · Tiến độ học** nếu chưa có, rồi hiện link **Mở Sheet riêng của tôi**. Không chia sẻ hoặc chỉnh tay nhật ký trong Sheet.
5. Trên thiết bị khác, dùng cùng Client ID, cùng tài khoản và bấm **Nhận dữ liệu** khi web báo có tiến độ mới. Sao lưu nếu có dữ liệu khác giữa hai thiết bị. Hạn chế làm cùng một bài trên hai máy cùng lúc.

## Cách lưu

Web tự gửi thay đổi khi trang đang mở và còn phiên Google. Nếu mất mạng, dữ liệu vẫn lưu trên trình duyệt. Có thể cần bấm **Kết nối Google** lại khi mở phiên mới hoặc hết hạn. Không có đồng bộ khi trang đã đóng. Không chuyển Bản ghi âm, khóa API, mật khẩu hoặc mã phiên Google vào Sheet. Các bản ghi âm vẫn ở tính năng riêng. Supabase không bị xóa.

/**
 * Cấu hình công khai để web tự động kết nối Supabase trên mọi thiết bị (PC, điện thoại, Safari PWA).
 * File này AN TOÀN để đẩy lên GitHub công khai vì dữ liệu được bảo vệ bằng Row Level Security (RLS)
 * theo từng tài khoản đăng nhập (auth.uid() = user_id).
 *
 * Chỉ cần điền 2 giá trị lấy từ Supabase Dashboard → Project Settings → API:
 *   - url: Project URL (dạng https://xxxxxxxxxxxx.supabase.co)
 *   - anonKey: Publishable key / anon public key
 */
window.SUPABASE_CONFIG = {
  url: 'https://vrgjangqpsucgyzimajb.supabase.co',
  anonKey: 'sb_publishable_EP8lJxINdMo6pghI2EJPwA_tj8SIWfH'
};

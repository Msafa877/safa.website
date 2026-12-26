/* تنظیمات پایهٔ سایت
   برای تغییر رمز ورود به پنل «کنترل وب سایت»:
   1) رمز دلخواه خود را انتخاب کنید
   2) هش SHA-256 آن را جایگزین ADMIN_PASSWORD_HASH کنید
      (در PowerShell:
       [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData([Text.Encoding]::UTF8.GetBytes('رمز-جدید'))).ToLower()
      )
   رمز پیش‌فرض: 6240410111
   نکته: چون سایت ایستاستاتیک است، این رمز فقط یک دروازهٔ(device-side) برای نمایش پنل مدیریت است
   و امنیت سرور محسوب نمی‌شود. برای شما بهتر است از پنل کنترل، رمز را عوض کنید.
*/
window.SITE_CONFIG = {
  ADMIN_PASSWORD_HASH: '341095df06d905049798dbd4f5cbae6e90c13e92f71eb571f1acd5282dd88363',
  STORAGE_KEY: 'msq_site_state_v1',
  SEEN_KEY: 'msq_seen_announcements_v1',
  ADMIN_SESSION_KEY: 'msq_admin_session_v1',
  VISITOR_ID_KEY: 'msq_visitor_id_v1',
  MAX_UPLOAD_MB: 20
};

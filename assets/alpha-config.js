// Alfa başvuru formunun ayarları. Cloudflare kurulumu bitince iki değer de doldurulur
// (bkz. geliştirici deposu tools/AlphaSignup/KURULUM_PROJE_SAHIBI.md).
// Boş kaldıkça form "Kayıtlar yakında açılıyor" der ve gönderim yapmaz.
window.ALPHA_CONFIG = {
  // Worker adresi + /apply, ör. "https://susumerion-alfa.ornek.workers.dev/apply"
  apiUrl: "https://susumerion-alfa.chaoticgoodgrup.workers.dev/apply",
  // Turnstile widget'ının Site Key'i (herkese açık anahtar; Secret Key buraya YAZILMAZ)
  turnstileSiteKey: "0x4AAAAAAGj5Q8onpnkXSNO4",
};

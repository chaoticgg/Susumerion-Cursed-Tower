// Alfa başvuru formunun ayarları. Cloudflare kurulumu bitince iki değer de doldurulur
// (bkz. geliştirici deposu tools/AlphaSignup/KURULUM_PROJE_SAHIBI.md).
// Boş kaldıkça form "Kayıtlar yakında açılıyor" der ve gönderim yapmaz.
window.ALPHA_CONFIG = {
  // Worker adresi + /apply, ör. "https://susumerion-alfa.ornek.workers.dev/apply"
  apiUrl: "",
  // Turnstile widget'ının Site Key'i (herkese açık anahtar; Secret Key buraya YAZILMAZ)
  turnstileSiteKey: "",
};

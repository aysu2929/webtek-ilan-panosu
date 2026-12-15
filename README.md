# BSM Staj ve İş İlanı Panosu

**Hazırlayan:** Aysu Tarım  
**Canlı Site:** https://aysu2929.github.io/webtek-ilan-panosu/

## Adımlarda Yapılanlar

- **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` adında herkese açık GitHub deposu oluşturuldu, temel `index.html` eklendi ve GitHub Pages üzerinden yayınlandı.
- **Adım 1 (Anlamsal İskelet):** Sayfa yapısı `header`, `nav`, `main`, `section` ve `footer` anlamsal HTML5 etiketleriyle kuruldu.
- **Adım 2 (Başvuru Formu):** HTML5 doğrulama kurallarına (`required`, `type="email"`, `pattern`, `type="url"`) sahip başvuru formu oluşturuldu ve `form.js` ile sayfa yenilenmeden gönderim kontrolü eklendi.
- **Adım 3 (Tema):** Öğrenci numarasının son üç hanesinden gelen `--ton: 28` değişkeni ve `hsl()` renk fonksiyonları kullanılarak `stil.css` dosyası oluşturuldu.
- **Adım 4 (Duyarlı İlan Izgarası):** İlan kartlarının mobil ekranda tek sütun, geniş ekranda çok sütunlu dizilmesi için CSS Grid (`repeat(auto-fit, minmax(280px, 1fr))`) kullanıldı.
- **Adım 5 (İlanları Veriden Üretmek):** `ilanlar.json` dosyasına iki yeni ilan (id: 9 ve 10) eklendi ve `fetch` ile veriler okunarak kartlar dinamik olarak oluşturuldu.
- **Adım 6 (Süzgeç ve Arama):** Alana göre seçim kutusu ve pozisyon/firma adına göre büyük-küçük harf duyarsız arama kutusu birlikte çalışacak şekilde eklendi.
- **Adım 7 (Başvuracaklarım):** İlan kartlarına ekle/çıkar düğmeleri ve başlık yanına sayaç eklendi; seçilen ilan numaraları `localStorage` üzerinde `basvuracaklarim` anahtarıyla kalıcı hâle getirildi.
- **Adım 8 (Modüllere Bölmek):** Veri çekme işlemi `veri.js` dosyasına ayrıldı ve `app.js` sayfaya ES modülü (`type="module"`) olarak bağlandı.

## Yapay Zekâ Kullanımı

Proje geliştirme sürecinde adım adım ilerlerken karşılaşılan hataların çözümü, CSS düzenlemeleri, JavaScript/ES modül yapısının kurgulanması ve kod kontrolleri için yapay zekâ desteğinden yararlanılmıştır. Üretilen kodlar yerel ortamda ve GitHub Pages üzerinde test edilerek doğrulanmıştır.
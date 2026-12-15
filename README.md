# SAÜ Kariyer · Staj ve İş İlanı Panosu

Sakarya Üniversitesi **ISE-201 Web Teknolojileri** dönem ödevi kapsamında saf HTML5, CSS3 ve Vanilla JavaScript (ES Modülleri) kullanılarak geliştirilen duyarlı staj ve iş ilanı panosu.

- **Hazırlayan:** Ege Çınar Elyıldırım
- **Canlı Yayın (GitHub Pages):** https://egeelyildirim.github.io/webtek-ilan-panosu/

## Yerelde Çalıştırma

ES Modülleri ve `fetch()` isteklerinin tarayıcı güvenlik politikaları (CORS) nedeniyle düzgün çalışabilmesi için projeyi kök dizinde basit bir yerel HTTP sunucusu ile çalıştırın:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000/` adresini açın.

## Adım Adım Geliştirme Özeti

- **Adım 0 — Depo başlangıcı:** Kök dizinde yalnızca tek bir `<h1>` başlığı içeren minimal `index.html` oluşturuldu ve `main` dalında ilk commit atıldı.
- **Adım 1 — Anlamsal HTML5 iskeleti:** Türkçe dil bildirimi (`lang="tr"`), görünüm alanı (`viewport`) meta etiketi, bölüm bağlantılı `<header>` / `<nav>`, `#ilanlar-bolumu` ve `#basvuru-bolumu` bölümleriyle `<main>` ve yazar/yıl bilgili `<footer>` eklendi.
- **Adım 2 — Başvuru formu ve doğrulama:** `#basvuru` formu içine `required` ve `pattern` kurallarına sahip giriş alanları (`#ilgi-alani` seçimi ve onay kutusu dahil) eklendi; `form.js` ile sayfa yenilenmeden `"Başvurunuz alındı."` bildirimi ve form sıfırlama sağlandı.
- **Adım 3 — Özgün tasarım sistemi ve CSS değişkenleri:** `stil.css` içinde `--ton: 49` ve `--ana: hsl(var(--ton) 60% 35%)` değişkenlerinden türetilen açık editoryal tema, yapışkan üst çubuk, odak halkaları ve duyarlı form düzeni tanımlandı.
- **Adım 4 — Duyarlı ilan ızgarası:** `#ilanlar` listesi mobile-first CSS Grid ile yapılandırıldı; `375px` genişlikte tek sütun, `768px` üzerinde 2 sütun ve `1120px+` genişliklerde 3 sütun yerleşim kuruldu.
- **Adım 5 — Veriden ilan üretimi (`ilanlar.json` ve `app.js`):** 8 başlangıç ilanı korunarak 2 yeni hayali ilan eklendi (`10` kayıt); `app.js` içinde `fetch()` ve güvenli DOM (`createElement` / `textContent`) yöntemleriyle durum yönetimi (`#durum`) ve kart çizimi gerçeklendi.
- **Adım 6 — Süzgeç ve arama:** `#alan` açılır listesi ve `#arama` kutusu eklendi; `toLocaleLowerCase("tr")` ile Türkçe büyük/küçük harf duyarsız canlı filtreleme ve boş sonuç durumunda `bos` mesajı sağlandı.
- **Adım 7 — Başvuracaklarım listesi ve `localStorage`:** Kartlara `.basvur` düğmesi, başlık yanına `#liste-sayisi` sayacı ve `#ilanlar` üzerinde tek olay delegasyonu eklendi; seçimler `localStorage` (`basvuracaklarim`) içinde sayı dizisi olarak güvenli (`try/catch` + `Array.isArray`) biçimde kalıcı kılındı.
- **Adım 8 — ES Modüllerine bölme:** Veri çekme mantığı `veri.js` dosyasına (`ilanlariGetir`) taşındı, `app.js` bu modülü içe aktaracak şekilde güncellendi ve `index.html` içinde `<script type="module" src="app.js"></script>` bağlantısına geçildi.
- **Adım 10 — Koyu obsidyen tema ve arayüz cilası:** Tamamen `--ton` CSS değişkeninden türeyen koyu obsidyen/grafit arayüz sistemi, yüksek kontrastlı tipografi, ayrık masaüstü başvuru düzeni ve satır içi SVG sekme simgesi uygulandı.
- **Adım 11 — Özel açılır menü, form kontrolleri ve tam kural denetimi:** Gerçek `<select>` ve `<option>` yapısı korunarak `appearance: base-select` (`::picker(select)`) ile koyu/amber açılır menüler, özel onay kutusu (`#onay`), arama temizleme düğmesi, kaydırma çubuğu, metin seçimi ve otomatik doldurma stilleri temaya uyarlandı.

## Yapay Zekâ Kullanımı

Bu projenin geliştirme sürecinde tasarım token'larının (`hsl(var(--ton) ...)` paleti) dengelenmesi, kod incelemesi ve tarayıcı tabanlı test kontrollerinin hazırlanması aşamalarında yapay zekâ desteği alınmıştır. Tüm adımlar, üretilen kaynak kodlar, erişilebilirlik kuralları ve tarayıcı çıktıları geliştirici tarafından adım adım incelenip doğrulanmıştır.

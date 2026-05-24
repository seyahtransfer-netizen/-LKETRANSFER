# İlke Transfer - 15.000+ Dinamik SEO Sayfası Sistemi

## 🎯 Sistem Özeti

Bu proje, sitemap dosyalarındaki URL'leri otomatik olarak dinamik SEO sayfalarına dönüştürür.

## 📦 Kurulu Paketler

- `react-helmet-async` - SEO meta tag yönetimi
- `xml2js` - XML parsing
- `react-router-dom` - Dinamik routing

## 🗂️ Proje Yapısı

```
ilketransfer/
├── public/
│   ├── sitemaps/              # Sitemap XML dosyaları
│   │   ├── sitemap-district.xml
│   │   ├── sitemap-transfer.xml
│   │   └── ... (diğer sitemaps)
│   ├── sitemap_index.xml      # Ana sitemap index
│   └── robots.txt             # SEO robots dosyası
├── src/
│   ├── data/
│   │   └── all_routes.json    # Tüm URL'lerin indexi
│   ├── pages/
│   │   └── DynamicPage.jsx    # Dinamik sayfa bileşeni
│   └── App.jsx                # Ana routing
└── scripts/
    └── update-sitemaps.cjs    # Sitemap güncelleme scripti
```

## 🚀 Komutlar

```bash
# Sitemap'leri güncelle ve indexle
npm run update-sitemaps

# Geliştirme sunucusu
npm run dev

# Production build (sitemap'ler otomatik güncellenir)
npm run build
```

## 📝 Sitemap Dosyası Ekleme

1. XML dosyalarınızı `public/sitemaps/` klasörüne kopyalayın
2. `npm run update-sitemaps` komutunu çalıştırın
3. Sistem otomatik olarak:
   - Domain'leri günceller
   - URL'leri kategorize eder
   - JSON index oluşturur
   - Sitemap index ve robots.txt üretir

## 🎨 Kategori Şablonları

| Kategori | Dosya Adı | Örnek URL |
|----------|-----------|-----------|
| District | sitemap-district.xml | /kadikoy-taksi |
| Neighborhood | sitemap-neighborhood.xml | /kadikoy-fenerbahce |
| Transfer | sitemap-transfer.xml | /istanbul-havalimani-transfer |
| Service | sitemap-service.xml | /vip-transfer-hizmeti |
| Price | sitemap-price.xml | /kadikoy-fiyatlari |
| Blog | sitemap-post.xml | /istanbul-trafik-ipuclari |

## ✨ Sayfa Özellikleri

Her dinamik sayfa otomatik olarak içerir:

- ✅ SEO optimizeli başlıklar (H1, Meta Title, Description)
- ✅ Canonical URL
- ✅ Open Graph etiketleri
- ✅ Logo ve araç görselleri
- ✅ Kategori bazlı özel içerik
- ✅ Telefon ve WhatsApp butonları
- ✅ Mobil sabit alt bar
- ✅ Loading animasyonu
- ✅ Responsive tasarım

## 🔍 Google Search Console

Ana sitemap URL'nizi Google'a ekleyin:
```
https://ilketransfer.com/sitemap_index.xml
```

## 📊 Performans

- ⚡ JSON tabanlı hızlı routing
- 🚀 15.000+ sayfa desteği
- 📱 Mobil optimize
- 🎯 SEO friendly

## 🛠️ Teknik Detaylar

**Script Çalışma Mantığı:**
1. `public/sitemaps/` klasöründeki tüm XML dosyalarını tarar
2. Eski domain'leri `https://ilketransfer.com/` ile değiştirir
3. Her URL'yi kategori bazlı sınıflandırır
4. `all_routes.json` dosyasına indexler
5. `sitemap_index.xml` ve `robots.txt` oluşturur

**Dinamik Sayfa Üretimi:**
1. URL'den slug çıkarılır
2. `all_routes.json`'dan route bulunur
3. Kategori bazlı şablon seçilir
4. SEO verileri otomatik üretilir
5. Sayfa render edilir

## 📞 İletişim

- Telefon: 0536 933 39 01
- WhatsApp: +90 536 933 39 01
- Website: https://ilketransfer.com

# Sitemap Sistemi Kullanım Kılavuzu

## 📋 Genel Bakış

Bu sistem, 15.000+ URL içeren sitemap dosyalarınızı otomatik olarak işleyip dinamik SEO sayfalarına dönüştürür.

## 🚀 Kurulum Adımları

### 1. Sitemap Dosyalarını Ekleyin

Tüm sitemap XML dosyalarınızı şu klasöre kopyalayın:
```
public/sitemaps/
```

Örnek dosya yapısı:
```
public/sitemaps/
├── sitemap-page.xml
├── sitemap-transfer.xml
├── sitemap-district.xml
├── sitemap-neighborhood.xml
├── sitemap-service.xml
├── sitemap-post.xml
├── sitemap-price.xml
└── ... (diğer sitemap dosyaları)
```

### 2. Sitemap'leri Güncelleyin

Terminalde şu komutu çalıştırın:
```bash
npm run update-sitemaps
```

Bu komut:
- ✅ Tüm XML dosyalarındaki eski domain'leri `https://ilketransfer.com/` ile değiştirir
- ✅ Ana `sitemap_index.xml` dosyasını oluşturur
- ✅ `robots.txt` dosyasını oluşturur
- ✅ Tüm URL'leri `src/data/all_routes.json` dosyasına indexler

### 3. Geliştirme Sunucusunu Başlatın

```bash
npm run dev
```

Artık tüm sitemap URL'leri otomatik olarak çalışır!

## 📊 Sistem Nasıl Çalışır?

### Otomatik Kategorizasyon

Sistem, sitemap dosya adlarından kategori belirler:

| Sitemap Dosyası | Kategori | Örnek URL |
|----------------|----------|-----------|
| sitemap-district.xml | district | /kadikoy-taksi |
| sitemap-neighborhood.xml | neighborhood | /kadikoy-fenerbahce-transfer |
| sitemap-transfer.xml | transfer | /istanbul-havalimani-transfer |
| sitemap-service.xml | service | /vip-transfer-hizmeti |
| sitemap-price.xml | price | /kadikoy-taksi-fiyatlari |
| sitemap-post.xml | blog | /istanbul-trafik-ipuclari |

### Dinamik İçerik Üretimi

Her kategori için özel şablonlar kullanılır:

**District (İlçe) Sayfaları:**
- H1: "{İlçe} Taksi ve Transfer Hizmetleri"
- Özellikler: 7/24 hizmet, havalimanı transferi, şehir içi ulaşım

**Neighborhood (Mahalle) Sayfaları:**
- H1: "{Mahalle} Transfer ve Taksi Hizmeti"
- Özellikler: Mahalle içi ulaşım, VIP araç seçenekleri

**Transfer Sayfaları:**
- H1: "{Transfer Türü} - İlke Transfer"
- Özellikler: Kapıdan kapıya hizmet, modern araç filosu

## 🔧 Build İşlemi

Production build alırken sitemap'ler otomatik güncellenir:

```bash
npm run build
```

Bu komut:
1. Önce `update-sitemaps.js` scriptini çalıştırır
2. Sonra Vite build işlemini yapar

## 📁 Oluşturulan Dosyalar

### `public/sitemap_index.xml`
Ana sitemap index dosyası. Google Search Console'a bu dosyayı ekleyin.

### `public/robots.txt`
Arama motorları için yönlendirme dosyası.

### `src/data/all_routes.json`
Tüm URL'lerin indexlendiği JSON dosyası. Yapısı:

```json
{
  "total": 15234,
  "lastUpdated": "2026-05-24T...",
  "categories": [
    { "name": "district", "count": 3500 },
    { "name": "neighborhood", "count": 8000 },
    ...
  ],
  "routes": [...],
  "routesByCategory": {...}
}
```

## 🎨 Sayfa Özellikleri

Her dinamik sayfa şunları içerir:

✅ **SEO Optimizasyonu:**
- Dinamik Meta Title
- Meta Description
- Canonical URL
- Open Graph etiketleri

✅ **Görsel İçerik:**
- Logo (logo.png)
- Araç görseli (ilkearaba.png)
- Responsive tasarım

✅ **İletişim:**
- Telefon: 0536 933 39 01
- WhatsApp butonu
- Mobilde sabit alt bar

✅ **Loading Animasyonu:**
- Sayfa yüklenirken spinner gösterilir
- Boş sayfa görünümü engellenir

## 🔍 Google Search Console Kurulumu

1. [Google Search Console](https://search.google.com/search-console)'a gidin
2. "Sitemap'ler" bölümüne tıklayın
3. Şu URL'yi ekleyin: `https://ilketransfer.com/sitemap_index.xml`
4. "Gönder" butonuna tıklayın

## 📈 Performans İpuçları

- **15.000+ sayfa** otomatik olarak yönetilir
- **JSON tabanlı routing** hızlı sayfa yüklemesi sağlar
- **Lazy loading** ile performans optimize edilmiştir
- **Mobil uyumlu** tüm sayfalar responsive

## 🐛 Sorun Giderme

### Sitemap dosyaları güncellenmiyor
```bash
# Manuel güncelleme
npm run update-sitemaps
```

### Sayfa 404 hatası veriyor
- `all_routes.json` dosyasının güncel olduğundan emin olun
- Dev sunucusunu yeniden başlatın

### URL'ler yanlış domain gösteriyor
- `update-sitemaps.js` scriptindeki `NEW_DOMAIN` değerini kontrol edin
- Scripti tekrar çalıştırın

## 📞 Destek

Herhangi bir sorun için:
- Telefon: 0536 933 39 01
- WhatsApp: +90 536 933 39 01

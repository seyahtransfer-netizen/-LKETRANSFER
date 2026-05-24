const fs = require('fs');
const path = require('path');
const { parseStringPromise } = require('xml2js');

const OLD_DOMAIN = 'https://seyhantransfer.com.tr';
const NEW_DOMAIN = 'https://ilketransfer.com';
const SITEMAPS_DIR = path.join(__dirname, '../public/sitemaps');
const PUBLIC_DIR = path.join(__dirname, '../public');
const SRC_DIR = path.join(__dirname, '../src');

// Sitemap kategorileri ve içerik tipleri
const SITEMAP_CATEGORIES = {
  'page': 'page',
  'transfer': 'transfer',
  'district': 'district',
  'neighborhood': 'neighborhood',
  'service': 'service',
  'post': 'blog',
  'post_tag': 'tag',
  'category': 'category',
  'price': 'price'
};

// Tüm route'ları saklamak için
const allRoutes = [];

// Sitemap dizinini oluştur
if (!fs.existsSync(SITEMAPS_DIR)) {
  fs.mkdirSync(SITEMAPS_DIR, { recursive: true });
  console.log('📁 Sitemaps klasörü oluşturuldu');
}

// XML dosyasını güncelle
function updateXmlFile(filePath, fileName) {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Eski domain'i yeni domain ile değiştir
    const updatedContent = content.replace(new RegExp(OLD_DOMAIN, 'g'), NEW_DOMAIN);
    
    // Güncellenmiş içeriği yaz
    fs.writeFileSync(filePath, updatedContent, 'utf8');
    
    console.log(`✅ ${fileName} güncellendi`);
    return updatedContent;
  } catch (error) {
    console.error(`❌ ${fileName} güncellenirken hata:`, error.message);
    return null;
  }
}

// URL'leri XML'den çıkar ve kategorize et
async function extractUrlsFromSitemap(filePath, fileName) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const result = await parseStringPromise(content);
    
    // Kategoriyi dosya adından belirle
    let category = 'other';
    for (const [key, value] of Object.entries(SITEMAP_CATEGORIES)) {
      if (fileName.includes(key)) {
        category = value;
        break;
      }
    }
    
    // URL'leri çıkar
    if (result.urlset && result.urlset.url) {
      const urls = result.urlset.url.map(urlObj => {
        const loc = urlObj.loc[0];
        const slug = loc.replace(NEW_DOMAIN + '/', '').replace(/\/$/, '');
        
        return {
          url: loc,
          slug: slug,
          category: category,
          lastmod: urlObj.lastmod ? urlObj.lastmod[0] : new Date().toISOString(),
          priority: urlObj.priority ? urlObj.priority[0] : '0.5'
        };
      });
      
      allRoutes.push(...urls);
      console.log(`📊 ${fileName}: ${urls.length} URL çıkarıldı (Kategori: ${category})`);
    }
  } catch (error) {
    console.error(`❌ ${fileName} parse edilirken hata:`, error.message);
  }
}

// Sitemap index oluştur
function createSitemapIndex(sitemapFiles) {
  console.log('📝 Sitemap index oluşturuluyor...');
  
  const now = new Date().toISOString();
  
  let indexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;
  
  sitemapFiles.forEach(file => {
    indexContent += `  <sitemap>
    <loc>${NEW_DOMAIN}/sitemaps/${file}</loc>
    <lastmod>${now}</lastmod>
  </sitemap>
`;
  });
  
  indexContent += `</sitemapindex>`;
  
  const indexPath = path.join(PUBLIC_DIR, 'sitemap_index.xml');
  fs.writeFileSync(indexPath, indexContent, 'utf8');
  
  console.log('✅ sitemap_index.xml oluşturuldu');
}

// Robots.txt oluştur
function createRobotsTxt() {
  console.log('🤖 robots.txt oluşturuluyor...');
  
  const robotsContent = `User-agent: *
Allow: /

Sitemap: ${NEW_DOMAIN}/sitemap_index.xml
`;
  
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt');
  fs.writeFileSync(robotsPath, robotsContent, 'utf8');
  
  console.log('✅ robots.txt oluşturuldu');
}

// Tüm route'ları JSON'a kaydet
function saveRoutesToJson() {
  console.log('💾 Route\'lar JSON\'a kaydediliyor...');
  
  const jsonPath = path.join(SRC_DIR, 'data', 'all_routes.json');
  const dataDir = path.join(SRC_DIR, 'data');
  
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  
  // Kategorilere göre grupla
  const routesByCategory = {};
  allRoutes.forEach(route => {
    if (!routesByCategory[route.category]) {
      routesByCategory[route.category] = [];
    }
    routesByCategory[route.category].push(route);
  });
  
  const routeData = {
    total: allRoutes.length,
    lastUpdated: new Date().toISOString(),
    categories: Object.keys(routesByCategory).map(cat => ({
      name: cat,
      count: routesByCategory[cat].length
    })),
    routes: allRoutes,
    routesByCategory: routesByCategory
  };
  
  fs.writeFileSync(jsonPath, JSON.stringify(routeData, null, 2), 'utf8');
  
  console.log(`✅ ${allRoutes.length} route all_routes.json'a kaydedildi`);
  console.log('📊 Kategori dağılımı:');
  routeData.categories.forEach(cat => {
    console.log(`   - ${cat.name}: ${cat.count} URL`);
  });
}

// Ana fonksiyon
async function main() {
  try {
    console.log('🚀 Sitemap güncelleme işlemi başlatılıyor...\n');
    
    // Sitemap dosyalarını tara
    const files = fs.readdirSync(SITEMAPS_DIR).filter(file => file.endsWith('.xml'));
    
    if (files.length === 0) {
      console.log('⚠️  Sitemap dosyası bulunamadı. Lütfen XML dosyalarını public/sitemaps/ klasörüne kopyalayın.');
      return;
    }
    
    console.log(`📂 ${files.length} sitemap dosyası bulundu\n`);
    
    const sitemapFiles = [];
    
    // Her dosyayı işle
    for (const file of files) {
      const filePath = path.join(SITEMAPS_DIR, file);
      
      // Domain'leri güncelle
      updateXmlFile(filePath, file);
      
      // URL'leri çıkar (sitemap_index hariç)
      if (!file.includes('index')) {
        await extractUrlsFromSitemap(filePath, file);
        sitemapFiles.push(file);
      }
    }
    
    console.log('\n');
    
    // Sitemap index oluştur
    createSitemapIndex(sitemapFiles);
    
    // Robots.txt oluştur
    createRobotsTxt();
    
    // Route'ları JSON'a kaydet
    saveRoutesToJson();
    
    console.log('\n🎉 Tüm işlemler başarıyla tamamlandı!');
    console.log(`📈 Toplam ${allRoutes.length} dinamik sayfa hazır`);
    
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
}

main();

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import routeData from '../data/all_routes.json';

const DynamicPage = () => {
  const { slug, category } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    generatePageData();
  }, [slug, category]);

  const generatePageData = () => {
    setLoading(true);

    // URL'yi oluştur
    const fullSlug = category ? `${category}/${slug}` : slug;

    // Route'u all_routes.json'dan bul
    const route = routeData.routes.find(r => r.slug === fullSlug);

    if (!route) {
      setLoading(false);
      setPageData(null);
      return;
    }

    // Kategori bazlı içerik üret
    const content = generateContentByCategory(route);

    setPageData(content);
    setTimeout(() => setLoading(false), 300);
  };

  const slugToTitle = (slug) => {
    return slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const generateContentByCategory = (route) => {
    const title = slugToTitle(route.slug);
    const category = route.category;

    // Kategori bazlı şablonlar
    const templates = {
      district: {
        h1: `${title} Taksi ve Transfer Hizmetleri`,
        metaTitle: `${title} Taksi | 7/24 İlke Transfer`,
        intro: `İlke Transfer olarak ${title} bölgesinde 7/24 konforlu ve güvenilir taksi hizmetleri sunuyoruz.`,
        features: [
          '7/24 Kesintisiz Hizmet',
          'Profesyonel Sürücüler',
          'Temiz ve Konforlu Araçlar',
          'Uygun Fiyatlar',
          'Havalimanı Transferi',
          'Şehir İçi Transfer'
        ]
      },
      neighborhood: {
        h1: `${title} Transfer ve Taksi Hizmeti`,
        metaTitle: `${title} Transfer | İlke Transfer 0536 933 39 01`,
        intro: `${title} mahallesi için özel transfer ve taksi çözümleri. İlke Transfer ile güvenli yolculuk.`,
        features: [
          'Mahalle İçi Ulaşım',
          'Havalimanı Transferi',
          'Şehirlerarası Transfer',
          'VIP Araç Seçenekleri',
          'Online Rezervasyon',
          'Uygun Fiyat Garantisi'
        ]
      },
      transfer: {
        h1: `${title} - İlke Transfer`,
        metaTitle: `${title} | Konforlu Transfer Hizmeti`,
        intro: `${title} için profesyonel transfer hizmetleri. Güvenli, konforlu ve ekonomik ulaşım çözümleri.`,
        features: [
          'Kapıdan Kapıya Hizmet',
          'Deneyimli Şoförler',
          'Modern Araç Filosu',
          'Zamanında Teslimat',
          '7/24 Müşteri Desteği',
          'Esnek Ödeme Seçenekleri'
        ]
      },
      service: {
        h1: `${title} Hizmeti`,
        metaTitle: `${title} | İlke Transfer Hizmetleri`,
        intro: `İlke Transfer'in ${title} hizmeti ile konforlu ve güvenli yolculuk deneyimi yaşayın.`,
        features: [
          'Profesyonel Hizmet',
          'Uygun Fiyatlandırma',
          'Güvenli Sürüş',
          'Temiz Araçlar',
          'Müşteri Memnuniyeti',
          'Hızlı Rezervasyon'
        ]
      },
      price: {
        h1: `${title} Fiyatları`,
        metaTitle: `${title} Fiyatları | İlke Transfer`,
        intro: `${title} için en uygun transfer fiyatları. Şeffaf fiyatlandırma, gizli ücret yok.`,
        features: [
          'Şeffaf Fiyatlandırma',
          'Gizli Ücret Yok',
          'Uygun Fiyat Garantisi',
          'Online Fiyat Hesaplama',
          'Esnek Ödeme',
          'Kampanyalı Fiyatlar'
        ]
      },
      blog: {
        h1: title,
        metaTitle: `${title} | İlke Transfer Blog`,
        intro: `${title} hakkında detaylı bilgiler ve transfer ipuçları.`,
        features: [
          'Güncel Bilgiler',
          'Transfer İpuçları',
          'Seyahat Tavsiyeleri',
          'Güzergah Önerileri',
          'Fiyat Karşılaştırmaları',
          'Müşteri Deneyimleri'
        ]
      }
    };

    const template = templates[category] || templates.transfer;

    return {
      title,
      h1Title: template.h1,
      metaTitle: template.metaTitle,
      intro: template.intro,
      features: template.features,
      category: category,
      canonical: `https://ilketransfer.com/${route.slug}`,
      description: `${template.intro} Profesyonel sürücülerimiz ve modern araç filomuzla 7/24 hizmetinizdeyiz. Hemen arayın: 0536 933 39 01`
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600 mb-4"></div>
          <p className="text-xl text-gray-700 font-semibold">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 pt-20">
        <div className="text-center max-w-md mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Sayfa Bulunamadı</h1>
          <p className="text-gray-600 mb-8">Aradığınız sayfa mevcut değil.</p>
          <a
            href="/"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Ana Sayfaya Dön
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageData.metaTitle}</title>
        <meta name="description" content={pageData.description} />
        <link rel="canonical" href={pageData.canonical} />
        <meta property="og:title" content={pageData.metaTitle} />
        <meta property="og:description" content={pageData.description} />
        <meta property="og:url" content={pageData.canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://ilketransfer.com/ilkearaba.png" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 pt-20 pb-20 sm:pb-0">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {/* Logo */}
              <div className="text-center mb-8">
                <img
                  src="/logo.png"
                  alt="İlke Transfer"
                  className="h-16 md:h-20 mx-auto mb-4"
                />
              </div>

              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight text-center">
                {pageData.h1Title}
              </h1>
              <p className="text-base md:text-lg text-gray-200 mb-8 text-center max-w-3xl mx-auto">
                {pageData.intro}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-2xl mx-auto">
                <a
                  href="tel:05369333901"
                  className="bg-red-600 hover:bg-red-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center flex items-center justify-center"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  0536 933 39 01
                </a>
                <a
                  href="https://wa.me/905369333901"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center flex items-center justify-center"
                >
                  <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Car Image Section */}
        <section className="py-8 md:py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <img
                src="/ilkearaba.png"
                alt="İlke Transfer Araç"
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-12 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-8 md:mb-12 text-gray-800">
                Hizmet Özelliklerimiz
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {pageData.features.map((feature, index) => (
                  <div key={index} className="bg-white p-5 md:p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex items-center">
                      <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <h3 className="text-base md:text-lg font-semibold text-gray-800">{feature}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gray-50 p-6 md:p-8 rounded-2xl shadow-lg">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-gray-800">
                  {pageData.title} Hakkında
                </h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                  {pageData.description}
                </p>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  İlke Transfer olarak müşteri memnuniyetini ön planda tutuyoruz. Deneyimli sürücülerimiz,
                  temiz ve bakımlı araçlarımız ile her zaman yanınızdayız. 7/24 kesintisiz hizmet anlayışımızla
                  ulaşım ihtiyaçlarınıza anında çözüm sunuyoruz.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-gradient-to-br from-red-600 to-red-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
              Hemen Rezervasyon Yapın
            </h2>
            <p className="text-lg md:text-xl mb-6 md:mb-8 max-w-2xl mx-auto">
              {pageData.title} için transfer hizmetimizden yararlanmak için hemen bizi arayın!
            </p>
            <a
              href="tel:05369333901"
              className="inline-block bg-white text-red-600 px-8 md:px-10 py-3 md:py-4 rounded-lg font-bold text-lg md:text-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              0536 933 39 01
            </a>
          </div>
        </section>

        {/* Mobile Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl z-50 sm:hidden">
          <div className="flex">
            <a
              href="tel:05369333901"
              className="flex-1 bg-red-600 text-white py-4 text-center font-semibold flex items-center justify-center hover:bg-red-700 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Ara
            </a>
            <a
              href="https://wa.me/905369333901"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-600 text-white py-4 text-center font-semibold flex items-center justify-center hover:bg-green-700 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default DynamicPage;

import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="section-title">Hakkımızda</h2>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Müşteri memnuniyetini ön planda tutan ekibimizle İstanbul'un birçok noktasına 7/24 ulaşım desteği sağlıyoruz. Bakımlı araçlarımız, deneyimli sürücülerimiz ve hızlı iletişim hattımızla güvenilir yolculuk deneyimi sunuyoruz.
            </p>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              Yılların verdiği tecrübe ile İstanbul trafiğini en iyi şekilde bilen sürücülerimiz, sizi hedefinize en kısa sürede ve güvenli bir şekilde ulaştırmak için çalışıyor. Havalimanı transferlerinden şehir içi ulaşıma, şehirlerarası yolculuklardan özel günlerinize kadar her türlü transfer ihtiyacınızda yanınızdayız.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl font-bold text-primary-dark mb-2">1000+</div>
                <div className="text-gray-600">Mutlu Müşteri</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl font-bold text-primary-dark mb-2">7/24</div>
                <div className="text-gray-600">Kesintisiz Hizmet</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl font-bold text-primary-dark mb-2">%100</div>
                <div className="text-gray-600">Güvenilirlik</div>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-3xl font-bold text-primary-dark mb-2">5+</div>
                <div className="text-gray-600">Yıllık Deneyim</div>
              </div>
            </div>

            <a href="tel:05369333901" className="btn-primary inline-block">
              Hemen İletişime Geçin
            </a>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-dark to-primary rounded-2xl p-8 shadow-2xl">
              <img
                src="/ilkearaba.png"
                alt="Konforlu Transfer Araçlarımız"
                className="w-full h-auto rounded-lg"
              />
              <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h4 className="text-white font-bold text-lg mb-3">Neden Bizi Tercih Etmelisiniz?</h4>
                <ul className="space-y-2 text-white">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Deneyimli ve güler yüzlü sürücüler
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Temiz ve bakımlı araçlar
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Uygun ve şeffaf fiyatlandırma
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Hızlı ve güvenli ulaşım
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

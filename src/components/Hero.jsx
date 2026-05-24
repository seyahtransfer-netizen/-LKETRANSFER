import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden min-h-screen lg:min-h-screen md:min-h-[70vh] sm:min-h-[60vh] flex items-center pt-20 md:pt-24 lg:pt-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(220, 38, 38, 0.2) 0%, transparent 50%),
                             radial-gradient(circle at 80% 80%, rgba(185, 28, 28, 0.15) 0%, transparent 50%),
                             radial-gradient(circle at 40% 20%, rgba(127, 29, 29, 0.1) 0%, transparent 50%)`,
          }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          
          {/* Mobile Heading - First on Mobile */}
          <div className="lg:hidden order-1 text-white w-full">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight drop-shadow-lg">
              7/24 Güvenilir ve Konforlu Taksi Hizmeti
            </h1>
            <p className="text-base md:text-lg mb-6 text-gray-100 leading-relaxed drop-shadow-md">
              İstanbul içi, havalimanı ve şehirlerarası ulaşım ihtiyaçlarınız için hızlı, konforlu ve ekonomik transfer çözümleri sunuyoruz.
            </p>
          </div>

          {/* Left Content - Desktop Only */}
          <div className="hidden lg:block text-white lg:order-1">
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
              7/24 Güvenilir ve Konforlu Taksi Hizmeti
            </h1>
            <p className="text-base md:text-lg lg:text-xl mb-8 text-gray-100 leading-relaxed drop-shadow-md">
              İstanbul içi, havalimanı ve şehirlerarası ulaşım ihtiyaçlarınız için hızlı, konforlu ve ekonomik transfer çözümleri sunuyoruz.
            </p>

            {/* Phone Number Highlight - Desktop Only */}
            <div className="hidden lg:block bg-white/20 backdrop-blur-md border-2 border-white/40 rounded-2xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8 shadow-2xl">
              <p className="text-xs md:text-sm text-gray-200 mb-1 md:mb-2">Hemen Arayın</p>
              <a 
                href="tel:05369333901" 
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-white hover:text-red-300 transition-colors block drop-shadow-lg"
              >
                0536 933 39 01
              </a>
            </div>

            {/* CTA Buttons - Desktop Only */}
            <div className="hidden lg:flex flex-row flex-wrap gap-3 md:gap-4">
              <a
                href="tel:05369333901"
                className="btn-primary text-center flex items-center justify-center text-base md:text-lg px-6 md:px-8 py-3 md:py-4"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Hemen Ara
              </a>
              <a
                href="https://wa.me/905369333901"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-center flex items-center justify-center text-base md:text-lg"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp'tan Yaz
              </a>
            </div>
          </div>

          {/* Mobile CTA Section */}
          <div className="lg:hidden order-2 text-white w-full">
            {/* Phone Number Highlight */}
            <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 rounded-2xl p-4 mb-4 shadow-2xl">
              <p className="text-xs text-gray-200 mb-1">Hemen Arayın</p>
              <a 
                href="tel:05369333901" 
                className="text-2xl font-bold text-white hover:text-red-300 transition-colors block drop-shadow-lg"
              >
                0536 933 39 01
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3">
              <a
                href="tel:05369333901"
                className="btn-primary text-center flex items-center justify-center text-base px-6 py-3 w-full"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Hemen Ara
              </a>
              <a
                href="https://wa.me/905369333901"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-center flex items-center justify-center text-base w-full"
              >
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                WhatsApp'tan Yaz
              </a>
            </div>
          </div>

          {/* Right Content - Car Image */}
          <div className="relative order-3 lg:order-2">
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-10 shadow-2xl border border-white/20">
              <img
                src="/ilkearaba.png"
                alt="Konforlu Transfer Aracı"
                className="w-full h-auto rounded-xl md:rounded-2xl shadow-xl"
              />
              <div className="mt-4 md:mt-6 lg:mt-8 grid grid-cols-2 gap-3 md:gap-4 lg:gap-6 text-white">
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-300">7/24</div>
                  <div className="text-xs md:text-sm lg:text-base text-gray-300 mt-1 md:mt-2">Hizmet</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg md:rounded-xl p-3 md:p-4 border border-white/20">
                  <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-red-300">100%</div>
                  <div className="text-xs md:text-sm lg:text-base text-gray-300 mt-1 md:mt-2">Güvenilir</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;

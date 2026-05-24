import React from 'react';

const Regions = () => {
  const regions = [
    {
      title: 'Avrupa Yakası',
      description: 'Beşiktaş, Şişli, Beyoğlu, Bakırköy, Fatih, Eyüpsultan ve tüm Avrupa Yakası ilçelerine hızlı transfer hizmeti.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      title: 'Anadolu Yakası',
      description: 'Kadıköy, Üsküdar, Maltepe, Kartal, Pendik, Ataşehir ve tüm Anadolu Yakası bölgelerine kesintisiz ulaşım.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      title: 'İstanbul Havalimanı',
      description: 'İstanbul Havalimanı\'na ve havalimanından şehrin her noktasına konforlu transfer. Uçuş saatinize uygun zamanında hizmet.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
        </svg>
      )
    },
    {
      title: 'Sabiha Gökçen Havalimanı',
      description: 'Sabiha Gökçen Havalimanı transfer hizmeti. Anadolu Yakası\'ndan hızlı ve ekonomik havalimanı ulaşımı.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
        </svg>
      )
    },
    {
      title: 'Şehirlerarası Rotalar',
      description: 'İstanbul çıkışlı Bursa, Kocaeli, Tekirdağ, Edirne ve diğer şehirlere güvenli yolculuk hizmeti.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      title: 'Merkezi İlçeler',
      description: 'Taksim, Levent, Maslak, Mecidiyeköy gibi merkezi iş ve alışveriş bölgelerine hızlı erişim.',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
      )
    }
  ];

  return (
    <section id="regions" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Hizmet Bölgelerimiz</h2>
          <p className="section-subtitle">
            İstanbul'un her noktasına ve şehirlerarası güvenli ulaşım
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, index) => (
            <div
              key={index}
              className="card group"
            >
              <div className="text-primary-dark mb-4 group-hover:scale-110 transition-transform duration-300">
                {region.icon}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">
                {region.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {region.description}
              </p>
              <a
                href="tel:05369333901"
                className="inline-flex items-center text-primary-dark font-semibold hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                0536 933 39 01
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Regions;

import React, { useState } from 'react';

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null);

  const blogPosts = [
    {
      title: 'İstanbul Havalimanı Transfer Rehberi - İlke Transfer',
      date: '15 Mayıs 2026',
      excerpt: 'İlke Transfer ile havalimanı transferinde dikkat edilmesi gerekenler. Uçuş saatinize göre ideal kalkış zamanı, bagaj hazırlığı ve güvenli yolculuk ipuçları.',
      image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800',
      category: 'Havalimanı',
      fullContent: 'Havalimanı transferi, seyahatinizin en kritik aşamalarından biridir. İlke Transfer olarak, yıllardır İstanbul havalimanlarına güvenli ve konforlu transfer hizmeti sunuyoruz. Uçuş saatinizden en az 2-3 saat önce yola çıkmanızı öneririz. Trafik yoğunluğu ve havalimanı güvenlik kontrolleri göz önünde bulundurulmalıdır. Bagajlarınızı önceden hazırlayın ve önemli belgelerinizi yanınızda taşıyın. 7/24 aktif hattımızdan rezervasyon yapabilir, deneyimli sürücülerimizle güvenli bir yolculuk yapabilirsiniz.'
    },
    {
      title: 'Gece Ulaşımında Güvenlik - İlke Transfer Farkı',
      date: '10 Mayıs 2026',
      excerpt: 'İlke Transfer ile gece saatlerinde güvenli ulaşım. 7/24 aktif hattımız, deneyimli sürücülerimiz ve güvenlik önlemlerimiz hakkında bilmeniz gerekenler.',
      image: 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=800',
      category: 'Güvenlik',
      fullContent: 'Gece saatlerinde ulaşım, özellikle büyük şehirlerde güvenlik açısından hassas bir konudur. İlke Transfer olarak, gece ulaşımında en üst düzey güvenlik standartlarını uyguluyoruz. Tüm araçlarımız GPS takip sistemli, sürücülerimiz deneyimli ve güvenlik eğitimli. 7/24 aktif müşteri hizmetlerimiz sayesinde her an bizimle iletişime geçebilirsiniz. Gece tarifelerimiz uygun fiyatlı ve güvenilirdir. Özellikle havalimanı transferlerinde gece saatlerinde de hizmet vermekteyiz.'
    },
    {
      title: 'Şehirlerarası Konforlu Yolculuk İpuçları',
      date: '5 Mayıs 2026',
      excerpt: 'İlke Transfer ile uzun yolculuklarda konfor ve güvenlik. Şehirlerarası transfer hizmetlerimizde sunduğumuz özel imkanlar ve yolculuk önerileri.',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=800',
      category: 'Şehirlerarası',
      fullContent: 'Şehirlerarası yolculuklar, konfor ve güvenlik açısından özel dikkat gerektirir. İlke Transfer olarak, İstanbul\'dan Türkiye\'nin birçok şehrine transfer hizmeti sunuyoruz. Araçlarımız uzun yolculuklar için özel olarak donatılmıştır. Klima, müzik sistemi ve konforlu koltuklar ile yolculuğunuz keyifli geçecektir. Deneyimli sürücülerimiz, güzergah bilgisi ve güvenli sürüş teknikleri ile size hizmet vermektedir. Şehirlerarası transferlerimizde özel fiyat avantajlarımızdan yararlanabilirsiniz.'
    }
  ];

  const openModal = (post) => {
    setSelectedPost(post);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Blog & Rehber</h2>
          <p className="section-subtitle">
            Transfer ve ulaşım hakkında faydalı bilgiler
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="card group overflow-hidden cursor-pointer"
              onClick={() => openModal(post)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 h-48">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-dark text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                {post.date}
              </div>
              <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-primary-dark transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {post.excerpt}
              </p>
              <button className="text-primary-dark font-semibold hover:text-primary transition-colors inline-flex items-center">
                Devamını Oku
                <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </article>
          ))}
        </div>

        {/* Modal */}
        {selectedPost && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={closeModal}>
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="relative">
                <img 
                  src={selectedPost.image} 
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-t-2xl"
                />
                <button 
                  onClick={closeModal}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-8">
                <span className="bg-primary-dark text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {selectedPost.category}
                </span>
                <h2 className="text-3xl font-bold text-dark mt-4 mb-2">{selectedPost.title}</h2>
                <p className="text-gray-500 text-sm mb-6 flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  {selectedPost.date}
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {selectedPost.fullContent}
                </p>
                <div className="flex gap-4">
                  <a href="tel:05369333901" className="btn-primary flex-1 text-center">
                    Hemen Ara
                  </a>
                  <button onClick={closeModal} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-colors">
                    Kapat
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;

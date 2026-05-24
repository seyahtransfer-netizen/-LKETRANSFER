import { useState } from 'react';

const locations = [
  { name: "Taksim", slug: "taksim", lat: 41.0369, lng: 28.9850 },
  { name: "Kadıköy", slug: "kadikoy", lat: 40.9900, lng: 29.0250 },
  { name: "Beşiktaş", slug: "besiktas", lat: 41.0422, lng: 29.0070 },
  { name: "Şişli", slug: "sisli", lat: 41.0602, lng: 28.9870 },
  { name: "Beyoğlu", slug: "beyoglu", lat: 41.0370, lng: 28.9784 },
  { name: "Üsküdar", slug: "uskudar", lat: 41.0226, lng: 29.0100 },
  { name: "Maltepe", slug: "maltepe", lat: 40.9339, lng: 29.1270 },
  { name: "Bakırköy", slug: "bakirkoy", lat: 40.9800, lng: 28.8700 },
  { name: "Ataşehir", slug: "atasehir", lat: 40.9827, lng: 29.1230 },
  { name: "Kartal", slug: "kartal", lat: 40.9000, lng: 29.1833 },
  { name: "Pendik", slug: "pendik", lat: 40.8783, lng: 29.2333 },
  { name: "Ümraniye", slug: "umraniye", lat: 41.0167, lng: 29.1167 },
  { name: "Sarıyer", slug: "sariyer", lat: 41.1667, lng: 29.0500 },
  { name: "Eyüpsultan", slug: "eyupsultan", lat: 41.0500, lng: 28.9333 },
  { name: "Fatih", slug: "fatih", lat: 41.0192, lng: 28.9497 },
  { name: "Zeytinburnu", slug: "zeytinburnu", lat: 40.9900, lng: 28.9000 },
  { name: "Kağıthane", slug: "kagithane", lat: 41.0833, lng: 28.9667 },
  { name: "Esenyurt", slug: "esenyurt", lat: 41.0333, lng: 28.6667 },
  { name: "Beylikdüzü", slug: "beylikduzu", lat: 40.9900, lng: 28.6400 },
  { name: "Sabiha Gökçen Havalimanı", slug: "sabiha-gokcen", lat: 40.8986, lng: 29.3092 },
  { name: "İstanbul Havalimanı", slug: "istanbul-havalimani", lat: 41.2753, lng: 28.7519 },
  { name: "Bursa", slug: "bursa", lat: 40.1826, lng: 29.0665 },
  { name: "Kocaeli", slug: "kocaeli", lat: 40.8533, lng: 29.8815 },
  { name: "Yalova", slug: "yalova", lat: 40.6500, lng: 29.2667 },
  { name: "Sakarya", slug: "sakarya", lat: 40.7569, lng: 30.3783 },
];

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const straightDistance = R * c;
  return straightDistance * 1.5;
}

function calculateBridgeFee(from, to) {
  const fromEurope = from.lng < 29.05;
  const toEurope = to.lng < 29.05;
  if (fromEurope !== toEurope) {
    return 170;
  }
  return 0;
}

export default function PriceCalculator() {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [pricePerKm, setPricePerKm] = useState(25);
  const [result, setResult] = useState(null);

  const calculatePrice = () => {
    if (!fromLocation || !toLocation) {
      alert("Lütfen nereden ve nereye gideceğinizi seçin!");
      return;
    }

    const from = locations.find(l => l.slug === fromLocation);
    const to = locations.find(l => l.slug === toLocation);

    if (!from || !to) return;

    const distance = Math.round(calculateDistance(from.lat, from.lng, to.lat, to.lng) * 10) / 10;
    const duration = Math.round((distance / 40) * 60);
    const bridgeFee = calculateBridgeFee(from, to);
    const openingFee = 30;
    const kmPrice = Math.round(distance * pricePerKm);
    
    let trafficFee = 0;
    if (distance > 30) {
      trafficFee = 100;
    } else if (distance > 15) {
      trafficFee = 50;
    }
    
    const rawTotal = openingFee + kmPrice + bridgeFee + trafficFee;
    const totalPrice = Math.ceil(rawTotal / 50) * 50;

    setResult({
      distance,
      duration,
      bridgeFee,
      openingFee,
      kmPrice,
      trafficFee,
      rawTotal,
      totalPrice
    });
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-red-50 to-gray-100">
      <div className="container max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block p-3 bg-primary-dark/10 rounded-full mb-4">
            <svg className="w-8 h-8 text-primary-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-dark">
            Transfer Fiyat Hesaplama
          </h2>
          <p className="text-xl text-gray-600">
            Nereden nereye gideceğinizi seçin, anında fiyat öğrenin
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-lg shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-dark" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                Nereden
              </label>
              <select
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-dark focus:border-transparent"
              >
                <option value="">Başlangıç noktası seçin</option>
                {locations.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-primary-dark" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                </svg>
                Nereye
              </label>
              <select
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-dark focus:border-transparent"
              >
                <option value="">Varış noktası seçin</option>
                {locations.map((loc) => (
                  <option key={loc.slug} value={loc.slug}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">
              Araç Tipi Seçin
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setPricePerKm(25)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  pricePerKm === 25
                    ? "border-primary-dark bg-red-50 font-semibold"
                    : "border-gray-300 hover:border-primary"
                }`}
              >
                <div className="text-lg sm:text-xl font-bold">25 ₺/km</div>
                <span className="block text-sm text-gray-600 mt-1">Normal</span>
              </button>
              <button
                onClick={() => setPricePerKm(30)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  pricePerKm === 30
                    ? "border-primary-dark bg-red-50 font-semibold"
                    : "border-gray-300 hover:border-primary"
                }`}
              >
                <div className="text-lg sm:text-xl font-bold">30 ₺/km</div>
                <span className="block text-sm text-gray-600 mt-1">VIP</span>
              </button>
            </div>
          </div>

          <button
            onClick={calculatePrice}
            className="w-full bg-primary-dark text-white py-3 px-6 rounded-lg hover:bg-primary-darker font-semibold flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Fiyat Hesapla
          </button>

          {result && (
            <div className="mt-8 p-4 sm:p-6 bg-red-50 rounded-lg border-2 border-primary">
              <h3 className="font-bold text-xl mb-4 text-center">Transfer Detayları</h3>
              
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4">
                <div className="text-center p-3 sm:p-4 bg-white rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-primary-dark">{result.distance} km</div>
                  <div className="text-xs sm:text-sm text-gray-600">Mesafe</div>
                </div>
                <div className="text-center p-3 sm:p-4 bg-white rounded-lg">
                  <div className="text-xl sm:text-2xl font-bold text-primary-dark">
                    {Math.floor(result.duration / 60)}s {result.duration % 60}dk
                  </div>
                  <div className="text-xs sm:text-sm text-gray-600">Tahmini Süre</div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center p-2 sm:p-3 bg-white rounded">
                  <span className="text-xs sm:text-sm text-gray-600">Açılış Ücreti</span>
                  <span className="font-semibold text-sm sm:text-base">{result.openingFee} ₺</span>
                </div>
                <div className="flex justify-between items-center p-2 sm:p-3 bg-white rounded">
                  <span className="text-xs sm:text-sm text-gray-600">Mesafe ({result.distance} km × {pricePerKm} ₺)</span>
                  <span className="font-semibold text-sm sm:text-base">{result.kmPrice.toLocaleString('tr-TR')} ₺</span>
                </div>
                {result.bridgeFee > 0 && (
                  <div className="flex justify-between items-center p-2 sm:p-3 bg-white rounded">
                    <span className="text-xs sm:text-sm text-gray-600">Köprü Geçişi</span>
                    <span className="font-semibold text-sm sm:text-base">{result.bridgeFee} ₺</span>
                  </div>
                )}
                {result.trafficFee > 0 && (
                  <div className="flex justify-between items-center p-2 sm:p-3 bg-white rounded">
                    <span className="text-xs sm:text-sm text-gray-600">Trafik Ücreti</span>
                    <span className="font-semibold text-sm sm:text-base">{result.trafficFee} ₺</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center p-3 sm:p-4 bg-primary-dark/10 rounded-lg border-2 border-primary-dark">
                <span className="font-bold text-base sm:text-lg">Toplam Ücret</span>
                <span className="font-bold text-xl sm:text-2xl text-primary-dark">
                  {result.totalPrice.toLocaleString('tr-TR')} ₺
                </span>
              </div>

              <div className="mt-4 p-3 sm:p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm sm:text-base text-yellow-800 font-semibold text-center">
                  📞 Net fiyat için lütfen arayınız: <a href="tel:05369333901" className="underline hover:text-yellow-900">0536 933 39 01</a>
                </p>
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  * Fiyatlar tahminidir. Trafik durumu, köprü geçiş ücretleri ve özel isteklere göre değişebilir.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

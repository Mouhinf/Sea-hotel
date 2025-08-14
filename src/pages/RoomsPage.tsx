import React, { useState } from 'react';
import { Wifi, Car, Coffee, Bath, Tv, Wind, Users, Bed } from 'lucide-react';

interface RoomsPageProps {
  setCurrentPage: (page: any) => void;
}

export default function RoomsPage({ setCurrentPage }: RoomsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const roomCategories = [
    { id: 'all', label: 'Toutes les chambres' },
    { id: 'standard', label: 'Chambres Standard' },
    { id: 'suite', label: 'Suites' },
    { id: 'presidential', label: 'Suites Présidentielles' }
  ];

  const rooms = [
    {
      id: 1,
      category: 'standard',
      title: 'Chambre Standard',
      price: 120,
      image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '25m²',
      capacity: 2,
      beds: '1 lit double',
      features: ['WiFi gratuit', 'Climatisation', 'TV satellite', 'Minibar', 'Coffre-fort', 'Vue jardin'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Wind className="w-5 h-5" />, name: 'Climatisation' },
        { icon: <Tv className="w-5 h-5" />, name: 'TV satellite' },
        { icon: <Coffee className="w-5 h-5" />, name: 'Minibar' },
      ]
    },
    {
      id: 2,
      category: 'standard',
      title: 'Chambre Standard Plus',
      price: 160,
      image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '30m²',
      capacity: 3,
      beds: '1 lit double + 1 lit simple',
      features: ['WiFi gratuit', 'Climatisation', 'TV satellite', 'Minibar', 'Balcon', 'Vue partielle océan'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Wind className="w-5 h-5" />, name: 'Climatisation' },
        { icon: <Tv className="w-5 h-5" />, name: 'TV satellite' },
        { icon: <Bath className="w-5 h-5" />, name: 'Balcon privé' },
      ]
    },
    {
      id: 3,
      category: 'suite',
      title: 'Suite Océan',
      price: 250,
      image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '45m²',
      capacity: 4,
      beds: '1 lit king size',
      features: ['WiFi gratuit', 'Climatisation', 'TV satellite', 'Minibar', 'Balcon', 'Vue océan', 'Salon séparé'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Wind className="w-5 h-5" />, name: 'Climatisation' },
        { icon: <Coffee className="w-5 h-5" />, name: 'Service en chambre' },
        { icon: <Bath className="w-5 h-5" />, name: 'Baignoire jacuzzi' },
      ]
    },
    {
      id: 4,
      category: 'suite',
      title: 'Suite Familiale',
      price: 320,
      image: 'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '60m²',
      capacity: 6,
      beds: '2 chambres séparées',
      features: ['WiFi gratuit', 'Climatisation', '2 TV satellite', 'Minibar', '2 Balcons', 'Vue océan', 'Kitchenette'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Users className="w-5 h-5" />, name: 'Jusqu\'à 6 personnes' },
        { icon: <Coffee className="w-5 h-5" />, name: 'Kitchenette' },
        { icon: <Bed className="w-5 h-5" />, name: '2 chambres' },
      ]
    },
    {
      id: 5,
      category: 'presidential',
      title: 'Suite Présidentielle',
      price: 450,
      image: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '80m²',
      capacity: 4,
      beds: '1 lit king size',
      features: ['WiFi gratuit', 'Climatisation', 'TV satellite', 'Bar privé', 'Terrasse', 'Vue panoramique océan', 'Service concierge'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Car className="w-5 h-5" />, name: 'Service concierge' },
        { icon: <Coffee className="w-5 h-5" />, name: 'Bar privé' },
        { icon: <Bath className="w-5 h-5" />, name: 'Spa privé' },
      ]
    },
    {
      id: 6,
      category: 'presidential',
      title: 'Suite Royale',
      price: 650,
      image: 'https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      size: '120m²',
      capacity: 6,
      beds: '2 chambres king size',
      features: ['WiFi gratuit', 'Climatisation', '3 TV satellite', 'Bar privé', 'Terrasse privée', 'Vue panoramique', 'Butler personnel'],
      amenities: [
        { icon: <Wifi className="w-5 h-5" />, name: 'WiFi gratuit' },
        { icon: <Users className="w-5 h-5" />, name: 'Butler personnel' },
        { icon: <Coffee className="w-5 h-5" />, name: 'Bar & cuisine privée' },
        { icon: <Bath className="w-5 h-5" />, name: 'Spa & jacuzzi' },
      ]
    }
  ];

  const filteredRooms = selectedCategory === 'all' 
    ? rooms 
    : rooms.filter(room => room.category === selectedCategory);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Chambres & Suites
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Découvrez notre collection de chambres élégantes et de suites luxueuses, conçues pour votre confort absolu
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {roomCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room) => (
              <div 
                key={room.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-blue-600 font-bold text-xl">{room.price}€</span>
                    <span className="text-gray-600 text-sm">/nuit</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-blue-600/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">{room.size}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{room.title}</h3>
                  
                  <div className="flex items-center text-gray-600 mb-4">
                    <Users className="w-4 h-4 mr-2" />
                    <span className="mr-4">{room.capacity} personnes</span>
                    <Bed className="w-4 h-4 mr-2" />
                    <span>{room.beds}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-gray-600">
                        <div className="text-blue-600 mr-2">
                          {amenity.icon}
                        </div>
                        <span className="text-sm">{amenity.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-gray-800">Équipements inclus:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.features.slice(0, 4).map((feature, index) => (
                        <span 
                          key={index}
                          className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                      {room.features.length > 4 && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                          +{room.features.length - 4} autres
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setCurrentPage('booking')}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 font-medium"
                    >
                      Réserver
                    </button>
                    <button className="px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 font-medium">
                      Détails
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Équipements Inclus
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tous nos hébergements incluent une gamme complète d'équipements pour votre confort
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { icon: <Wifi className="w-8 h-8" />, name: 'WiFi Gratuit' },
              { icon: <Wind className="w-8 h-8" />, name: 'Climatisation' },
              { icon: <Tv className="w-8 h-8" />, name: 'TV Satellite' },
              { icon: <Coffee className="w-8 h-8" />, name: 'Minibar' },
              { icon: <Bath className="w-8 h-8" />, name: 'Salle de bain' },
              { icon: <Car className="w-8 h-8" />, name: 'Service navette' }
            ].map((amenity, index) => (
              <div key={index} className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
                <div className="text-blue-600 mb-3 flex justify-center">
                  {amenity.icon}
                </div>
                <div className="text-gray-800 font-medium text-sm">{amenity.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à réserver votre séjour ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Choisissez parmi nos chambres et suites exceptionnelles pour vivre une expérience inoubliable
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('booking')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Réserver maintenant
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
            >
              Demander un devis
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
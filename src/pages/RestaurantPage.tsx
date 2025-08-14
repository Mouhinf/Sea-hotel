import React from 'react';
import { Clock, Utensils, Phone, MapPin, Star } from 'lucide-react';

export default function RestaurantPage() {
  const menuCategories = [
    {
      title: "Spécialités Mauritaniennes",
      items: [
        { name: "Tiéboudienne", description: "Riz au poisson, légumes et sauce tomate traditionnelle", price: "25€" },
        { name: "Méchoui d'agneau", description: "Agneau grillé aux épices locales, servi avec riz parfumé", price: "35€" },
        { name: "Couscous aux légumes", description: "Couscous maison avec légumes de saison et bouillon parfumé", price: "22€" },
        { name: "Tagine de chameau", description: "Spécialité du désert mijotée aux dattes et amandes", price: "40€" }
      ]
    },
    {
      title: "Cuisine Internationale",
      items: [
        { name: "Saumon grillé", description: "Saumon de l'Atlantique, légumes croquants et sauce hollandaise", price: "32€" },
        { name: "Entrecôte française", description: "Pièce de bœuf français, frites maison et sauce béarnaise", price: "38€" },
        { name: "Paella aux fruits de mer", description: "Riz bomba, langoustines, moules et crevettes", price: "45€" },
        { name: "Pasta aux truffes", description: "Tagliatelles fraîches, truffes noires et parmesan", price: "28€" }
      ]
    },
    {
      title: "Desserts & Boissons",
      items: [
        { name: "Baklawa aux pistaches", description: "Pâtisserie orientale, miel et pistaches", price: "12€" },
        { name: "Tarte au citron", description: "Pâte sablée, crème citron et meringue italienne", price: "10€" },
        { name: "Thé à la menthe", description: "Thé vert traditionnel mauritanien", price: "5€" },
        { name: "Jus frais", description: "Orange, mangue, goyave (selon saison)", price: "8€" }
      ]
    }
  ];

  const atmosphere = [
    {
      title: "Terrasse Vue Océan",
      description: "Dînez face à l'océan Atlantique avec une vue imprenable sur le coucher de soleil",
      image: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      title: "Salon VIP",
      description: "Espace privatisé pour vos événements d'affaires et célébrations",
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    },
    {
      title: "Bar Lounge",
      description: "Ambiance cosy pour l'apéritif avec une sélection de vins et cocktails",
      image: "https://images.pexels.com/photos/1833586/pexels-photo-1833586.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Restaurant Sea Lounge
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Savourez une expérience culinaire exceptionnelle avec vue sur l'océan Atlantique
          </p>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
              <Clock className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Horaires</h3>
              <p className="text-gray-600 mb-2">Petit-déjeuner : 6h30 - 10h30</p>
              <p className="text-gray-600 mb-2">Déjeuner : 12h00 - 15h00</p>
              <p className="text-gray-600">Dîner : 19h00 - 23h00</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
              <Utensils className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Cuisines</h3>
              <p className="text-gray-600 mb-2">Mauritanienne traditionnelle</p>
              <p className="text-gray-600 mb-2">Française gastronomique</p>
              <p className="text-gray-600">Méditerranéenne</p>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
              <Star className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Capacité</h3>
              <p className="text-gray-600 mb-2">120 places assises</p>
              <p className="text-gray-600 mb-2">Terrasse 60 places</p>
              <p className="text-gray-600">Salon privé 20 places</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Notre Menu
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une carte raffinée alliant traditions mauritaniennes et cuisine internationale
            </p>
          </div>

          <div className="space-y-12">
            {menuCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center pb-4 border-b border-gray-200">
                  {category.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between items-start p-4 hover:bg-blue-50 rounded-lg transition-colors duration-200">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 text-lg mb-2">{item.name}</h4>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                      </div>
                      <div className="text-2xl font-bold text-blue-600 ml-4">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nos Espaces
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos différents espaces conçus pour chaque moment de votre journée
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {atmosphere.map((space, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{space.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{space.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef's Special */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Les Recommandations du Chef
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Notre chef exécutif Omar Hassan vous propose chaque jour des créations uniques 
                mêlant les saveurs authentiques de la Mauritanie aux techniques culinaires modernes.
              </p>
              <div className="space-y-4">
                <div className="flex items-center text-blue-100">
                  <Star className="w-6 h-6 text-yellow-400 mr-3 fill-current" />
                  <span>Plat du jour avec produits locaux</span>
                </div>
                <div className="flex items-center text-blue-100">
                  <Star className="w-6 h-6 text-yellow-400 mr-3 fill-current" />
                  <span>Menu dégustation 7 services</span>
                </div>
                <div className="flex items-center text-blue-100">
                  <Star className="w-6 h-6 text-yellow-400 mr-3 fill-current" />
                  <span>Accord mets et vins personnalisé</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/2696064/pexels-photo-2696064.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Chef Omar Hassan"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <Utensils className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">Chef Omar Hassan</div>
                    <div className="text-sm text-gray-600">15 ans d'expérience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Réservez votre table
            </h2>
            <p className="text-xl text-gray-600">
              Garantissez-vous une place dans notre restaurant avec vue sur l'océan
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-8 shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="+222 XX XX XX XX"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Heure</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>19:00</option>
                    <option>19:30</option>
                    <option>20:00</option>
                    <option>20:30</option>
                    <option>21:00</option>
                    <option>21:30</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Personnes</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>2 personnes</option>
                    <option>3 personnes</option>
                    <option>4 personnes</option>
                    <option>5 personnes</option>
                    <option>6 personnes</option>
                    <option>Plus de 6</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Demandes spéciales</label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Allergies alimentaires, table en terrasse, occasion spéciale..."
                />
              </div>

              <div className="text-center">
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Réserver ma table
                </button>
              </div>
            </form>
          </div>

          <div className="mt-12 text-center space-y-4">
            <div className="flex items-center justify-center text-gray-600">
              <Phone className="w-5 h-5 mr-2" />
              <span>Réservations par téléphone : +222 XX XX XX XX</span>
            </div>
            <div className="flex items-center justify-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2" />
              <span>Sea Hotel NCK, Nouakchott, Mauritanie</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
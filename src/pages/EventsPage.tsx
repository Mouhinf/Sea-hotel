import React from 'react';
import { Users, Calendar, MapPin, Star, Mic, Camera, Coffee, Utensils, Wifi, Volume2 } from 'lucide-react';

export default function EventsPage() {
  const eventSpaces = [
    {
      title: "Grande Salle de Conférence",
      capacity: 300,
      size: "400m²",
      setup: ["Théâtre", "Classe", "U-Shape", "Cocktail"],
      image: "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "800€/jour",
      features: ["Système audiovisuel complet", "Éclairage professionnel", "Climatisation", "WiFi haute performance"]
    },
    {
      title: "Salon Exécutif",
      capacity: 50,
      size: "80m²",
      setup: ["Boardroom", "U-Shape", "Classe"],
      image: "https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "400€/jour",
      features: ["Table de réunion premium", "Écran 75 pouces", "Système de visioconférence", "Service café"]
    },
    {
      title: "Terrasse Événementielle",
      capacity: 200,
      size: "300m²",
      setup: ["Cocktail", "Banquet", "Réception"],
      image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "1200€/jour",
      features: ["Vue panoramique océan", "Bar intégré", "Cuisine ouverte", "Éclairage d'ambiance"]
    },
    {
      title: "Salle Polyvalente",
      capacity: 120,
      size: "150m²",
      setup: ["Théâtre", "Banquet", "Cocktail", "Workshop"],
      image: "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "600€/jour",
      features: ["Modulaire", "Équipement mobile", "Accès direct jardin", "Parking privé"]
    }
  ];

  const eventTypes = [
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: "Séminaires d'Entreprise",
      description: "Espaces professionnels équipés pour vos réunions, formations et présentations",
      services: ["Équipement audiovisuel", "Service traiteur", "Support technique", "WiFi pro"]
    },
    {
      icon: <Star className="w-12 h-12 text-blue-600" />,
      title: "Mariages & Célébrations",
      description: "Célébrez vos moments précieux dans un cadre exceptionnel face à l'océan",
      services: ["Coordination mariage", "Décoration florale", "Menu personnalisé", "Suite nuptiale"]
    },
    {
      icon: <Mic className="w-12 h-12 text-blue-600" />,
      title: "Conférences & Congrès",
      description: "Accueillez vos événements internationaux avec notre infrastructure moderne",
      services: ["Traduction simultanée", "Enregistrement", "Streaming live", "Support multimédia"]
    },
    {
      icon: <Camera className="w-12 h-12 text-blue-600" />,
      title: "Lancements & Galas",
      description: "Impressionnez vos invités avec nos espaces prestigieux et notre service haut de gamme",
      services: ["Scénographie", "Éclairage spectacle", "Animation", "Service premium"]
    }
  ];

  const packages = [
    {
      title: "Package Business",
      price: "150€/personne",
      duration: "Journée complète",
      includes: [
        "Salle équipée audiovisuel",
        "Pause café matin et après-midi",
        "Déjeuner buffet",
        "Blocs-notes et stylos",
        "WiFi haute performance",
        "Support technique"
      ],
      ideal: "Séminaires, formations, réunions"
    },
    {
      title: "Package Prestige",
      price: "280€/personne",
      duration: "Soirée complète",
      includes: [
        "Salle avec vue océan",
        "Cocktail d'accueil",
        "Dîner 4 services",
        "Vins sélectionnés",
        "Animation musicale",
        "Décoration incluse"
      ],
      ideal: "Galas, lancements, célébrations"
    },
    {
      title: "Package Mariage",
      price: "Sur mesure",
      duration: "Weekend complet",
      includes: [
        "Coordination dédiée",
        "Décoration personnalisée",
        "Menu gastronomique",
        "Suite nuptiale offerte",
        "Photographe professionnel",
        "Brunch du lendemain"
      ],
      ideal: "Mariages intimistes ou grandioses"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Événements & Réceptions
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Transformez vos événements en moments inoubliables dans nos espaces d'exception avec vue sur l'océan
          </p>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Types d'Événements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quel que soit votre événement, nous avons l'expertise et les installations pour le rendre mémorable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eventTypes.map((eventType, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-blue-50 rounded-full">
                    {eventType.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3">{eventType.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{eventType.description}</p>
                
                <div className="space-y-2">
                  {eventType.services.map((service, serviceIndex) => (
                    <div key={serviceIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Spaces */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nos Espaces Événementiels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos salles modulables et équipées pour accueillir tous types d'événements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {eventSpaces.map((space, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
                    <span className="text-blue-600 font-bold">{space.price}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{space.title}</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-gray-600">
                      <Users className="w-5 h-5 mr-2 text-blue-600" />
                      <span>{space.capacity} personnes</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                      <span>{space.size}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Configurations possibles:</h4>
                    <div className="flex flex-wrap gap-2">
                      {space.setup.map((setup, setupIndex) => (
                        <span 
                          key={setupIndex}
                          className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {setup}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    <h4 className="font-semibold text-gray-800">Équipements inclus:</h4>
                    {space.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 font-medium">
                    Demander un devis
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nos Forfaits Événements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des formules complètes adaptées à tous vos besoins événementiels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div 
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  index === 1 ? 'ring-2 ring-blue-600 scale-105' : ''
                }`}
              >
                {index === 1 && (
                  <div className="text-center mb-4">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Le plus populaire
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2">{pkg.price}</div>
                  <div className="text-gray-600">{pkg.duration}</div>
                </div>

                <div className="space-y-3 mb-6">
                  {pkg.includes.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center text-gray-700">
                      <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center mb-6 p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm font-medium text-blue-800">Idéal pour:</div>
                  <div className="text-sm text-blue-700">{pkg.ideal}</div>
                </div>

                <button className={`w-full py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                  index === 1 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800' 
                    : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                }`}>
                  {pkg.price === 'Sur mesure' ? 'Demander un devis' : 'Réserver ce forfait'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services & Equipment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Services & Équipements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tout l'équipement professionnel et les services nécessaires à la réussite de votre événement
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              { icon: <Volume2 className="w-8 h-8" />, name: 'Sonorisation' },
              { icon: <Camera className="w-8 h-8" />, name: 'Éclairage' },
              { icon: <Wifi className="w-8 h-8" />, name: 'WiFi Pro' },
              { icon: <Coffee className="w-8 h-8" />, name: 'Traiteur' },
              { icon: <Utensils className="w-8 h-8" />, name: 'Service table' },
              { icon: <Users className="w-8 h-8" />, name: 'Staff dédié' }
            ].map((equipment, index) => (
              <div key={index} className="text-center p-4 rounded-xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
                <div className="text-blue-600 mb-3 flex justify-center">
                  {equipment.icon}
                </div>
                <div className="text-gray-800 font-medium text-sm">{equipment.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Planifiez votre Événement
            </h2>
            <p className="text-xl text-blue-100">
              Contactez notre équipe événementielle pour un devis personnalisé
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom de l'organisation</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Votre entreprise/organisation"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact principal</label>
                  <input
                    type="text"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Nom et prénom"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="contact@entreprise.com"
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type d'événement</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Séminaire</option>
                    <option>Conférence</option>
                    <option>Mariage</option>
                    <option>Gala</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date souhaitée</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre d'invités</label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>20-50 personnes</option>
                    <option>50-100 personnes</option>
                    <option>100-200 personnes</option>
                    <option>Plus de 200</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Détails de votre projet</label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                  placeholder="Décrivez votre événement : objectifs, programme, besoins spécifiques..."
                />
              </div>

              <div className="text-center">
                <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Demander un devis gratuit
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
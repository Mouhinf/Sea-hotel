import React from 'react';
import { Wifi, Car, Waves, Dumbbell, Coffee, Utensils, Clock, Users, Shield, MapPin, Phone, Headphones } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: <Wifi className="w-12 h-12 text-blue-600" />,
      title: "WiFi Haut Débit",
      description: "Internet fibre optique gratuit dans tout l'hôtel, idéal pour le télétravail et les loisirs.",
      features: ["Connexion 100 Mbps", "Couverture complète", "Accès sécurisé", "Support technique 24/7"],
      price: "Gratuit"
    },
    {
      icon: <Car className="w-12 h-12 text-blue-600" />,
      title: "Navette Aéroport",
      description: "Service de transport privé entre l'hôtel et l'aéroport international de Nouakchott.",
      features: ["Véhicules climatisés", "Chauffeurs professionnels", "Réservation 24h à l'avance", "Suivi des vols"],
      price: "25€ par trajet"
    },
    {
      icon: <Waves className="w-12 h-12 text-blue-600" />,
      title: "Piscine & Spa",
      description: "Espace détente avec piscine chauffée, jacuzzi, sauna et soins de bien-être.",
      features: ["Piscine 25m chauffée", "Jacuzzi 8 places", "Sauna finlandais", "Massages thérapeutiques"],
      price: "À partir de 40€"
    },
    {
      icon: <Dumbbell className="w-12 h-12 text-blue-600" />,
      title: "Salle de Fitness",
      description: "Équipement moderne pour maintenir votre forme physique pendant votre séjour.",
      features: ["Équipements Technogym", "Cours collectifs", "Coach personnel", "Ouvert 24h/24"],
      price: "Gratuit pour les résidents"
    },
    {
      icon: <Utensils className="w-12 h-12 text-blue-600" />,
      title: "Service en Chambre",
      description: "Restauration 24h/24 directement dans le confort de votre chambre.",
      features: ["Menu complet", "Service 24h/24", "Livraison en 30min", "Plateaux petit-déjeuner"],
      price: "Selon menu"
    },
    {
      icon: <Coffee className="w-12 h-12 text-blue-600" />,
      title: "Business Center",
      description: "Services d'affaires complets pour vos réunions et besoins professionnels.",
      features: ["Salles de réunion", "Équipement audiovisuel", "Services d'impression", "Secrétariat"],
      price: "À partir de 50€/heure"
    },
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: "Concierge",
      description: "Assistant personnel pour organiser vos activités et découvertes locales.",
      features: ["Réservations restaurants", "Excursions guidées", "Billets spectacles", "Conseils locaux"],
      price: "Service gratuit"
    },
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: "Sécurité 24h/24",
      description: "Surveillance continue et coffres-forts pour votre tranquillité d'esprit.",
      features: ["Agents de sécurité", "Vidéosurveillance", "Coffres-forts", "Accès sécurisé"],
      price: "Inclus"
    }
  ];

  const premiumServices = [
    {
      title: "Yacht Privé",
      description: "Sortie en mer avec yacht privé pour découvrir la côte mauritanienne",
      image: "https://images.pexels.com/photos/1006965/pexels-photo-1006965.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "Sur demande",
      duration: "Demi-journée ou journée complète"
    },
    {
      title: "Excursion Désert",
      description: "Safari dans le désert mauritanien avec guide expérimenté",
      image: "https://images.pexels.com/photos/1127422/pexels-photo-1127422.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "150€ par personne",
      duration: "Journée complète avec repas"
    },
    {
      title: "Découverte Culturelle",
      description: "Visite guidée des sites historiques et marchés traditionnels",
      image: "https://images.pexels.com/photos/4825694/pexels-photo-4825694.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop",
      price: "80€ par personne",
      duration: "Demi-journée avec guide"
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/1006965/pexels-photo-1006965.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Nos Services
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Une gamme complète de services premium pour transformer votre séjour en expérience inoubliable
          </p>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Services de l'Hôtel
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos services conçus pour votre confort, votre bien-être et votre productivité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-blue-50 rounded-full">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-center mb-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-4 border-t border-gray-200">
                  <span className="text-lg font-bold text-blue-600">{service.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Experiences */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Expériences Premium
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez la Mauritanie à travers nos excursions exclusives et expériences uniques
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {premiumServices.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-blue-600 font-bold">{service.price}</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  
                  <div className="flex items-center text-gray-600 mb-4">
                    <Clock className="w-4 h-4 mr-2" />
                    <span className="text-sm">{service.duration}</span>
                  </div>

                  <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 font-medium">
                    Réserver maintenant
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Hours & Contact */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Clock className="w-6 h-6 text-blue-600 mr-3" />
                Horaires des Services
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Réception</span>
                  <span className="text-blue-600 font-medium">24h/24</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Concierge</span>
                  <span className="text-blue-600 font-medium">8h00 - 22h00</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Salle de Fitness</span>
                  <span className="text-blue-600 font-medium">24h/24</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Piscine & Spa</span>
                  <span className="text-blue-600 font-medium">6h00 - 23h00</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-medium text-gray-700">Business Center</span>
                  <span className="text-blue-600 font-medium">7h00 - 22h00</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-medium text-gray-700">Service en Chambre</span>
                  <span className="text-blue-600 font-medium">24h/24</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Headphones className="w-6 h-6 text-blue-600 mr-3" />
                Réserver nos Services
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center text-gray-600">
                  <Phone className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-800">Réception</div>
                    <div>+222 XX XX XX XX (Ext. 0)</div>
                  </div>
                </div>
                
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium text-gray-800">Concierge</div>
                    <div>Hall principal, niveau 0</div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Réservation en ligne</h4>
                  <p className="text-blue-700 text-sm mb-4">
                    Réservez vos services directement depuis votre chambre via notre application mobile
                    ou contactez notre concierge.
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 text-sm font-medium">
                    Télécharger l'app
                  </button>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Forfaits spéciaux</h4>
                  <p className="text-green-700 text-sm">
                    Demandez nos forfaits bien-être, affaires ou découverte pour des tarifs préférentiels
                    sur nos services premium.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à découvrir nos services ?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Contactez notre équipe pour personnaliser votre séjour selon vos besoins et envies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Contacter le concierge
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Voir nos forfaits
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
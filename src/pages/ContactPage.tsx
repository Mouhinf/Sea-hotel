import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, Car, Plane, Navigation } from 'lucide-react';

export default function ContactPage() {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-blue-600" />,
      title: "Adresse",
      details: [
        "Sea Hotel NCK",
        "Avenue de la République",
        "Nouakchott, Mauritanie"
      ]
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-600" />,
      title: "Téléphone",
      details: [
        "+222 XX XX XX XX",
        "+222 XX XX XX XX (Mobile)",
        "WhatsApp disponible"
      ]
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      title: "Email",
      details: [
        "contact@seahotelnck.com",
        "reservation@seahotelnck.com",
        "events@seahotelnck.com"
      ]
    },
    {
      icon: <Clock className="w-6 h-6 text-blue-600" />,
      title: "Horaires",
      details: [
        "Réception : 24h/24",
        "Concierge : 8h00 - 22h00",
        "Restaurant : 6h30 - 23h00"
      ]
    }
  ];

  const departments = [
    {
      name: "Réservations",
      email: "reservation@seahotelnck.com",
      phone: "+222 XX XX XX XX",
      description: "Pour toutes vos réservations de chambres et suites"
    },
    {
      name: "Événements",
      email: "events@seahotelnck.com",
      phone: "+222 XX XX XX XX",
      description: "Organisation de mariages, séminaires et réceptions"
    },
    {
      name: "Restaurant",
      email: "restaurant@seahotelnck.com",
      phone: "+222 XX XX XX XX",
      description: "Réservations de table et événements culinaires"
    },
    {
      name: "Concierge",
      email: "concierge@seahotelnck.com",
      phone: "+222 XX XX XX XX",
      description: "Services personnalisés et excursions"
    }
  ];

  const directions = [
    {
      icon: <Plane className="w-8 h-8 text-blue-600" />,
      title: "Depuis l'aéroport",
      description: "15 minutes en voiture",
      details: [
        "Taxi officiel disponible",
        "Service navette hôtel sur demande",
        "Location de voiture à l'aéroport"
      ]
    },
    {
      icon: <Car className="w-8 h-8 text-blue-600" />,
      title: "En voiture",
      description: "Parking gratuit disponible",
      details: [
        "200 places de parking",
        "Voiturier disponible",
        "Borne de recharge électrique"
      ]
    },
    {
      icon: <Navigation className="w-8 h-8 text-blue-600" />,
      title: "Transports locaux",
      description: "Facilement accessible",
      details: [
        "Station de taxi à proximité",
        "Arrêt de bus public",
        "Location de vélos"
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Contactez-nous
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Notre équipe est à votre disposition 24h/24 pour répondre à toutes vos questions
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nos Coordonnées
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Plusieurs moyens de nous joindre pour votre confort et votre satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-4 flex justify-center">
                  <div className="p-3 bg-white rounded-full shadow-lg">
                    {info.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{info.title}</h3>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-600">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Departments */}
          <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Contacts par Département
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {departments.map((dept, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{dept.name}</h4>
                  <p className="text-gray-600 text-sm mb-4">{dept.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center text-blue-600">
                      <Mail className="w-4 h-4 mr-2" />
                      <span className="text-sm">{dept.email}</span>
                    </div>
                    <div className="flex items-center text-blue-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <span className="text-sm">{dept.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Envoyez-nous un Message
            </h2>
            <p className="text-xl text-gray-600">
              Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    placeholder="+222 XX XX XX XX"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sujet *
                  </label>
                  <select 
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="">Choisissez un sujet</option>
                    <option value="reservation">Réservation</option>
                    <option value="information">Demande d'information</option>
                    <option value="event">Organisation d'événement</option>
                    <option value="complaint">Réclamation</option>
                    <option value="compliment">Compliment</option>
                    <option value="other">Autre</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                  placeholder="Décrivez votre demande en détail..."
                />
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="consent"
                  required
                  className="mt-1 mr-3"
                />
                <label htmlFor="consent" className="text-sm text-gray-600">
                  J'accepte que mes données personnelles soient utilisées pour traiter ma demande conformément à notre politique de confidentialité. *
                </label>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Envoyer le message
                </button>
              </div>

              <div className="text-center text-sm text-gray-500">
                Nous nous engageons à vous répondre dans les 24 heures
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Comment nous rejoindre
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Sea Hotel NCK est facilement accessible depuis tous les points de Nouakchott
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {directions.map((direction, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-white rounded-full shadow-lg">
                    {direction.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{direction.title}</h3>
                <p className="text-gray-600 mb-4">{direction.description}</p>
                <div className="space-y-2">
                  {direction.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 flex-shrink-0"></div>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="bg-gradient-to-br from-gray-200 to-blue-100 rounded-2xl h-96 flex items-center justify-center shadow-lg">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Carte Interactive</h3>
              <p className="text-gray-600 max-w-md">
                Carte Google Maps intégrée montrant l'emplacement exact de Sea Hotel NCK
                avec itinéraires et points d'intérêt à proximité
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-center">
              <MessageSquare className="w-6 h-6 mr-3" />
              Besoin d'une assistance immédiate ?
            </h3>
            <p className="text-blue-100 mb-6">
              Notre service client est disponible 24h/24, 7j/7 pour toute urgence ou demande prioritaire
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+222XXXXXXXX"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center justify-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Appeler maintenant
              </a>
              <a
                href="https://wa.me/222XXXXXXXX"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-300 inline-flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
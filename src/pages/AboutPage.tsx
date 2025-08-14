import React from 'react';
import { Award, Users, MapPin, Clock, Star, Heart } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: <Award className="w-8 h-8" />, value: '2015', label: 'Année d\'ouverture' },
    { icon: <Users className="w-8 h-8" />, value: '150+', label: 'Chambres & Suites' },
    { icon: <Star className="w-8 h-8" />, value: '5★', label: 'Classification' },
    { icon: <Heart className="w-8 h-8" />, value: '10K+', label: 'Clients satisfaits' }
  ];

  const team = [
    {
      name: "Ahmed Mohamed",
      position: "Directeur Général",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "20 ans d'expérience dans l'hôtellerie de luxe"
    },
    {
      name: "Fatima Ould",
      position: "Chef de Réception",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "Experte en service client et hospitalité"
    },
    {
      name: "Omar Hassan",
      position: "Chef Exécutif",
      image: "https://images.pexels.com/photos/2696064/pexels-photo-2696064.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
      description: "Maître de la cuisine mauritanienne et internationale"
    }
  ];

  const values = [
    {
      title: "Excellence",
      description: "Nous nous engageons à fournir un service d'exception dans chaque aspect de votre séjour.",
      icon: <Award className="w-12 h-12 text-blue-600" />
    },
    {
      title: "Hospitalité",
      description: "L'art de l'accueil mauritanien au cœur de notre philosophie de service.",
      icon: <Heart className="w-12 h-12 text-blue-600" />
    },
    {
      title: "Innovation",
      description: "Nous combinons traditions locales et technologies modernes pour votre confort.",
      icon: <Star className="w-12 h-12 text-blue-600" />
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            À propos de Sea Hotel NCK
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Découvrez notre histoire, nos valeurs et notre engagement envers l'excellence dans l'hospitalité mauritanienne
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-lg transition-all duration-300">
                <div className="text-blue-600 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Notre Histoire
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Inauguré en 2015, Sea Hotel NCK est né de la vision de créer un havre de luxe et de confort au cœur de Nouakchott. Notre hôtel s'inspire de la richesse culturelle mauritanienne tout en offrant les standards internationaux de l'hôtellerie moderne.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Situé stratégiquement dans la capitale, nous sommes devenus la référence pour les voyageurs d'affaires et les touristes en quête d'authenticité et de raffinement. Nos 150 chambres et suites offrent une vue imprenable sur l'océan Atlantique.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Au fil des années, nous avons accueilli des personnalités internationales, organisé des événements mémorables et créé des souvenirs inoubliables pour des milliers de clients venus du monde entier.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Hotel history"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="w-8 h-8 text-blue-600" />
                  <div>
                    <div className="font-bold text-gray-800">9 ans</div>
                    <div className="text-sm text-gray-600">d'excellence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre engagement envers l'excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="mb-6 flex justify-center">
                  <div className="p-4 bg-white rounded-full shadow-lg">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des professionnels passionnés dédiés à votre satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Notre Emplacement
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Idéalement situé au cœur de Nouakchott, Sea Hotel NCK offre un accès privilégié aux principales attractions de la capitale mauritanienne. À proximité du centre d'affaires, des centres commerciaux et des sites culturels.
              </p>
              <div className="space-y-4">
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  <span>5 min de l'aéroport international</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  <span>10 min du centre-ville</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                  <span>Vue directe sur l'océan Atlantique</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gray-200 h-96 rounded-2xl flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-16 h-16 mx-auto mb-4" />
                  <p>Carte Google Maps intégrée</p>
                  <p className="text-sm">Nouakchott, Mauritanie</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
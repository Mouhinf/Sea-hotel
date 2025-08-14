import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Calendar, Wifi, Car, Utensils } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  setCurrentPage: (page: any) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hotel Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold">Sea Hotel NCK</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Votre oasis de luxe et de confort au cœur de Nouakchott. Découvrez l'hospitalité mauritanienne dans un cadre moderne et raffiné.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>{t('footer.address')}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>{t('footer.phone')}</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>{t('footer.email')}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <div className="space-y-2">
              {[
                { key: 'rooms', label: 'Chambres & Suites' },
                { key: 'restaurant', label: 'Restaurant' },
                { key: 'services', label: 'Services' },
                { key: 'events', label: 'Événements' },
                { key: 'gallery', label: 'Galerie' },
                { key: 'contact', label: 'Contact' },
              ].map((link) => (
                <button
                  key={link.key}
                  onClick={() => setCurrentPage(link.key)}
                  className="block text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Nos Services</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Wifi className="w-5 h-5 text-blue-400" />
                <span>WiFi Gratuit</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Car className="w-5 h-5 text-blue-400" />
                <span>Navette Aéroport</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Utensils className="w-5 h-5 text-blue-400" />
                <span>Restaurant</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Calendar className="w-5 h-5 text-blue-400" />
                <span>Service 24/7</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Sea Hotel NCK. Tous droits réservés. | 
            <span className="mx-2">•</span>
            Développé avec ❤️ pour l'hospitalité mauritanienne
          </p>
        </div>
      </div>
    </footer>
  );
}
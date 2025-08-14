import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera, Play, Image } from 'lucide-react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'Tout voir' },
    { id: 'exterior', label: 'Extérieur' },
    { id: 'rooms', label: 'Chambres' },
    { id: 'restaurant', label: 'Restaurant' },
    { id: 'facilities', label: 'Installations' },
    { id: 'events', label: 'Événements' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'exterior',
      type: 'image',
      src: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Façade principale de l\'hôtel',
      description: 'Vue d\'ensemble de Sea Hotel NCK au coucher du soleil'
    },
    {
      id: 2,
      category: 'exterior',
      type: 'image',
      src: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Entrée principale',
      description: 'Hall d\'accueil moderne et élégant'
    },
    {
      id: 3,
      category: 'rooms',
      type: 'image',
      src: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Chambre Standard',
      description: 'Confort moderne avec vue sur le jardin'
    },
    {
      id: 4,
      category: 'rooms',
      type: 'image',
      src: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Suite Océan',
      description: 'Suite luxueuse avec balcon et vue mer'
    },
    {
      id: 5,
      category: 'rooms',
      type: 'image',
      src: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Suite Présidentielle',
      description: 'Le summum du luxe avec terrasse privée'
    },
    {
      id: 6,
      category: 'restaurant',
      type: 'image',
      src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Restaurant Sea Lounge',
      description: 'Salle principale avec vue panoramique'
    },
    {
      id: 7,
      category: 'restaurant',
      type: 'image',
      src: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Terrasse restaurant',
      description: 'Dîner face à l\'océan Atlantique'
    },
    {
      id: 8,
      category: 'facilities',
      type: 'image',
      src: 'https://images.pexels.com/photos/1006965/pexels-photo-1006965.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Piscine infinity',
      description: 'Piscine à débordement avec vue océan'
    },
    {
      id: 9,
      category: 'facilities',
      type: 'image',
      src: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Spa & Bien-être',
      description: 'Espace détente avec soins de luxe'
    },
    {
      id: 10,
      category: 'facilities',
      type: 'image',
      src: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Salle de fitness',
      description: 'Équipements modernes avec vue mer'
    },
    {
      id: 11,
      category: 'events',
      type: 'image',
      src: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Grande salle de conférence',
      description: 'Espace événementiel pour 300 personnes'
    },
    {
      id: 12,
      category: 'events',
      type: 'image',
      src: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Mariage sur la terrasse',
      description: 'Célébration magique face à l\'océan'
    },
    {
      id: 13,
      category: 'exterior',
      type: 'video',
      src: 'https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Visite virtuelle de l\'hôtel',
      description: 'Découvrez nos espaces en vidéo',
      isVideo: true
    },
    {
      id: 14,
      category: 'restaurant',
      type: 'image',
      src: 'https://images.pexels.com/photos/1833586/pexels-photo-1833586.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Bar Lounge',
      description: 'Ambiance cosy pour l\'apéritif'
    },
    {
      id: 15,
      category: 'facilities',
      type: 'image',
      src: 'https://images.pexels.com/photos/1127422/pexels-photo-1127422.jpeg?auto=compress&cs=tinysrgb&w=1200&h=800&fit=crop',
      title: 'Jardins paysagers',
      description: 'Espaces verts aménagés avec soin'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (item: any, index: number) => {
    setSelectedImage(item);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredItems.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(filteredItems[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(filteredItems[prevIndex]);
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-800/60"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Galerie Photos & Vidéos
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Découvrez la beauté de Sea Hotel NCK à travers notre collection d'images et vidéos
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50">
              <Camera className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{galleryItems.filter(item => !item.isVideo).length}+</div>
              <div className="text-gray-600">Photos</div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50">
              <Play className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">{galleryItems.filter(item => item.isVideo).length}</div>
              <div className="text-gray-600">Vidéos</div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50">
              <Image className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">5</div>
              <div className="text-gray-600">Catégories</div>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-gray-50">
              <Camera className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">HD</div>
              <div className="text-gray-600">Qualité</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gradient-to-br from-gray-50 to-blue-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="text-center mt-4 text-gray-600">
            {filteredItems.length} élément{filteredItems.length > 1 ? 's' : ''} trouvé{filteredItems.length > 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
                onClick={() => openLightbox(item, index)}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                  </div>
                </div>

                {item.isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-8 h-8 text-blue-600 ml-1" />
                    </div>
                  </div>
                )}

                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Camera className="w-4 h-4 text-gray-700" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="text-gray-400 mb-4">
                <Image className="w-16 h-16 mx-auto" />
              </div>
              <p className="text-gray-600 text-lg">Aucun élément trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="relative max-w-7xl mx-auto">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image */}
            <div className="relative">
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="max-w-full max-h-[80vh] object-contain mx-auto rounded-lg"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-sm p-6 text-white rounded-b-lg">
                <h3 className="text-xl font-bold mb-2">{selectedImage.title}</h3>
                <p className="text-gray-300">{selectedImage.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-400">
                    {currentIndex + 1} sur {filteredItems.length}
                  </span>
                  <span className="text-sm text-gray-400 capitalize">
                    {categories.find(cat => cat.id === selectedImage.category)?.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Vivez l'expérience Sea Hotel NCK
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Ces images ne sont qu'un aperçu de ce qui vous attend. Venez découvrir par vous-même notre hospitalité exceptionnelle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Réserver maintenant
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Planifier une visite
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
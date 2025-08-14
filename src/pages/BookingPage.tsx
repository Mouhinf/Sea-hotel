import React, { useState } from 'react';
import { Calendar, Users, CreditCard, Check, MapPin, Clock, Phone } from 'lucide-react';

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0,
    roomType: '',
    roomPrice: 0,
    guestInfo: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      country: 'Mauritanie'
    },
    specialRequests: ''
  });

  const rooms = [
    { id: 'standard', name: 'Chambre Standard', price: 120, image: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
    { id: 'standard-plus', name: 'Chambre Standard Plus', price: 160, image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
    { id: 'suite-ocean', name: 'Suite Océan', price: 250, image: 'https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
    { id: 'suite-family', name: 'Suite Familiale', price: 320, image: 'https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  ];

  const calculateNights = () => {
    if (bookingData.checkIn && bookingData.checkOut) {
      const checkIn = new Date(bookingData.checkIn);
      const checkOut = new Date(bookingData.checkOut);
      const timeDiff = checkOut.getTime() - checkIn.getTime();
      const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
      return nights > 0 ? nights : 0;
    }
    return 0;
  };

  const calculateTotal = () => {
    const nights = calculateNights();
    return nights * bookingData.roomPrice;
  };

  const handleRoomSelect = (room: any) => {
    setBookingData({
      ...bookingData,
      roomType: room.name,
      roomPrice: room.price
    });
    setStep(2);
  };

  const handleGuestInfoChange = (field: string, value: string) => {
    setBookingData({
      ...bookingData,
      guestInfo: {
        ...bookingData.guestInfo,
        [field]: value
      }
    });
  };

  const renderStep1 = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Calendar className="w-6 h-6 text-blue-600 mr-3" />
          Sélectionnez vos dates
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date d'arrivée</label>
            <input
              type="date"
              value={bookingData.checkIn}
              onChange={(e) => setBookingData({...bookingData, checkIn: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date de départ</label>
            <input
              type="date"
              value={bookingData.checkOut}
              onChange={(e) => setBookingData({...bookingData, checkOut: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Adultes</label>
            <select
              value={bookingData.adults}
              onChange={(e) => setBookingData({...bookingData, adults: parseInt(e.target.value)})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {[1,2,3,4,5,6].map(n => (
                <option key={n} value={n}>{n} adulte{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Enfants</label>
            <select
              value={bookingData.children}
              onChange={(e) => setBookingData({...bookingData, children: parseInt(e.target.value)})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {[0,1,2,3,4].map(n => (
                <option key={n} value={n}>{n} enfant{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {bookingData.checkIn && bookingData.checkOut && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Choisissez votre chambre</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room) => (
              <div 
                key={room.id}
                className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => handleRoomSelect(room)}
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-800">{room.name}</h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{room.price}€</div>
                      <div className="text-sm text-gray-600">par nuit</div>
                    </div>
                  </div>
                  <div className="flex items-center text-gray-600 mb-4">
                    <Users className="w-4 h-4 mr-2" />
                    <span>Jusqu'à {room.id === 'suite-family' ? '6' : '4'} personnes</span>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    Sélectionner - {calculateNights()} nuit{calculateNights() > 1 ? 's' : ''} = {room.price * calculateNights()}€
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Informations personnelles</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
            <input
              type="text"
              value={bookingData.guestInfo.firstName}
              onChange={(e) => handleGuestInfoChange('firstName', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Votre prénom"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nom de famille *</label>
            <input
              type="text"
              value={bookingData.guestInfo.lastName}
              onChange={(e) => handleGuestInfoChange('lastName', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Votre nom"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
            <input
              type="email"
              value={bookingData.guestInfo.email}
              onChange={(e) => handleGuestInfoChange('email', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="votre@email.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone *</label>
            <input
              type="tel"
              value={bookingData.guestInfo.phone}
              onChange={(e) => handleGuestInfoChange('phone', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+222 XX XX XX XX"
              required
            />
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pays/Région</label>
            <select
              value={bookingData.guestInfo.country}
              onChange={(e) => handleGuestInfoChange('country', e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="Mauritanie">Mauritanie</option>
              <option value="France">France</option>
              <option value="Maroc">Maroc</option>
              <option value="Sénégal">Sénégal</option>
              <option value="Autre">Autre</option>
            </select>
          </div>
          
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Demandes spéciales</label>
            <textarea
              value={bookingData.specialRequests}
              onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              placeholder="Lit supplémentaire, étage élevé, vue océan..."
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => setStep(1)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
          >
            Retour
          </button>
          <button
            onClick={() => setStep(3)}
            disabled={!bookingData.guestInfo.firstName || !bookingData.guestInfo.lastName || !bookingData.guestInfo.email || !bookingData.guestInfo.phone}
            className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continuer vers le paiement
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
          Paiement sécurisé
        </h2>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">Information importante</h3>
          <p className="text-blue-700">
            Le paiement peut être effectué directement à l'hôtel lors de votre arrivée. 
            Cette réservation vous garantit votre chambre sans frais d'annulation jusqu'à 24h avant votre arrivée.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <input type="radio" name="payment" id="hotel" className="mr-3" defaultChecked />
              <label htmlFor="hotel" className="font-medium">Paiement à l'hôtel</label>
            </div>
            <div className="text-green-600 font-semibold">Gratuit</div>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors opacity-50">
            <div className="flex items-center">
              <input type="radio" name="payment" id="card" className="mr-3" disabled />
              <label htmlFor="card" className="font-medium">Carte bancaire (bientôt disponible)</label>
            </div>
            <div className="text-gray-500">Visa, Mastercard</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mt-8">
          <h3 className="font-semibold text-gray-800 mb-4">Conditions de réservation</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Annulation gratuite jusqu'à 24h avant l'arrivée</li>
            <li>• Check-in : 14h00 / Check-out : 12h00</li>
            <li>• Pièce d'identité requise à l'arrivée</li>
            <li>• WiFi gratuit inclus</li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button
            onClick={() => setStep(2)}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-300"
          >
            Retour
          </button>
          <button
            onClick={() => setStep(4)}
            className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center justify-center"
          >
            <Check className="w-5 h-5 mr-2" />
            Confirmer la réservation
          </button>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-green-600" />
        </div>
        
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Réservation confirmée !</h2>
        <p className="text-lg text-gray-600 mb-8">
          Merci {bookingData.guestInfo.firstName}! Votre réservation a été confirmée avec succès.
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h3 className="font-semibold text-blue-800 mb-4">Détails de votre réservation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="flex items-center text-blue-700">
              <Calendar className="w-5 h-5 mr-3" />
              <div>
                <div className="font-medium">Dates de séjour</div>
                <div>Du {bookingData.checkIn} au {bookingData.checkOut}</div>
              </div>
            </div>
            <div className="flex items-center text-blue-700">
              <Users className="w-5 h-5 mr-3" />
              <div>
                <div className="font-medium">Nombre de personnes</div>
                <div>{bookingData.adults} adulte{bookingData.adults > 1 ? 's' : ''} {bookingData.children > 0 && `, ${bookingData.children} enfant${bookingData.children > 1 ? 's' : ''}`}</div>
              </div>
            </div>
            <div className="flex items-center text-blue-700">
              <MapPin className="w-5 h-5 mr-3" />
              <div>
                <div className="font-medium">Type de chambre</div>
                <div>{bookingData.roomType}</div>
              </div>
            </div>
            <div className="flex items-center text-blue-700">
              <Clock className="w-5 h-5 mr-3" />
              <div>
                <div className="font-medium">Durée du séjour</div>
                <div>{calculateNights()} nuit{calculateNights() > 1 ? 's' : ''}</div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-200 pt-4 mt-4">
            <div className="flex justify-between items-center text-blue-800 font-bold text-lg">
              <span>Total à régler à l'hôtel:</span>
              <span>{calculateTotal()}€</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center justify-center">
            <Phone className="w-5 h-5 mr-2" />
            Informations importantes
          </h3>
          <div className="text-left space-y-2 text-sm text-gray-600">
            <p>• Un email de confirmation a été envoyé à {bookingData.guestInfo.email}</p>
            <p>• Présentez-vous à la réception avec une pièce d'identité</p>
            <p>• Check-in : 14h00 / Check-out : 12h00</p>
            <p>• Pour toute question : +222 XX XX XX XX</p>
            <p>• Adresse : Sea Hotel NCK, Nouakchott, Mauritanie</p>
          </div>
        </div>

        <button
          onClick={() => {
            setStep(1);
            setBookingData({
              checkIn: '',
              checkOut: '',
              adults: 2,
              children: 0,
              roomType: '',
              roomPrice: 0,
              guestInfo: {
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                country: 'Mauritanie'
              },
              specialRequests: ''
            });
          }}
          className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
        >
          Nouvelle réservation
        </button>
      </div>
    </div>
  );

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Réservation</h1>
          <p className="text-xl opacity-90">Réservez votre séjour en quelques étapes simples</p>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                  step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {step > stepNumber ? <Check className="w-5 h-5" /> : stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-12 h-1 ${
                    step > stepNumber ? 'bg-blue-600' : 'bg-gray-300'
                  }`}></div>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="flex justify-center mt-4 space-x-8 text-sm text-gray-600">
            <span className={step >= 1 ? 'text-blue-600 font-medium' : ''}>Dates & Chambre</span>
            <span className={step >= 2 ? 'text-blue-600 font-medium' : ''}>Informations</span>
            <span className={step >= 3 ? 'text-blue-600 font-medium' : ''}>Paiement</span>
            <span className={step >= 4 ? 'text-blue-600 font-medium' : ''}>Confirmation</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
        </div>
      </section>

      {/* Booking Summary Sidebar */}
      {step > 1 && step < 4 && bookingData.roomType && (
        <div className="fixed bottom-6 right-6 bg-white rounded-xl shadow-2xl p-6 max-w-sm border border-gray-200">
          <h3 className="font-bold text-gray-800 mb-4">Résumé de votre réservation</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Du:</span>
              <span>{bookingData.checkIn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Au:</span>
              <span>{bookingData.checkOut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Chambre:</span>
              <span>{bookingData.roomType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Personnes:</span>
              <span>{bookingData.adults + bookingData.children}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-bold text-blue-600">
                <span>Total ({calculateNights()} nuits):</span>
                <span>{calculateTotal()}€</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
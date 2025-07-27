import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle, 
  XCircle,
  Star,
  Heart,
  Share2,
  Navigation,
  Calendar,
  Users,
  Award,
  Zap,
  Info,
  ChevronDown,
  ChevronUp,
  X,
  User,
  Mail,
  MessageSquare,
  CalendarDays,
  Timer
} from 'lucide-react';
import { facilities } from '../data/facilities';
import InteractiveMap from '../components/InteractiveMap';

const FacilityDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const facility = facilities.find(f => f.id === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'medicines' | 'services'>('overview');
  const [showAllMedicines, setShowAllMedicines] = useState(false);
  const [showAllServices, setShowAllServices] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showQueueModal, setShowQueueModal] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [queueSuccess, setQueueSuccess] = useState(false);
  const [queuePosition, setQueuePosition] = useState<number | null>(null);

  // Booking form state
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    notes: ''
  });

  // Queue form state
  const [queueForm, setQueueForm] = useState({
    name: '',
    phone: '',
    service: '',
    priority: 'normal' as 'normal' | 'urgent'
  });

  // Mock data for enhanced details - memoized to prevent re-rendering issues
  const mockData = useMemo(() => {
    if (!facility) return null;
    return {
      rating: 4.2 + Math.random() * 0.8,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      waitTime: Math.floor(Math.random() * 30) + 5,
      busyLevel: Math.random() > 0.5 ? 'Moderate' : 'Low',
      mapMarkers: [{
        id: facility.id,
        position: [5.6037 + (Math.random() - 0.5) * 0.02, -0.1870 + (Math.random() - 0.5) * 0.02] as [number, number],
        title: facility.name,
        description: facility.location,
        type: facility.type.toLowerCase() as 'clinic' | 'pharmacy'
      }]
    };
  }, [facility]);

  // Generate available time slots - memoized to prevent recalculation
  const timeSlots = useMemo(() => {
    const slots = [];
    for (let hour = 9; hour <= 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push(time);
      }
    }
    return slots;
  }, []);

  const availableServices = useMemo(() =>
    facility ? facility.services.filter(s => s.available) : [],
    [facility]
  );

  if (!facility || !mockData) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center card p-12 max-w-md mx-4"
        >
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
            Facility not found
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            The facility you're looking for doesn't exist or has been removed.
          </p>
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="btn-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Back to Dashboard
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const { rating, reviewCount, waitTime, busyLevel, mapMarkers } = mockData;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'medicines', label: 'Medicines', icon: Zap },
    { id: 'services', label: 'Services', icon: Award },
  ];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: facility.name,
          text: `Check out ${facility.name} on MediFinder Ghana`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setBookingSuccess(true);
    setTimeout(() => {
      setShowBookingModal(false);
      setBookingSuccess(false);
      setBookingForm({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: '',
        notes: ''
      });
    }, 2000);
  };

  const handleQueueJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const position = Math.floor(Math.random() * 15) + 1;
    setQueuePosition(position);
    setQueueSuccess(true);
    
    setTimeout(() => {
      setShowQueueModal(false);
      setQueueSuccess(false);
      setQueuePosition(null);
      setQueueForm({
        name: '',
        phone: '',
        service: '',
        priority: 'normal'
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      <div className="container-custom py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-8 font-medium group"
          whileHover={{ x: -5 }}
        >
          <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Results
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Facility Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-8"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                      {facility.name}
                    </h1>
                    <div className="flex items-center space-x-2">
                      <motion.button
                        onClick={() => setIsFavorite(!isFavorite)}
                        className={`p-2 rounded-xl transition-all duration-200 ${
                          isFavorite 
                            ? 'bg-error-100 dark:bg-error-900/30 text-error-600 dark:text-error-400' 
                            : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400 hover:text-error-500'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                      </motion.button>
                      
                      <motion.button
                        onClick={handleShare}
                        className="p-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-400 hover:text-primary-500 rounded-xl transition-all duration-200"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Share2 className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                      facility.type === 'Clinic' 
                        ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300' 
                        : 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
                    }`}>
                      {facility.type === 'Clinic' ? '🏥 Medical Clinic' : '💊 Pharmacy'}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-warning-400 fill-current" />
                      <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                        {rating.toFixed(1)}
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400">
                        ({reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center text-neutral-600 dark:text-neutral-400 mb-6">
                    <MapPin className="h-5 w-5 mr-3 text-primary-500" />
                    <span className="text-lg">{facility.location}</span>
                  </div>

                  <div className={`inline-flex items-center px-6 py-3 rounded-xl text-lg font-semibold ${
                    facility.availability === 'Available' 
                      ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300' 
                      : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300'
                  }`}>
                    {facility.availability === 'Available' ? (
                      <CheckCircle className="h-5 w-5 mr-3" />
                    ) : (
                      <XCircle className="h-5 w-5 mr-3" />
                    )}
                    {facility.availability}
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-neutral-50 dark:bg-neutral-800/50 rounded-2xl">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    {waitTime}min
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Avg. Wait Time
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
                    {busyLevel}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Busy Level
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success-600 dark:text-success-400">
                    {facility.medicines.filter(m => m.available).length}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Medicines
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
                    {facility.services.filter(s => s.available).length}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400">
                    Services
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Interactive Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card p-6"
            >
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4 flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-primary-500" />
                Location & Directions
              </h2>
              <InteractiveMap
                markers={mapMarkers}
                center={mapMarkers[0].position}
                zoom={15}
                height="400px"
                className="rounded-xl overflow-hidden"
              />
              <div className="mt-4 flex space-x-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary flex items-center space-x-2"
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(facility.location)}`, '_blank')}
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary flex items-center space-x-2"
                  onClick={() => setShowBookingModal(true)}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card"
            >
              <div className="border-b border-neutral-200 dark:border-neutral-700">
                <div className="flex space-x-8 px-6">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <motion.button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as 'overview' | 'medicines' | 'services')}
                        className={`flex items-center space-x-2 py-4 border-b-2 font-medium transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                            : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200'
                        }`}
                        whileHover={{ y: -2 }}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{tab.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                          Contact Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                            <Phone className="h-5 w-5 mr-3 text-accent-500" />
                            <div>
                              <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                {facility.phone}
                              </div>
                              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                                Primary Contact
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
                            <Clock className="h-5 w-5 mr-3 text-secondary-500" />
                            <div>
                              <div className="font-medium text-neutral-900 dark:text-neutral-100">
                                {facility.operatingHours}
                              </div>
                              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                                Operating Hours
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'medicines' && (
                    <motion.div
                      key="medicines"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                        💊 Available Medicines
                      </h3>
                      
                      {facility.medicines.length > 0 ? (
                        <div className="space-y-3">
                          {facility.medicines
                            .slice(0, showAllMedicines ? facility.medicines.length : 6)
                            .map((medicine) => (
                              <motion.div
                                key={medicine.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                                  medicine.available 
                                    ? 'bg-success-50 border-success-200 dark:bg-success-900/20 dark:border-success-800' 
                                    : 'bg-error-50 border-error-200 dark:bg-error-900/20 dark:border-error-800'
                                }`}
                              >
                                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                                  {medicine.name}
                                </span>
                                <div className={`flex items-center text-sm font-semibold ${
                                  medicine.available 
                                    ? 'text-success-700 dark:text-success-300' 
                                    : 'text-error-700 dark:text-error-300'
                                }`}>
                                  {medicine.available ? (
                                    <>
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      In Stock
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Out of Stock
                                    </>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                          
                          {facility.medicines.length > 6 && (
                            <motion.button
                              onClick={() => setShowAllMedicines(!showAllMedicines)}
                              className="w-full btn-ghost flex items-center justify-center space-x-2"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <span>
                                {showAllMedicines ? 'Show Less' : `Show ${facility.medicines.length - 6} More`}
                              </span>
                              {showAllMedicines ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </motion.button>
                          )}
                        </div>
                      ) : (
                        <p className="text-neutral-600 dark:text-neutral-400 text-center py-8">
                          No medicines listed for this facility.
                        </p>
                      )}
                    </motion.div>
                  )}

                  {activeTab === 'services' && (
                    <motion.div
                      key="services"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                        🩺 Available Services
                      </h3>
                      
                      {facility.services.length > 0 ? (
                        <div className="space-y-3">
                          {facility.services
                            .slice(0, showAllServices ? facility.services.length : 6)
                            .map((service) => (
                              <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${
                                  service.available 
                                    ? 'bg-success-50 border-success-200 dark:bg-success-900/20 dark:border-success-800' 
                                    : 'bg-error-50 border-error-200 dark:bg-error-900/20 dark:border-error-800'
                                }`}
                              >
                                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                                  {service.name}
                                </span>
                                <div className={`flex items-center text-sm font-semibold ${
                                  service.available 
                                    ? 'text-success-700 dark:text-success-300' 
                                    : 'text-error-700 dark:text-error-300'
                                }`}>
                                  {service.available ? (
                                    <>
                                      <CheckCircle className="h-4 w-4 mr-2" />
                                      Available
                                    </>
                                  ) : (
                                    <>
                                      <XCircle className="h-4 w-4 mr-2" />
                                      Unavailable
                                    </>
                                  )}
                                </div>
                              </motion.div>
                            ))}
                          
                          {facility.services.length > 6 && (
                            <motion.button
                              onClick={() => setShowAllServices(!showAllServices)}
                              className="w-full btn-ghost flex items-center justify-center space-x-2"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              <span>
                                {showAllServices ? 'Show Less' : `Show ${facility.services.length - 6} More`}
                              </span>
                              {showAllServices ? (
                                <ChevronUp className="w-4 h-4" />
                              ) : (
                                <ChevronDown className="w-4 h-4" />
                              )}
                            </motion.button>
                          )}
                        </div>
                      ) : (
                        <p className="text-neutral-600 dark:text-neutral-400 text-center py-8">
                          No services listed for this facility.
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card p-6 sticky top-24"
            >
              <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                <motion.a
                  href={`tel:${facility.phone}`}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Phone className="h-5 w-5" />
                  <span>Call Now</span>
                </motion.a>
                
                <motion.button
                  onClick={() => setShowQueueModal(true)}
                  className="w-full btn-secondary flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Users className="h-5 w-5" />
                  <span>Join Queue</span>
                </motion.button>
                
                <motion.button
                  onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(facility.location)}`, '_blank')}
                  className="w-full btn-ghost flex items-center justify-center space-x-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Navigation className="h-5 w-5" />
                  <span>Get Directions</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Booking Modal */}
        <AnimatePresence>
          {showBookingModal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]"
              onClick={() => setShowBookingModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    Book Appointment
                  </h2>
                  <motion.button
                    onClick={() => setShowBookingModal(false)}
                    className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-6 w-6 text-neutral-500" />
                  </motion.button>
                </div>

                {bookingSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-success-100 dark:bg-success-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-success-600 dark:text-success-400" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                      Appointment Booked!
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400">
                      Your appointment has been successfully scheduled. You'll receive a confirmation email shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="text"
                            required
                            value={bookingForm.name}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                            className="input pl-10"
                            placeholder="Enter your full name"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="email"
                            required
                            value={bookingForm.email}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                            className="input pl-10"
                            placeholder="Enter your email"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="tel"
                            required
                            value={bookingForm.phone}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, phone: e.target.value }))}
                            className="input pl-10"
                            placeholder="Enter your phone number"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Preferred Date *
                        </label>
                        <div className="relative">
                          <CalendarDays className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <input
                            type="date"
                            required
                            value={bookingForm.date}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, date: e.target.value }))}
                            className="input pl-10"
                            min={new Date().toISOString().split('T')[0]}
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Preferred Time *
                        </label>
                        <div className="relative">
                          <Timer className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                          <select
                            required
                            value={bookingForm.time}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, time: e.target.value }))}
                            className="input pl-10"
                          >
                            <option value="">Select time</option>
                            {timeSlots.map(time => (
                              <option key={time} value={time}>{time}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                          Service Required
                        </label>
                        <select
                          value={bookingForm.service}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, service: e.target.value }))}
                          className="input"
                        >
                          <option value="">Select a service</option>
                          {availableServices.map(service => (
                            <option key={service.id} value={service.name}>{service.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Additional Notes
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-neutral-400" />
                        <textarea
                          value={bookingForm.notes}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, notes: e.target.value }))}
                          className="input pl-10 min-h-[100px] resize-none"
                          placeholder="Any specific requirements or notes..."
                        />
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <motion.button
                        type="button"
                        onClick={() => setShowBookingModal(false)}
                        className="btn-ghost"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        type="submit"
                        className="btn-primary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Book Appointment
                      </motion.button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Queue Modal */}
        <AnimatePresence>
          {showQueueModal && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]"
              onClick={() => setShowQueueModal(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="card p-8 max-w-lg w-full"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    Join Queue
                  </h2>
                  <motion.button
                    onClick={() => setShowQueueModal(false)}
                    className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-6 w-6 text-neutral-500" />
                  </motion.button>
                </div>

                {queueSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-success-100 dark:bg-success-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-success-600 dark:text-success-400" />
                    </div>
                    <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                      Added to Queue!
                    </h3>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                      You are now #{queuePosition} in the queue. Estimated wait time: {queuePosition! * 5} minutes.
                    </p>
                    <div className="bg-accent-50 dark:bg-accent-900/20 border border-accent-200 dark:border-accent-800 rounded-lg p-4">
                      <p className="text-accent-600 dark:text-accent-400 text-sm">
                        You'll receive an SMS notification when it's almost your turn.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleQueueJoin} className="space-y-6">
                    <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-4 mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                          <Timer className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-primary-900 dark:text-primary-100">
                            Current Wait Time: {waitTime} minutes
                          </h4>
                          <p className="text-sm text-primary-600 dark:text-primary-400">
                            Queue status: {busyLevel} traffic
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        <input
                          type="text"
                          required
                          value={queueForm.name}
                          onChange={(e) => setQueueForm(prev => ({ ...prev, name: e.target.value }))}
                          className="input pl-10"
                          placeholder="Enter your full name"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        <input
                          type="tel"
                          required
                          value={queueForm.phone}
                          onChange={(e) => setQueueForm(prev => ({ ...prev, phone: e.target.value }))}
                          className="input pl-10"
                          placeholder="Enter your phone number"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Service Required
                      </label>
                      <select
                        value={queueForm.service}
                        onChange={(e) => setQueueForm(prev => ({ ...prev, service: e.target.value }))}
                        className="input"
                      >
                        <option value="">Select a service</option>
                        {availableServices.map(service => (
                          <option key={service.id} value={service.name}>{service.name}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Priority Level
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <motion.button
                          type="button"
                          onClick={() => setQueueForm(prev => ({ ...prev, priority: 'normal' }))}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                            queueForm.priority === 'normal'
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                              : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="text-center">
                            <div className="font-medium text-neutral-900 dark:text-neutral-100">Normal</div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400">Standard queue</div>
                          </div>
                        </motion.button>
                        
                        <motion.button
                          type="button"
                          onClick={() => setQueueForm(prev => ({ ...prev, priority: 'urgent' }))}
                          className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                            queueForm.priority === 'urgent'
                              ? 'border-error-500 bg-error-50 dark:bg-error-900/20 text-error-700 dark:text-error-300'
                              : 'border-neutral-200 dark:border-neutral-700 hover:border-neutral-300 dark:hover:border-neutral-600'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <div className="text-center">
                            <div className="font-medium text-neutral-900 dark:text-neutral-100">Urgent</div>
                            <div className="text-sm text-neutral-600 dark:text-neutral-400">Priority queue</div>
                          </div>
                        </motion.button>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <motion.button
                        type="button"
                        onClick={() => setShowQueueModal(false)}
                        className="btn-ghost"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        type="submit"
                        className="btn-primary"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Join Queue
                      </motion.button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FacilityDetails;
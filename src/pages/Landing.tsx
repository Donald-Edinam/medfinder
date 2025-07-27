import React, { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Clock, 
  Shield, 
  ArrowRight, 
  Star, 
  Users, 
  Activity,
  Heart,
  Zap,
  Globe,
  CheckCircle,
  Phone,
  Mail,
  MessageSquare,
  Award,
  TrendingUp,
  Sparkles,
  Bot,
  Filter,
  X,
  ChevronDown,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Send,
  MapIcon,
  Building2,
  Stethoscope,
  Pill,
  Calendar,
  CreditCard,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';

const Landing: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // State for interactive elements
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  // AI-powered suggestions
  const aiSuggestions = useMemo(() => [
    { text: 'Find pediatric clinics near me', icon: '👶', category: 'clinic' },
    { text: 'Emergency pharmacy open now', icon: '🚨', category: 'pharmacy' },
    { text: 'Cardiology specialists in Accra', icon: '❤️', category: 'specialist' },
    { text: 'COVID-19 testing centers', icon: '🧪', category: 'testing' },
    { text: 'Mental health counseling', icon: '🧠', category: 'mental-health' },
    { text: 'Dental clinics with appointments', icon: '🦷', category: 'dental' }
  ], []);

  const searchTags = [
    'Emergency', 'Pharmacy', 'Clinic', 'Hospital', 'Specialist', 
    'Pediatric', 'Dental', 'Mental Health', 'Cardiology', 'Dermatology'
  ];

  const features = [
    {
      icon: <Bot className="h-8 w-8" />,
      title: 'AI-Powered Search',
      description: 'Smart recommendations based on your location, preferences, and medical history',
      color: 'from-primary-500 to-primary-600',
      delay: 0.1
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: 'Real-Time Location',
      description: 'Precise GPS tracking with live traffic updates and optimal route planning',
      color: 'from-accent-500 to-accent-600',
      delay: 0.2
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: 'Live Queue Updates',
      description: 'Real-time waiting times, appointment slots, and facility availability',
      color: 'from-secondary-500 to-secondary-600',
      delay: 0.3
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Verified Network',
      description: 'All facilities verified, licensed, and continuously monitored for quality',
      color: 'from-success-500 to-success-600',
      delay: 0.4
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: 'Smart Booking',
      description: 'Intelligent appointment scheduling with automated reminders and confirmations',
      color: 'from-warning-500 to-warning-600',
      delay: 0.5
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Quality Ratings',
      description: 'Community-driven reviews and professional quality assessments',
      color: 'from-error-500 to-error-600',
      delay: 0.6
    }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, value: '150K+', label: 'Active Users', trend: '+23%' },
    { icon: <Heart className="h-6 w-6" />, value: '2,500+', label: 'Healthcare Facilities', trend: '+15%' },
    { icon: <Activity className="h-6 w-6" />, value: '99.9%', label: 'Uptime', trend: '0.1%' },
    { icon: <Star className="h-6 w-6" />, value: '4.9', label: 'User Rating', trend: '+0.2' },
  ];

  const testimonials = [
    {
      name: 'Akosua Mensah',
      role: 'Mother of 3, Kumasi',
      content: 'The AI suggestions are incredible! Found the perfect pediatrician for my twins in seconds. The real-time updates saved me from a wasted trip.',
      avatar: '👩🏾‍💼',
      rating: 5,
      verified: true,
      location: 'Kumasi'
    },
    {
      name: 'Dr. Kwame Asante',
      role: 'General Practitioner, Accra',
      content: 'As a healthcare provider, MediFinder has revolutionized how patients find us. The booking system is seamless and reduces no-shows significantly.',
      avatar: '👨🏾‍⚕️',
      rating: 5,
      verified: true,
      location: 'Accra'
    },
    {
      name: 'Ama Osei',
      role: 'University Student, Cape Coast',
      content: 'The glassmorphism design is beautiful, but more importantly, the functionality is flawless. Never had such a smooth healthcare experience!',
      avatar: '👩🏾‍🎓',
      rating: 5,
      verified: true,
      location: 'Cape Coast'
    },
    {
      name: 'Kofi Adjei',
      role: 'Senior Engineer, Tema',
      content: 'The dark mode is perfect for late-night searches. The AI understands context so well - it\'s like having a personal healthcare assistant.',
      avatar: '👨🏾‍💻',
      rating: 5,
      verified: true,
      location: 'Tema'
    }
  ];

  const faqs = [
    {
      question: "How does MediFinder work?",
      answer: "MediFinder uses AI-powered search to help you find healthcare facilities near you. Simply search for what you need, and our system will show you verified clinics and pharmacies with real-time availability, directions, and booking options."
    },
    {
      question: "Is MediFinder free to use?",
      answer: "Yes! MediFinder's basic features are completely free. You can search for facilities, view contact information, and get directions without any cost. We also offer premium plans with additional features like AI recommendations and priority booking."
    },
    {
      question: "How do you verify healthcare facilities?",
      answer: "All facilities on MediFinder are verified through a rigorous process. We check licenses, certifications, and conduct regular quality audits. We also monitor user reviews and work directly with healthcare providers to ensure accuracy."
    },
    {
      question: "Can I book appointments through MediFinder?",
      answer: "Yes! Many facilities on our platform offer online booking. You can schedule appointments, join virtual queues, and receive automated reminders. The booking system integrates with facility management systems for real-time availability."
    },
    {
      question: "How accurate is the real-time information?",
      answer: "Our real-time data is updated every few minutes through direct integrations with healthcare facilities. This includes operating hours, queue times, medicine availability, and appointment slots. We maintain 99.9% accuracy through automated monitoring."
    },
    {
      question: "Do you cover all regions in Ghana?",
      answer: "We're rapidly expanding across Ghana! Currently, we have comprehensive coverage in Accra, Kumasi, Tamale, Cape Coast, and Takoradi, with over 2,500 verified facilities. We're adding new regions monthly based on user demand."
    },
    {
      question: "How does the AI recommendation system work?",
      answer: "Our AI analyzes your location, search history, medical preferences, and current health trends to provide personalized recommendations. It learns from user behavior while maintaining complete privacy and data security."
    },
    {
      question: "Is my personal information secure?",
      answer: "Absolutely. We use bank-level encryption and follow international healthcare data protection standards. Your personal information is never shared with third parties without explicit consent, and you have full control over your data."
    },
    {
      question: "Can healthcare providers join MediFinder?",
      answer: "Yes! Healthcare providers can join our network through our provider portal. We offer facility management tools, patient communication features, and analytics to help improve service delivery. Contact our team for partnership opportunities."
    },
    {
      question: "What if I can't find a specific facility?",
      answer: "If you can't find a facility you're looking for, you can submit a request through our platform. We actively work to onboard new facilities and will reach out to them on your behalf. You can also contact our support team for assistance."
    }
  ];

  const pricingPlans = [
    {
      name: 'Basic',
      price: 'Free',
      description: 'Perfect for individuals',
      features: [
        'Basic facility search',
        'Location services',
        'Operating hours',
        'Contact information',
        'Community reviews'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '₵15/month',
      description: 'Enhanced features for families',
      features: [
        'Everything in Basic',
        'AI-powered recommendations',
        'Real-time queue updates',
        'Priority booking',
        'Health reminders',
        'Family profiles'
      ],
      popular: true
    },
    {
      name: 'Healthcare Provider',
      price: '₵50/month',
      description: 'Complete solution for clinics',
      features: [
        'Everything in Premium',
        'Facility management dashboard',
        'Appointment scheduling',
        'Patient communication',
        'Analytics & insights',
        'API access'
      ],
      popular: false
    }
  ];

  // Toast notification system
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setContactForm({ name: '', email: '', message: '' });
    showToastMessage('Message sent successfully! We\'ll get back to you soon.');
  };

  // Handle AI suggestion click
  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowAISuggestions(false);
    showToastMessage(`Searching for: ${suggestion}`);
  };

  // Handle tag selection
  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 dark:from-neutral-900 dark:via-neutral-900 dark:to-primary-950/30 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.9 }}
            className="fixed top-4 right-4 z-[10000] bg-white/90 dark:bg-neutral-800/90 backdrop-blur-lg border border-white/20 dark:border-neutral-700/50 rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse"></div>
              <p className="text-neutral-900 dark:text-neutral-100 font-medium">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Glassmorphism */}
      <motion.section
        style={{ y, opacity }}
        className="relative overflow-hidden section-padding min-h-screen flex items-center"
      >
        <div className="container-custom relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 rounded-full text-primary-700 dark:text-primary-300 text-sm font-medium mb-8 shadow-lg">
                <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                Trusted by 150,000+ Ghanaians
                <TrendingUp className="w-4 h-4 ml-2 text-success-500" />
              </div>
              
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold text-neutral-900 dark:text-neutral-100 mb-8 text-balance leading-tight">
                Find Healthcare
                <span className="text-gradient block bg-gradient-to-r from-primary-600 via-accent-500 to-secondary-500 bg-clip-text text-transparent">
                  Near You
                </span>
                <span className="text-3xl sm:text-5xl lg:text-6xl font-normal text-neutral-600 dark:text-neutral-400 block mt-4">
                  Fast, Smart & Reliable
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-400 mb-12 max-w-4xl mx-auto text-pretty leading-relaxed">
                Experience the future of healthcare discovery with AI-powered search, 
                real-time updates, and seamless booking. No more guesswork, just results.
              </p>
            </motion.div>

            {/* Advanced Search with AI Suggestions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-12 max-w-4xl mx-auto"
            >
              <div className="relative">
                <div className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-2 shadow-2xl">
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-neutral-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => {
                          setSearchQuery(e.target.value);
                          setShowAISuggestions(e.target.value.length > 2);
                        }}
                        placeholder="Search for clinics, pharmacies, specialists..."
                        className="w-full pl-12 pr-4 py-4 bg-transparent text-lg text-neutral-900 dark:text-neutral-100 placeholder-neutral-500 focus:outline-none"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAISuggestions(!showAISuggestions)}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
                      >
                        <Bot className="w-5 h-5" />
                      </motion.button>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Search Now
                    </motion.button>
                  </div>
                </div>

                {/* AI Suggestions Dropdown */}
                <AnimatePresence>
                  {showAISuggestions && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white/90 dark:bg-neutral-800/90 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4">
                        <div className="flex items-center space-x-2 mb-4">
                          <Bot className="w-5 h-5 text-primary-500" />
                          <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                            AI Suggestions
                          </span>
                        </div>
                        <div className="space-y-2">
                          {aiSuggestions.map((suggestion, index) => (
                            <motion.button
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                              onClick={() => handleSuggestionClick(suggestion.text)}
                              className="w-full flex items-center space-x-3 p-3 hover:bg-white/50 dark:hover:bg-neutral-700/50 rounded-xl transition-colors text-left"
                            >
                              <span className="text-2xl">{suggestion.icon}</span>
                              <span className="text-neutral-900 dark:text-neutral-100">
                                {suggestion.text}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Search Tags */}
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                {searchTags.map((tag, index) => (
                  <motion.button
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                    onClick={() => toggleTag(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedTags.includes(tag)
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-white/30 dark:bg-neutral-800/30 backdrop-blur-lg border border-white/40 dark:border-neutral-700/40 text-neutral-700 dark:text-neutral-300 hover:bg-white/50 dark:hover:bg-neutral-700/50'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tag}
                    {selectedTags.includes(tag) && (
                      <X className="w-3 h-3 ml-2 inline" />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <Link to="/login">
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(20, 184, 166, 0.25)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group bg-gradient-to-r from-primary-600 to-accent-600 text-white px-10 py-5 rounded-2xl text-xl font-semibold flex items-center space-x-3 shadow-2xl hover:shadow-3xl transition-all duration-300"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 text-neutral-900 dark:text-neutral-100 px-10 py-5 rounded-2xl text-xl font-semibold flex items-center space-x-3 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Play className="w-6 h-6" />
                <span>Watch Demo</span>
              </motion.button>
            </motion.div>

            {/* Enhanced Stats with Trends */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="text-center bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex justify-center mb-3">
                    <div className="p-3 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl text-white shadow-lg">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">
                    {stat.label}
                  </div>
                  <div className="flex items-center justify-center space-x-1 text-xs text-success-600 dark:text-success-400">
                    <TrendingUp className="w-3 h-3" />
                    <span>{stat.trend}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[
              { emoji: '🏥', size: 'text-6xl', position: 'top-20 left-10', delay: 0 },
              { emoji: '💊', size: 'text-4xl', position: 'top-40 right-20', delay: 1 },
              { emoji: '📍', size: 'text-5xl', position: 'bottom-40 left-20', delay: 2 },
              { emoji: '⚕️', size: 'text-5xl', position: 'top-60 left-1/4', delay: 3 },
              { emoji: '🩺', size: 'text-4xl', position: 'bottom-60 right-1/4', delay: 4 }
            ].map((item, index) => (
              <motion.div
                key={index}
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 6 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: item.delay
                }}
                className={`absolute ${item.position} ${item.size} opacity-10 dark:opacity-5`}
              >
                {item.emoji}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding relative"
      >
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 rounded-full text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
                <Zap className="w-4 h-4 mr-2" />
                Cutting-Edge Features
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Why Choose <span className="text-gradient bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">MediFinder</span>?
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
                Experience healthcare discovery reimagined with AI, real-time data, and beautiful design
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: feature.delay, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer p-8 rounded-3xl transition-all duration-500 bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 shadow-2xl hover:shadow-3xl"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
                  {feature.description}
                </p>
                <div className="mt-6 flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:translate-x-2 transition-transform duration-300">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding bg-white/20 dark:bg-neutral-800/20 backdrop-blur-sm"
      >
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/30 dark:bg-neutral-800/30 backdrop-blur-lg border border-white/40 dark:border-neutral-700/40 rounded-full text-secondary-700 dark:text-secondary-300 text-sm font-medium mb-6">
                <CreditCard className="w-4 h-4 mr-2" />
                Simple Pricing
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Choose Your <span className="text-gradient bg-gradient-to-r from-secondary-600 to-warning-600 bg-clip-text text-transparent">Plan</span>
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
                Start free and upgrade as you grow. All plans include our core features.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative p-8 rounded-3xl transition-all duration-500 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-primary-500/20 to-accent-500/20 border-2 border-primary-500/50 shadow-2xl'
                    : 'bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 shadow-lg hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                    {plan.description}
                  </p>
                  <div className="text-4xl font-bold text-neutral-900 dark:text-neutral-100">
                    {plan.price}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-success-500 flex-shrink-0" />
                      <span className="text-neutral-700 dark:text-neutral-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-white/50 dark:bg-neutral-700/50 text-neutral-900 dark:text-neutral-100 hover:bg-white/70 dark:hover:bg-neutral-600/70'
                  }`}
                >
                  Get Started
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding"
      >
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 rounded-full text-success-700 dark:text-success-300 text-sm font-medium mb-6">
                <Heart className="w-4 h-4 mr-2" />
                Customer Stories
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Trusted by <span className="text-gradient bg-gradient-to-r from-success-600 to-primary-600 bg-clip-text text-transparent">Thousands</span>
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
                Real stories from real people across Ghana who've transformed their healthcare experience
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-warning-400 fill-current" />
                    ))}
                  </div>
                  {testimonial.verified && (
                    <div className="flex items-center space-x-2 text-success-600 dark:text-success-400">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Verified</span>
                    </div>
                  )}
                </div>
                
                <p className="text-neutral-700 dark:text-neutral-300 mb-8 text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-4xl mr-4">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 text-lg">
                        {testimonial.name}
                      </div>
                      <div className="text-neutral-600 dark:text-neutral-400">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center text-neutral-500 dark:text-neutral-400">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span className="text-sm">{testimonial.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding bg-white/20 dark:bg-neutral-800/20 backdrop-blur-sm"
      >
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="inline-flex items-center px-6 py-3 bg-white/30 dark:bg-neutral-800/30 backdrop-blur-lg border border-white/40 dark:border-neutral-700/40 rounded-full text-secondary-700 dark:text-secondary-300 text-sm font-medium mb-6">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Get In Touch
                </div>
                <h2 className="text-4xl sm:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                  Let's <span className="text-gradient bg-gradient-to-r from-secondary-600 to-error-600 bg-clip-text text-transparent">Connect</span>
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-400">
                  Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-8 shadow-lg"
              >
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-neutral-700/50 border border-white/60 dark:border-neutral-600/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-neutral-700/50 border border-white/60 dark:border-neutral-600/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/50 dark:bg-neutral-700/50 border border-white/60 dark:border-neutral-600/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200 resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                  
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-primary-600 to-accent-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                    Get in Touch
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                        <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">Email</p>
                        <p className="text-neutral-600 dark:text-neutral-400">hello@medifinder.gh</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl">
                        <Phone className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">Phone</p>
                        <p className="text-neutral-600 dark:text-neutral-400">+233 20 123 4567</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl">
                        <MapIcon className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                      </div>
                      <div>
                        <p className="font-medium text-neutral-900 dark:text-neutral-100">Address</p>
                        <p className="text-neutral-600 dark:text-neutral-400">Accra Digital Centre, Accra</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                    Follow Us
                  </h3>
                  
                  <div className="flex space-x-4">
                    {[
                      { icon: Facebook, color: 'hover:text-blue-600' },
                      { icon: Twitter, color: 'hover:text-sky-500' },
                      { icon: Instagram, color: 'hover:text-pink-600' },
                      { icon: Linkedin, color: 'hover:text-blue-700' },
                      { icon: Youtube, color: 'hover:text-red-600' }
                    ].map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <motion.a
                          key={index}
                          href="#"
                          whileHover={{ scale: 1.2, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className={`p-3 bg-neutral-100 dark:bg-neutral-700 rounded-xl text-neutral-600 dark:text-neutral-400 ${social.color} transition-all duration-200`}
                        >
                          <Icon className="w-6 h-6" />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding"
      >
        <div className="container-custom">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-6 py-3 bg-white/20 dark:bg-neutral-800/20 backdrop-blur-lg border border-white/30 dark:border-neutral-700/30 rounded-full text-warning-700 dark:text-warning-300 text-sm font-medium mb-6">
                <HelpCircle className="w-4 h-4 mr-2" />
                Frequently Asked Questions
              </div>
              <h2 className="text-4xl sm:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Got <span className="text-gradient bg-gradient-to-r from-warning-600 to-error-600 bg-clip-text text-transparent">Questions</span>?
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
                Find answers to the most common questions about MediFinder and how it can help you access healthcare in Ghana
              </p>
            </motion.div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <motion.button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/20 dark:hover:bg-neutral-700/20 transition-colors duration-200"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 pr-4">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openFAQ === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      {openFAQ === index ? (
                        <Minus className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      ) : (
                        <Plus className="w-6 h-6 text-neutral-400" />
                      )}
                    </motion.div>
                  </motion.button>
                  
                  <AnimatePresence>
                    {openFAQ === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-6">
                          <div className="border-t border-white/20 dark:border-neutral-700/30 pt-6">
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-lg">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* FAQ CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-16"
            >
              <div className="bg-white/30 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/40 dark:border-neutral-700/40 rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                  Still have questions?
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-lg">
                  Our support team is here to help you get the most out of MediFinder
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-gradient-to-r from-primary-600 to-accent-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Contact Support</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/50 dark:bg-neutral-700/50 text-neutral-900 dark:text-neutral-100 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white/70 dark:hover:bg-neutral-600/70 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <HelpCircle className="w-5 h-5" />
                    <span>Help Center</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
        </div>
        
        <div className="container-custom relative">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-6xl font-bold text-white mb-8">
                Ready to Transform Your
                <span className="block">Healthcare Experience?</span>
              </h2>
              <p className="text-xl text-primary-100 mb-12 max-w-3xl mx-auto leading-relaxed">
                Join over 150,000 Ghanaians who trust MediFinder for their healthcare needs.
                Experience the future of healthcare discovery today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(255, 255, 255, 0.25)" }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white text-primary-600 px-10 py-5 rounded-2xl text-xl font-semibold hover:bg-neutral-50 transition-all duration-200 shadow-2xl flex items-center space-x-3"
                  >
                    <span>Start Your Journey</span>
                    <ArrowRight className="w-6 h-6" />
                  </motion.button>
                </Link>
                
                <div className="flex items-center space-x-3 text-primary-100">
                  <CheckCircle className="w-6 h-6" />
                  <span className="text-lg">Free to use • No registration required</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Landing;
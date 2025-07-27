import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  SlidersHorizontal,
  Grid3X3,
  List,
  Map,
  X,
  TrendingUp,
  Clock,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { facilities } from '../data/facilities';
import FacilityCard from '../components/FacilityCard';
import InteractiveMap from '../components/InteractiveMap';
import { Facility } from '../types';

type ViewMode = 'grid' | 'list' | 'map';

const Dashboard: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'distance' | 'rating'>('name');
  const navigate = useNavigate();

  const cities = ['All', 'Accra', 'Kumasi', 'Tamale'];
  const types = ['All', 'Clinic', 'Pharmacy'];

  const filteredFacilities = useMemo(() => {
    let filtered = facilities.filter(facility => {
      const matchesSearch = searchTerm === '' || 
        facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        facility.medicines.some(med => med.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        facility.services.some(service => service.name.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesCity = selectedCity === 'All' || facility.city === selectedCity;
      const matchesType = selectedType === 'All' || facility.type === selectedType;
      
      return matchesSearch && matchesCity && matchesType;
    });

    // Sort facilities
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'distance':
          // Mock distance sorting - in real app would use actual coordinates
          return Math.random() - 0.5;
        case 'rating':
          // Mock rating sorting - in real app would use actual ratings
          return Math.random() - 0.5;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCity, selectedType, sortBy]);

  const handleViewDetails = (facility: Facility) => {
    navigate(`/facility/${facility.id}`);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCity('All');
    setSelectedType('All');
    setSortBy('name');
  };

  const mapMarkers = filteredFacilities.map(facility => ({
    id: facility.id,
    position: [5.6037 + (Math.random() - 0.5) * 0.1, -0.1870 + (Math.random() - 0.5) * 0.1] as [number, number],
    title: facility.name,
    description: facility.location,
    type: facility.type.toLowerCase() as 'clinic' | 'pharmacy'
  }));

  const recentSearches = ['Paracetamol', 'Blood Test', 'Dental Care', 'Eye Exam'];
  const trendingMedicines = ['Paracetamol', 'Ibuprofen', 'Amoxicillin', 'Vitamin C'];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 transition-colors duration-300">
      <div className="container-custom py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                Find Healthcare Facilities
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                Discover nearby clinics and pharmacies with real-time availability
              </p>
            </div>
            
            <div className="flex items-center space-x-2 mt-4 lg:mt-0">
              <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-xl p-1">
                {[
                  { mode: 'grid', icon: Grid3X3, label: 'Grid View' },
                  { mode: 'list', icon: List, label: 'List View' },
                  { mode: 'map', icon: Map, label: 'Map View' }
                ].map(({ mode, icon: Icon, label }) => (
                  <motion.button
                    key={mode}
                    onClick={() => setViewMode(mode as ViewMode)}
                    className={`p-2 rounded-lg transition-all duration-200 ${
                      viewMode === mode
                        ? 'bg-white dark:bg-neutral-700 text-primary-600 dark:text-primary-400 shadow-soft'
                        : 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card p-6 mb-8"
        >
          {/* Main Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-neutral-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search medicines, services, or facility names..."
              className="input pl-12 pr-4 text-lg h-14"
            />
            {searchTerm && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
              >
                <X className="h-5 w-5" />
              </motion.button>
            )}
          </div>

          {/* Quick Suggestions */}
          {!searchTerm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6"
            >
              <div className="flex flex-wrap gap-4">
                <div>
                  <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Recent Searches
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((search, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setSearchTerm(search)}
                        className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-lg text-sm hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Clock className="w-3 h-3 inline mr-1" />
                        {search}
                      </motion.button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Trending
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {trendingMedicines.map((medicine, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setSearchTerm(medicine)}
                        className="px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <TrendingUp className="w-3 h-3 inline mr-1" />
                        {medicine}
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Filters Toggle */}
          <div className="flex items-center justify-between">
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <SlidersHorizontal className="h-5 w-5" />
              <span className="font-medium">Filters</span>
              {(selectedCity !== 'All' || selectedType !== 'All') && (
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              )}
            </motion.button>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'name' | 'distance' | 'rating')}
                  className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 border-0 rounded-lg text-sm focus:ring-2 focus:ring-primary-500"
                >
                  <option value="name">Name</option>
                  <option value="distance">Distance</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
            </div>
          </div>

          {/* Expandable Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      City
                    </label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="input"
                    >
                      {cities.map(city => (
                        <option key={city} value={city}>
                          {city === 'All' ? 'All Cities' : city}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Type
                    </label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="input"
                    >
                      {types.map(type => (
                        <option key={type} value={type}>
                          {type === 'All' ? 'All Types' : type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <motion.button
                      onClick={clearFilters}
                      className="btn-ghost w-full"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Clear Filters
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <p className="text-neutral-600 dark:text-neutral-400">
              Found <span className="font-semibold text-primary-600 dark:text-primary-400">{filteredFacilities.length}</span> facilities
              {searchTerm && ` matching "${searchTerm}"`}
              {selectedCity !== 'All' && ` in ${selectedCity}`}
              {selectedType !== 'All' && ` (${selectedType}s)`}
            </p>
            
            {filteredFacilities.length > 0 && (
              <div className="flex items-center space-x-2 text-sm text-neutral-500 dark:text-neutral-400">
                <Star className="w-4 h-4" />
                <span>Sorted by {sortBy}</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Content based on view mode */}
        <AnimatePresence mode="wait">
          {viewMode === 'map' ? (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <InteractiveMap
                markers={mapMarkers}
                onMarkerClick={(markerId) => {
                  const facility = filteredFacilities.find(f => f.id === markerId);
                  if (facility) handleViewDetails(facility);
                }}
                height="600px"
                className="w-full"
              />
            </motion.div>
          ) : filteredFacilities.length > 0 ? (
            <motion.div
              key={viewMode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredFacilities.map((facility, index) => (
                <motion.div
                  key={facility.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.3 }}
                >
                  <FacilityCard
                    facility={facility}
                    onViewDetails={handleViewDetails}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="text-center py-16 card"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-2">
                No facilities found
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6 max-w-md mx-auto">
                Try adjusting your search terms or filters to find what you're looking for
              </p>
              <motion.button
                onClick={clearFilters}
                className="btn-primary"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Clear all filters
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;
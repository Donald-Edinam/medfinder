import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Star,
  Navigation,
  Heart,
  Eye,
  ArrowRight
} from 'lucide-react';
import { Facility } from '../types';

interface FacilityCardProps {
  facility: Facility;
  onViewDetails: (facility: Facility) => void;
}

const FacilityCard: React.FC<FacilityCardProps> = ({ facility, onViewDetails }) => {
  const availableMedicines = facility.medicines.filter(med => med.available);
  const availableServices = facility.services.filter(service => service.available);
  const totalAvailable = availableMedicines.length + availableServices.length;
  
  // Mock rating - in real app would come from data
  const rating = 4.2 + Math.random() * 0.8;
  const reviewCount = Math.floor(Math.random() * 200) + 50;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        y: -8, 
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      className="card-interactive group overflow-hidden"
    >
      {/* Header with gradient overlay */}
      <div className="relative p-6 pb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-accent-500/5 dark:from-primary-400/10 dark:to-accent-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="relative flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                {facility.name}
              </h3>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="cursor-pointer"
              >
                <Heart className="w-5 h-5 text-neutral-400 hover:text-error-500 hover:fill-current transition-all duration-200" />
              </motion.div>
            </div>
            
            <div className="flex items-center text-neutral-600 dark:text-neutral-400 mb-2">
              <MapPin className="h-4 w-4 mr-2 text-primary-500" />
              <span className="text-sm">{facility.location}</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-warning-400 fill-current" />
                <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  {rating.toFixed(1)}
                </span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  ({reviewCount})
                </span>
              </div>
              
              <div className="w-1 h-1 bg-neutral-300 dark:bg-neutral-600 rounded-full"></div>
              
              <div className="flex items-center space-x-1">
                <Navigation className="w-3 h-3 text-accent-500" />
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {(Math.random() * 5 + 0.5).toFixed(1)} km
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-soft ${
                facility.type === 'Clinic' 
                  ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300' 
                  : 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
              }`}
            >
              {facility.type === 'Clinic' ? '🏥 Clinic' : '💊 Pharmacy'}
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`flex items-center px-3 py-1.5 rounded-full text-sm font-medium shadow-soft ${
                facility.availability === 'Available' 
                  ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300' 
                  : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300'
              }`}
            >
              {facility.availability === 'Available' ? (
                <CheckCircle className="h-3 w-3 mr-1" />
              ) : (
                <XCircle className="h-3 w-3 mr-1" />
              )}
              {facility.availability}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-4">
        {/* Available Items Preview */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              Available Items
            </h4>
            <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">
              {totalAvailable} items
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {[...availableMedicines.map(med => med.name), ...availableServices.map(service => service.name)]
              .slice(0, 3)
              .map((item, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 px-3 py-1.5 rounded-lg text-xs font-medium border border-primary-200 dark:border-primary-800 cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            {totalAvailable > 3 && (
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 px-3 py-1.5 rounded-lg text-xs font-medium cursor-default"
              >
                +{totalAvailable - 3} more
              </motion.span>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex items-center justify-between mb-6 p-3 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl">
          <div className="flex items-center text-neutral-600 dark:text-neutral-400">
            <Phone className="h-4 w-4 mr-2 text-accent-500" />
            <span className="text-sm font-medium">{facility.phone}</span>
          </div>
          
          <div className="flex items-center text-neutral-600 dark:text-neutral-400">
            <Clock className="h-4 w-4 mr-2 text-secondary-500" />
            <span className="text-sm">{facility.operatingHours}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onViewDetails(facility)}
            className="flex-1 btn-primary group flex items-center justify-center space-x-2"
          >
            <Eye className="w-4 h-4" />
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary px-4"
            onClick={(e) => {
              e.stopPropagation();
              window.open(`tel:${facility.phone}`, '_self');
            }}
          >
            <Phone className="w-4 h-4" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary px-4"
            onClick={(e) => {
              e.stopPropagation();
              // In real app, would open maps with directions
              window.open(`https://maps.google.com/?q=${encodeURIComponent(facility.location)}`, '_blank');
            }}
          >
            <Navigation className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Hover overlay effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary-500/0 via-primary-500/5 to-accent-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        initial={false}
      />
    </motion.div>
  );
};

export default FacilityCard;
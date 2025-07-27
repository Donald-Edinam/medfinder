import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, ZoomIn, ZoomOut } from 'lucide-react';

// Fix for default markers in Leaflet with Vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface InteractiveMapProps {
  center?: [number, number];
  zoom?: number;
  markers?: Array<{
    id: string;
    position: [number, number];
    title: string;
    description?: string;
    type?: 'clinic' | 'pharmacy';
  }>;
  height?: string;
  className?: string;
  onMarkerClick?: (markerId: string) => void;
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({
  center = [5.6037, -0.1870], // Accra, Ghana coordinates
  zoom = 13,
  markers = [],
  height = '400px',
  className = '',
  onMarkerClick,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current, {
      center,
      zoom,
      zoomControl: false, // We'll add custom controls
      attributionControl: true,
    });

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    // Add smooth zoom animation
    map.on('zoomstart', () => {
      map.getContainer().style.cursor = 'wait';
    });

    map.on('zoomend', () => {
      map.getContainer().style.cursor = '';
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center, zoom]);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      mapInstanceRef.current?.removeLayer(marker);
    });
    markersRef.current = [];

    // Add new markers
    markers.forEach(markerData => {
      if (!mapInstanceRef.current) return;

      // Create custom icon based on type
      const iconHtml = markerData.type === 'pharmacy' 
        ? '<div class="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg"><span class="text-sm">💊</span></div>'
        : '<div class="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg"><span class="text-sm">🏥</span></div>';

      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      const marker = L.marker(markerData.position, { icon: customIcon })
        .addTo(mapInstanceRef.current);

      // Add popup
      const popupContent = `
        <div class="p-2">
          <h3 class="font-semibold text-gray-900">${markerData.title}</h3>
          ${markerData.description ? `<p class="text-sm text-gray-600 mt-1">${markerData.description}</p>` : ''}
          <div class="mt-2">
            <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              markerData.type === 'pharmacy' 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-100 text-blue-800'
            }">
              ${markerData.type === 'pharmacy' ? '💊 Pharmacy' : '🏥 Clinic'}
            </span>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        maxWidth: 250,
        className: 'custom-popup',
      });

      // Add click handler
      if (onMarkerClick) {
        marker.on('click', () => {
          onMarkerClick(markerData.id);
        });
      }

      markersRef.current.push(marker);
    });

    // Fit bounds if there are markers
    if (markers.length > 0) {
      const group = new L.FeatureGroup(markersRef.current);
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
    }
  }, [markers, onMarkerClick]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(center, zoom);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`relative rounded-2xl overflow-hidden shadow-large ${className}`}
      style={{ height }}
    >
      <div ref={mapRef} className="w-full h-full" />
      
      {/* Custom Controls */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2 z-[1000]">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleZoomIn}
          className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-soft hover:shadow-medium transition-all duration-200 text-neutral-700 dark:text-neutral-300"
          aria-label="Zoom in"
        >
          <ZoomIn className="w-5 h-5" />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleZoomOut}
          className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-soft hover:shadow-medium transition-all duration-200 text-neutral-700 dark:text-neutral-300"
          aria-label="Zoom out"
        >
          <ZoomOut className="w-5 h-5" />
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRecenter}
          className="p-2 bg-white dark:bg-neutral-800 rounded-lg shadow-soft hover:shadow-medium transition-all duration-200 text-neutral-700 dark:text-neutral-300"
          aria-label="Recenter map"
        >
          <Navigation className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white dark:bg-neutral-800 rounded-lg shadow-soft p-3 z-[1000]">
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-xs">🏥</span>
            </div>
            <span className="text-neutral-700 dark:text-neutral-300">Clinics</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-xs">💊</span>
            </div>
            <span className="text-neutral-700 dark:text-neutral-300">Pharmacies</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default InteractiveMap;
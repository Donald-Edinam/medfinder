import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Save,
  X, 
  CheckCircle, 
  XCircle,
  Search,
  Filter,
  Users,
  Building2,
  Activity,
  TrendingUp,
  Settings,
  Download,
  Bell,
  Shield,
  Palette,
  Database,
} from 'lucide-react';
import { facilities as initialFacilities } from '../data/facilities';
import { Facility } from '../types';

const Admin: React.FC = () => {
  const [facilities, setFacilities] = useState<Facility[]>(initialFacilities);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingData, setEditingData] = useState<Partial<Facility>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Clinic' | 'Pharmacy'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Available' | 'Unavailable'>('All');
  const [showFilters, setShowFilters] = useState(false);
  const [newFacility, setNewFacility] = useState<Partial<Facility>>({
    name: '',
    type: 'Pharmacy',
    location: '',
    city: 'Accra',
    phone: '',
    availability: 'Available',
    operatingHours: '9:00 AM - 6:00 PM',
    medicines: [],
    services: []
  });

  // Settings state
  const [settings, setSettings] = useState({
    notifications: {
      emailAlerts: true,
      pushNotifications: true,
      weeklyReports: false,
      systemUpdates: true
    },
    display: {
      itemsPerPage: 10,
      defaultView: 'grid',
      showStatistics: true,
      compactMode: false
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: 30,
      passwordExpiry: 90,
      auditLogs: true
    },
    system: {
      autoBackup: true,
      backupFrequency: 'daily',
      dataRetention: 365,
      maintenanceMode: false
    }
  });

  // Statistics
  const stats = {
    total: facilities.length,
    available: facilities.filter(f => f.availability === 'Available').length,
    clinics: facilities.filter(f => f.type === 'Clinic').length,
    pharmacies: facilities.filter(f => f.type === 'Pharmacy').length,
  };

  // Filtered facilities
  const filteredFacilities = facilities.filter(facility => {
    const matchesSearch = searchTerm === '' || 
      facility.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      facility.city.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'All' || facility.type === filterType;
    const matchesStatus = filterStatus === 'All' || facility.availability === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleAddFacility = () => {
    if (newFacility.name && newFacility.location && newFacility.phone) {
      const facility: Facility = {
        id: Date.now().toString(),
        name: newFacility.name!,
        type: newFacility.type! as 'Clinic' | 'Pharmacy',
        location: newFacility.location!,
        city: newFacility.city!,
        phone: newFacility.phone!,
        availability: newFacility.availability! as 'Available' | 'Unavailable',
        operatingHours: newFacility.operatingHours!,
        medicines: newFacility.medicines || [],
        services: newFacility.services || []
      };
      
      setFacilities(prev => [...prev, facility]);
      setNewFacility({
        name: '',
        type: 'Pharmacy',
        location: '',
        city: 'Accra',
        phone: '',
        availability: 'Available',
        operatingHours: '9:00 AM - 6:00 PM',
        medicines: [],
        services: []
      });
      setShowAddForm(false);
    }
  };

  const toggleAvailability = (facilityId: string) => {
    setFacilities(prev => prev.map(facility => 
      facility.id === facilityId 
        ? { 
            ...facility, 
            availability: facility.availability === 'Available' ? 'Unavailable' : 'Available'
          }
        : facility
    ));
  };

  const startEditing = (facility: Facility) => {
    setEditingId(facility.id);
    setEditingData({
      name: facility.name,
      location: facility.location,
      phone: facility.phone,
      operatingHours: facility.operatingHours,
      city: facility.city,
      type: facility.type
    });
  };

  const saveEdit = (facilityId: string) => {
    setFacilities(prev => prev.map(facility => 
      facility.id === facilityId 
        ? { ...facility, ...editingData }
        : facility
    ));
    setEditingId(null);
    setEditingData({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingData({});
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Type', 'Location', 'City', 'Phone', 'Operating Hours', 'Availability', 'Medicines Count', 'Services Count'];
    const csvData = [
      headers.join(','),
      ...filteredFacilities.map(facility => [
        `"${facility.name}"`,
        facility.type,
        `"${facility.location}"`,
        facility.city,
        facility.phone,
        `"${facility.operatingHours}"`,
        facility.availability,
        facility.medicines.length,
        facility.services.length
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `facilities_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateSettings = (category: string, key: string, value: boolean | string | number) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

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
                Admin Dashboard
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                Manage healthcare facilities and monitor system performance
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={exportToCSV}
                className="btn-ghost flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Export CSV</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowSettings(true)}
                className="btn-secondary flex items-center space-x-2"
              >
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAddForm(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add Facility</span>
              </motion.button>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                label: 'Total Facilities', 
                value: stats.total, 
                icon: Building2, 
                color: 'from-primary-500 to-primary-600',
                change: '+12%'
              },
              { 
                label: 'Available Now', 
                value: stats.available, 
                icon: CheckCircle, 
                color: 'from-success-500 to-success-600',
                change: '+8%'
              },
              { 
                label: 'Clinics', 
                value: stats.clinics, 
                icon: Activity, 
                color: 'from-accent-500 to-accent-600',
                change: '+5%'
              },
              { 
                label: 'Pharmacies', 
                value: stats.pharmacies, 
                icon: Users, 
                color: 'from-secondary-500 to-secondary-600',
                change: '+15%'
              }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="card p-6 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center text-success-600 dark:text-success-400 text-sm font-medium">
                      <TrendingUp className="w-4 h-4 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-400 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-neutral-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search facilities by name, location, or city..."
                className="input pl-10 pr-4"
              />
            </div>

            {/* Filter Toggle */}
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
              {(filterType !== 'All' || filterStatus !== 'All') && (
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              )}
            </motion.button>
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
                      Facility Type
                    </label>
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value as 'All' | 'Clinic' | 'Pharmacy')}
                      className="input"
                    >
                      <option value="All">All Types</option>
                      <option value="Clinic">Clinics</option>
                      <option value="Pharmacy">Pharmacies</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Availability Status
                    </label>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as 'All' | 'Available' | 'Unavailable')}
                      className="input"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Available">Available</option>
                      <option value="Unavailable">Unavailable</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <motion.button
                      onClick={() => {
                        setFilterType('All');
                        setFilterStatus('All');
                        setSearchTerm('');
                      }}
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

        {/* Settings Modal */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]"
              onClick={() => setShowSettings(false)}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="card p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    System Settings
                  </h2>
                  <motion.button
                    onClick={() => setShowSettings(false)}
                    className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-6 w-6 text-neutral-500" />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Notifications */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <Bell className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        Notifications
                      </h3>
                    </div>
                    
                    {Object.entries(settings.notifications).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </label>
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => updateSettings('notifications', key, e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Display */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-accent-100 dark:bg-accent-900/30 rounded-lg">
                        <Palette className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        Display
                      </h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Items per page
                        </label>
                        <select
                          value={settings.display.itemsPerPage}
                          onChange={(e) => updateSettings('display', 'itemsPerPage', parseInt(e.target.value))}
                          className="input"
                        >
                          <option value={5}>5</option>
                          <option value={10}>10</option>
                          <option value={25}>25</option>
                          <option value={50}>50</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Default view
                        </label>
                        <select
                          value={settings.display.defaultView}
                          onChange={(e) => updateSettings('display', 'defaultView', e.target.value)}
                          className="input"
                        >
                          <option value="grid">Grid</option>
                          <option value="list">List</option>
                          <option value="table">Table</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Show statistics
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.display.showStatistics}
                          onChange={(e) => updateSettings('display', 'showStatistics', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Compact mode
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.display.compactMode}
                          onChange={(e) => updateSettings('display', 'compactMode', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-error-100 dark:bg-error-900/30 rounded-lg">
                        <Shield className="w-5 h-5 text-error-600 dark:text-error-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        Security
                      </h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Two-factor authentication
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.security.twoFactorAuth}
                          onChange={(e) => updateSettings('security', 'twoFactorAuth', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Session timeout (minutes)
                        </label>
                        <input
                          type="number"
                          value={settings.security.sessionTimeout}
                          onChange={(e) => updateSettings('security', 'sessionTimeout', parseInt(e.target.value))}
                          className="input"
                          min="5"
                          max="480"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Password expiry (days)
                        </label>
                        <input
                          type="number"
                          value={settings.security.passwordExpiry}
                          onChange={(e) => updateSettings('security', 'passwordExpiry', parseInt(e.target.value))}
                          className="input"
                          min="30"
                          max="365"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Audit logs
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.security.auditLogs}
                          onChange={(e) => updateSettings('security', 'auditLogs', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* System */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-secondary-100 dark:bg-secondary-900/30 rounded-lg">
                        <Database className="w-5 h-5 text-secondary-600 dark:text-secondary-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        System
                      </h3>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Auto backup
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.system.autoBackup}
                          onChange={(e) => updateSettings('system', 'autoBackup', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Backup frequency
                        </label>
                        <select
                          value={settings.system.backupFrequency}
                          onChange={(e) => updateSettings('system', 'backupFrequency', e.target.value)}
                          className="input"
                        >
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm text-neutral-700 dark:text-neutral-300 mb-1">
                          Data retention (days)
                        </label>
                        <input
                          type="number"
                          value={settings.system.dataRetention}
                          onChange={(e) => updateSettings('system', 'dataRetention', parseInt(e.target.value))}
                          className="input"
                          min="30"
                          max="3650"
                        />
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <label className="text-sm text-neutral-700 dark:text-neutral-300">
                          Maintenance mode
                        </label>
                        <input
                          type="checkbox"
                          checked={settings.system.maintenanceMode}
                          onChange={(e) => updateSettings('system', 'maintenanceMode', e.target.checked)}
                          className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-700">
                  <motion.button
                    onClick={() => setShowSettings(false)}
                    className="btn-ghost"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    onClick={() => {
                      // In a real app, you would save settings to backend
                      setShowSettings(false);
                    }}
                    className="btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Save Settings
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add Facility Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]"
              onClick={() => setShowAddForm(false)}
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
                    Add New Facility
                  </h2>
                  <motion.button
                    onClick={() => setShowAddForm(false)}
                    className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-6 w-6 text-neutral-500" />
                  </motion.button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Facility Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter facility name"
                      value={newFacility.name || ''}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, name: e.target.value }))}
                      className="input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Facility Type *
                    </label>
                    <select
                      value={newFacility.type}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, type: e.target.value as 'Clinic' | 'Pharmacy' }))}
                      className="input"
                    >
                      <option value="Pharmacy">Pharmacy</option>
                      <option value="Clinic">Clinic</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      placeholder="Enter facility location"
                      value={newFacility.location || ''}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, location: e.target.value }))}
                      className="input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      City *
                    </label>
                    <select
                      value={newFacility.city}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, city: e.target.value }))}
                      className="input"
                    >
                      <option value="Accra">Accra</option>
                      <option value="Kumasi">Kumasi</option>
                      <option value="Tamale">Tamale</option>
                      <option value="Cape Coast">Cape Coast</option>
                      <option value="Takoradi">Takoradi</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="Enter phone number"
                      value={newFacility.phone || ''}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, phone: e.target.value }))}
                      className="input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Operating Hours
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 9:00 AM - 6:00 PM"
                      value={newFacility.operatingHours || ''}
                      onChange={(e) => setNewFacility(prev => ({ ...prev, operatingHours: e.target.value }))}
                      className="input"
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <motion.button
                    onClick={() => setShowAddForm(false)}
                    className="btn-ghost"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    onClick={handleAddFacility}
                    className="btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add Facility
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Facilities List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Facilities ({filteredFacilities.length})
            </h2>
          </div>

          <div className="space-y-4">
            {filteredFacilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border border-neutral-200 dark:border-neutral-700 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    {editingId === facility.id ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <input
                          type="text"
                          value={editingData.name || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, name: e.target.value }))}
                          className="input"
                          placeholder="Facility name"
                        />
                        <input
                          type="text"
                          value={editingData.location || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, location: e.target.value }))}
                          className="input"
                          placeholder="Location"
                        />
                        <input
                          type="tel"
                          value={editingData.phone || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, phone: e.target.value }))}
                          className="input"
                          placeholder="Phone"
                        />
                        <input
                          type="text"
                          value={editingData.operatingHours || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, operatingHours: e.target.value }))}
                          className="input"
                          placeholder="Operating hours"
                        />
                        <select
                          value={editingData.city || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, city: e.target.value }))}
                          className="input"
                        >
                          <option value="Accra">Accra</option>
                          <option value="Kumasi">Kumasi</option>
                          <option value="Tamale">Tamale</option>
                          <option value="Cape Coast">Cape Coast</option>
                          <option value="Takoradi">Takoradi</option>
                        </select>
                        <select
                          value={editingData.type || ''}
                          onChange={(e) => setEditingData(prev => ({ ...prev, type: e.target.value as 'Clinic' | 'Pharmacy' }))}
                          className="input"
                        >
                          <option value="Pharmacy">Pharmacy</option>
                          <option value="Clinic">Clinic</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                            {facility.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            facility.type === 'Clinic'
                              ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300'
                              : 'bg-secondary-100 text-secondary-700 dark:bg-secondary-900/30 dark:text-secondary-300'
                          }`}>
                            {facility.type}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            facility.availability === 'Available'
                              ? 'bg-success-100 text-success-700 dark:bg-success-900/30 dark:text-success-300'
                              : 'bg-error-100 text-error-700 dark:bg-error-900/30 dark:text-error-300'
                          }`}>
                            {facility.availability}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                          <div>
                            <span className="font-medium">Location:</span> {facility.location}
                          </div>
                          <div>
                            <span className="font-medium">City:</span> {facility.city}
                          </div>
                          <div>
                            <span className="font-medium">Phone:</span> {facility.phone}
                          </div>
                          <div>
                            <span className="font-medium">Hours:</span> {facility.operatingHours}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    {editingId === facility.id ? (
                      <>
                        <motion.button
                          onClick={() => saveEdit(facility.id)}
                          className="btn-success flex items-center space-x-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Save className="w-4 h-4" />
                          <span>Save</span>
                        </motion.button>
                        <motion.button
                          onClick={cancelEdit}
                          className="btn-ghost flex items-center space-x-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <X className="w-4 h-4" />
                          <span>Cancel</span>
                        </motion.button>
                      </>
                    ) : (
                      <>
                        <motion.button
                          onClick={() => startEditing(facility)}
                          className="btn-ghost flex items-center space-x-2"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Edit className="w-4 h-4" />
                          <span>Edit</span>
                        </motion.button>
                        <motion.button
                          onClick={() => toggleAvailability(facility.id)}
                          className={`flex items-center space-x-2 ${
                            facility.availability === 'Available'
                              ? 'btn-error'
                              : 'btn-success'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {facility.availability === 'Available' ? (
                            <>
                              <XCircle className="w-4 h-4" />
                              <span>Disable</span>
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4" />
                              <span>Enable</span>
                            </>
                          )}
                        </motion.button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredFacilities.length === 0 && (
              <div className="text-center py-12">
                <Building2 className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                  No facilities found
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                  {searchTerm || filterType !== 'All' || filterStatus !== 'All'
                    ? 'Try adjusting your search or filters'
                    : 'Get started by adding your first facility'
                  }
                </p>
                {(!searchTerm && filterType === 'All' && filterStatus === 'All') && (
                  <motion.button
                    onClick={() => setShowAddForm(true)}
                    className="btn-primary"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add First Facility
                  </motion.button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
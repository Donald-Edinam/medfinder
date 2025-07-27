export interface Medicine {
  id: string;
  name: string;
  available: boolean;
}

export interface Service {
  id: string;
  name: string;
  available: boolean;
}

export interface Facility {
  id: string;
  name: string;
  type: 'Clinic' | 'Pharmacy';
  location: string;
  city: string;
  medicines: Medicine[];
  services: Service[];
  phone: string;
  availability: 'Available' | 'Unavailable';
  operatingHours: string;
}

export interface User {
  email: string;
  role: 'user' | 'admin';
}
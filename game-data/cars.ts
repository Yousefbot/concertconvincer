import { Car } from '../game-types';

export const CARS: Car[] = [
  // Starting car - BMW M4
  {
    id: 'bmw-m4',
    name: 'M4 Competition',
    brand: 'BMW',
    price: 0, // Starting car
    speed: 75,
    handling: 80,
    drift: 85,
    acceleration: 78,
  },
  // BMW
  {
    id: 'bmw-m3',
    name: 'M3 GTR',
    brand: 'BMW',
    price: 15000,
    speed: 78,
    handling: 82,
    drift: 88,
    acceleration: 80,
  },
  {
    id: 'bmw-m5',
    name: 'M5 CS',
    brand: 'BMW',
    price: 25000,
    speed: 85,
    handling: 78,
    drift: 82,
    acceleration: 88,
  },
  // Mercedes
  {
    id: 'mercedes-amg-gt',
    name: 'AMG GT R',
    brand: 'Mercedes-Benz',
    price: 35000,
    speed: 88,
    handling: 85,
    drift: 80,
    acceleration: 86,
  },
  {
    id: 'mercedes-c63',
    name: 'C63 S AMG',
    brand: 'Mercedes-Benz',
    price: 20000,
    speed: 80,
    handling: 82,
    drift: 85,
    acceleration: 82,
  },
  {
    id: 'mercedes-sls',
    name: 'SLS AMG',
    brand: 'Mercedes-Benz',
    price: 45000,
    speed: 90,
    handling: 87,
    drift: 78,
    acceleration: 88,
  },
  // Lamborghini
  {
    id: 'lamborghini-huracan',
    name: 'Huracán EVO',
    brand: 'Lamborghini',
    price: 65000,
    speed: 92,
    handling: 90,
    drift: 75,
    acceleration: 92,
  },
  {
    id: 'lamborghini-aventador',
    name: 'Aventador SVJ',
    brand: 'Lamborghini',
    price: 85000,
    speed: 95,
    handling: 88,
    drift: 72,
    acceleration: 95,
  },
  {
    id: 'lamborghini-urus',
    name: 'Urus Performante',
    brand: 'Lamborghini',
    price: 55000,
    speed: 85,
    handling: 85,
    drift: 82,
    acceleration: 87,
  },
  // Ferrari
  {
    id: 'ferrari-488',
    name: '488 Pista',
    brand: 'Ferrari',
    price: 70000,
    speed: 93,
    handling: 92,
    drift: 76,
    acceleration: 91,
  },
  {
    id: 'ferrari-f8',
    name: 'F8 Tributo',
    brand: 'Ferrari',
    price: 60000,
    speed: 91,
    handling: 90,
    drift: 77,
    acceleration: 90,
  },
  {
    id: 'ferrari-sf90',
    name: 'SF90 Stradale',
    brand: 'Ferrari',
    price: 95000,
    speed: 97,
    handling: 94,
    drift: 70,
    acceleration: 98,
  },
  // Pagani
  {
    id: 'pagani-huayra',
    name: 'Huayra BC',
    brand: 'Pagani',
    price: 150000,
    speed: 98,
    handling: 96,
    drift: 68,
    acceleration: 97,
  },
  {
    id: 'pagani-zonda',
    name: 'Zonda R',
    brand: 'Pagani',
    price: 120000,
    speed: 96,
    handling: 95,
    drift: 70,
    acceleration: 95,
  },
  // Porsche
  {
    id: 'porsche-911',
    name: '911 GT3 RS',
    brand: 'Porsche',
    price: 50000,
    speed: 89,
    handling: 93,
    drift: 80,
    acceleration: 87,
  },
  {
    id: 'porsche-918',
    name: '918 Spyder',
    brand: 'Porsche',
    price: 100000,
    speed: 96,
    handling: 95,
    drift: 73,
    acceleration: 96,
  },
  // Nissan
  {
    id: 'nissan-gtr',
    name: 'GT-R Nismo',
    brand: 'Nissan',
    price: 30000,
    speed: 86,
    handling: 88,
    drift: 87,
    acceleration: 85,
  },
  {
    id: 'nissan-silvia',
    name: 'Silvia S15',
    brand: 'Nissan',
    price: 12000,
    speed: 70,
    handling: 78,
    drift: 92,
    acceleration: 72,
  },
  // Toyota
  {
    id: 'toyota-supra',
    name: 'GR Supra',
    brand: 'Toyota',
    price: 18000,
    speed: 78,
    handling: 82,
    drift: 88,
    acceleration: 80,
  },
  // Audi
  {
    id: 'audi-r8',
    name: 'R8 V10 Plus',
    brand: 'Audi',
    price: 55000,
    speed: 90,
    handling: 89,
    drift: 76,
    acceleration: 90,
  },
  // McLaren
  {
    id: 'mclaren-720s',
    name: '720S',
    brand: 'McLaren',
    price: 75000,
    speed: 94,
    handling: 92,
    drift: 74,
    acceleration: 94,
  },
  {
    id: 'mclaren-p1',
    name: 'P1',
    brand: 'McLaren',
    price: 110000,
    speed: 97,
    handling: 94,
    drift: 71,
    acceleration: 97,
  },
];

export const getCarById = (id: string): Car | undefined => {
  return CARS.find(car => car.id === id);
};

export const getCarsByBrand = (brand: string): Car[] => {
  return CARS.filter(car => car.brand === brand);
};

export const getStartingCar = (): Car => {
  return CARS[0]; // BMW M4
};

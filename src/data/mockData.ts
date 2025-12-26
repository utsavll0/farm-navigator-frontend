export interface Farm {
  id: string;
  name: string;
  location: string;
  coordinates: { lat: number; lng: number };
  animalCount: number;
}

export interface Animal {
  id: string;
  type: 'pig' | 'cow' | 'chicken' | 'sheep' | 'goat';
  tag: string;
  currentFarm: string;
  breed: string;
  age: number;
  weight: number;
}

export interface Movement {
  id: string;
  animalId: string;
  animalTag: string;
  animalType: Animal['type'];
  fromFarm: string;
  toFarm: string;
  fromLocation: string;
  toLocation: string;
  fromCoords: { lat: number; lng: number };
  toCoords: { lat: number; lng: number };
  date: string;
  purpose: 'breeding' | 'sale' | 'veterinary' | 'grazing' | 'quarantine';
}

export const farms: Farm[] = [
  { id: 'F001', name: 'Green Valley Ranch', location: 'Austin, TX', coordinates: { lat: 30.2672, lng: -97.7431 }, animalCount: 245 },
  { id: 'F002', name: 'Sunrise Meadows', location: 'Dallas, TX', coordinates: { lat: 32.7767, lng: -96.7970 }, animalCount: 189 },
  { id: 'F003', name: 'Blue Ridge Farm', location: 'Nashville, TN', coordinates: { lat: 36.1627, lng: -86.7816 }, animalCount: 312 },
  { id: 'F004', name: 'Golden Harvest', location: 'Atlanta, GA', coordinates: { lat: 33.7490, lng: -84.3880 }, animalCount: 156 },
  { id: 'F005', name: 'Carolina Fields', location: 'Raleigh, NC', coordinates: { lat: 35.7796, lng: -78.6382 }, animalCount: 278 },
  { id: 'F006', name: 'Mountain View Ranch', location: 'Denver, CO', coordinates: { lat: 39.7392, lng: -104.9903 }, animalCount: 198 },
  { id: 'F007', name: 'Pacific Coast Farm', location: 'Sacramento, CA', coordinates: { lat: 38.5816, lng: -121.4944 }, animalCount: 223 },
  { id: 'F008', name: 'Heartland Acres', location: 'Kansas City, MO', coordinates: { lat: 39.0997, lng: -94.5786 }, animalCount: 167 },
];

export const animals: Animal[] = [
  { id: 'A001', type: 'cow', tag: 'COW-2341', currentFarm: 'F001', breed: 'Angus', age: 3, weight: 1200 },
  { id: 'A002', type: 'cow', tag: 'COW-2342', currentFarm: 'F001', breed: 'Hereford', age: 4, weight: 1350 },
  { id: 'A003', type: 'pig', tag: 'PIG-1123', currentFarm: 'F002', breed: 'Yorkshire', age: 1, weight: 250 },
  { id: 'A004', type: 'pig', tag: 'PIG-1124', currentFarm: 'F002', breed: 'Duroc', age: 2, weight: 280 },
  { id: 'A005', type: 'chicken', tag: 'CHK-5501', currentFarm: 'F003', breed: 'Rhode Island Red', age: 1, weight: 8 },
  { id: 'A006', type: 'sheep', tag: 'SHP-3301', currentFarm: 'F003', breed: 'Merino', age: 2, weight: 150 },
  { id: 'A007', type: 'goat', tag: 'GOT-4401', currentFarm: 'F004', breed: 'Boer', age: 3, weight: 180 },
  { id: 'A008', type: 'cow', tag: 'COW-2343', currentFarm: 'F005', breed: 'Holstein', age: 5, weight: 1500 },
  { id: 'A009', type: 'pig', tag: 'PIG-1125', currentFarm: 'F005', breed: 'Berkshire', age: 1, weight: 220 },
  { id: 'A010', type: 'sheep', tag: 'SHP-3302', currentFarm: 'F006', breed: 'Suffolk', age: 4, weight: 200 },
  { id: 'A011', type: 'cow', tag: 'COW-2344', currentFarm: 'F007', breed: 'Jersey', age: 3, weight: 900 },
  { id: 'A012', type: 'goat', tag: 'GOT-4402', currentFarm: 'F008', breed: 'Alpine', age: 2, weight: 140 },
];

export const movements: Movement[] = [
  {
    id: 'M001',
    animalId: 'A001',
    animalTag: 'COW-2341',
    animalType: 'cow',
    fromFarm: 'F001',
    toFarm: 'F005',
    fromLocation: 'Austin, TX',
    toLocation: 'Raleigh, NC',
    fromCoords: { lat: 30.2672, lng: -97.7431 },
    toCoords: { lat: 35.7796, lng: -78.6382 },
    date: '2024-12-15',
    purpose: 'breeding'
  },
  {
    id: 'M002',
    animalId: 'A003',
    animalTag: 'PIG-1123',
    animalType: 'pig',
    fromFarm: 'F002',
    toFarm: 'F004',
    fromLocation: 'Dallas, TX',
    toLocation: 'Atlanta, GA',
    fromCoords: { lat: 32.7767, lng: -96.7970 },
    toCoords: { lat: 33.7490, lng: -84.3880 },
    date: '2024-12-14',
    purpose: 'sale'
  },
  {
    id: 'M003',
    animalId: 'A005',
    animalTag: 'CHK-5501',
    animalType: 'chicken',
    fromFarm: 'F003',
    toFarm: 'F008',
    fromLocation: 'Nashville, TN',
    toLocation: 'Kansas City, MO',
    fromCoords: { lat: 36.1627, lng: -86.7816 },
    toCoords: { lat: 39.0997, lng: -94.5786 },
    date: '2024-12-13',
    purpose: 'grazing'
  },
  {
    id: 'M004',
    animalId: 'A007',
    animalTag: 'GOT-4401',
    animalType: 'goat',
    fromFarm: 'F004',
    toFarm: 'F006',
    fromLocation: 'Atlanta, GA',
    toLocation: 'Denver, CO',
    fromCoords: { lat: 33.7490, lng: -84.3880 },
    toCoords: { lat: 39.7392, lng: -104.9903 },
    date: '2024-12-12',
    purpose: 'veterinary'
  },
  {
    id: 'M005',
    animalId: 'A010',
    animalTag: 'SHP-3302',
    animalType: 'sheep',
    fromFarm: 'F006',
    toFarm: 'F007',
    fromLocation: 'Denver, CO',
    toLocation: 'Sacramento, CA',
    fromCoords: { lat: 39.7392, lng: -104.9903 },
    toCoords: { lat: 38.5816, lng: -121.4944 },
    date: '2024-12-11',
    purpose: 'quarantine'
  },
  {
    id: 'M006',
    animalId: 'A008',
    animalTag: 'COW-2343',
    animalType: 'cow',
    fromFarm: 'F005',
    toFarm: 'F001',
    fromLocation: 'Raleigh, NC',
    toLocation: 'Austin, TX',
    fromCoords: { lat: 35.7796, lng: -78.6382 },
    toCoords: { lat: 30.2672, lng: -97.7431 },
    date: '2024-12-10',
    purpose: 'breeding'
  },
  {
    id: 'M007',
    animalId: 'A011',
    animalTag: 'COW-2344',
    animalType: 'cow',
    fromFarm: 'F007',
    toFarm: 'F003',
    fromLocation: 'Sacramento, CA',
    toLocation: 'Nashville, TN',
    fromCoords: { lat: 38.5816, lng: -121.4944 },
    toCoords: { lat: 36.1627, lng: -86.7816 },
    date: '2024-12-09',
    purpose: 'sale'
  },
  {
    id: 'M008',
    animalId: 'A012',
    animalTag: 'GOT-4402',
    animalType: 'goat',
    fromFarm: 'F008',
    toFarm: 'F002',
    fromLocation: 'Kansas City, MO',
    toLocation: 'Dallas, TX',
    fromCoords: { lat: 39.0997, lng: -94.5786 },
    toCoords: { lat: 32.7767, lng: -96.7970 },
    date: '2024-12-08',
    purpose: 'grazing'
  },
];

export const animalTypeColors: Record<Animal['type'], string> = {
  cow: '#8B4513',
  pig: '#FFB6C1',
  chicken: '#FFD700',
  sheep: '#F5F5DC',
  goat: '#A0522D',
};

export const purposeColors: Record<Movement['purpose'], string> = {
  breeding: '#22c55e',
  sale: '#3b82f6',
  veterinary: '#ef4444',
  grazing: '#f59e0b',
  quarantine: '#8b5cf6',
};

export const getAnimalIcon = (type: Animal['type']): string => {
  const icons: Record<Animal['type'], string> = {
    cow: '🐄',
    pig: '🐷',
    chicken: '🐔',
    sheep: '🐑',
    goat: '🐐',
  };
  return icons[type];
};

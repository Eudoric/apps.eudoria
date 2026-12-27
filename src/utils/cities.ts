// Cities by region. The first is the region's major city, which sets the time for
// the others unless they are in CITY_OFFSETS. Region names must match those in
// timeZones.ts.
export const REGION_CITIES: Record<string, string[]> = {
  // Norvayn
  Kingsland: ['Tarik City', 'Tron', 'Tainville', 'Trekka', 'Toponga', 'Taborington'],
  Alexandria: ['Easton', 'Easwood', 'Westcoven', 'Ginger'],
  Xuerai: ['Xingyun', 'Kiyoshi', 'Chen', 'Bajing'],
  Zendonia: ['Zan', 'Zendon', 'Zevon', 'Zavi'],
  // Sundra
  Nubi: ['St. Naimara', 'Nour', 'Voudmara'],
  Polynesia: ['Tahiti', 'Samoa', 'Cook Islands', 'Maori'],
  Nawaili: ['Seraphina', 'Kane County Island', 'Peace Island'],
  Latinara: ['Isla del Sol', 'Bahía Luna'],
  // Estara
  Deaven: ['Malakruz', 'Little Malakruz', 'Keket', 'Holden', 'North Deaven'],
  Chaka: ['Ahmadville', 'Penu', 'Sands', 'Bakara'],
  Abarah: ['Phoenix'],
  Atlantea: ['Tatumville', 'Westcrown', 'Ashanti', 'Purplewood'],
  // Wesari
  'The Heartland': ['Eudora City', 'Audora', 'Memphis', 'Northland'],
  Wakan: ['Suilamara', 'Goldencrest', 'Lionspyre', 'Nova Heights'],
  Aurinia: ['Heartland', 'Jade Pearl', 'Meihuan'],
  Jamara: ['Jamaraville', 'Bloomdale'],
  Zalika: ['Kwan Valley', 'Timble'],
};

// Hours ahead of (or, if negative, behind) the region's major city.
export const CITY_OFFSETS: Record<string, number> = {
  Tron: -1,
  Keket: -2,
  Holden: -2,
  'North Deaven': -2,
  Audora: -1,
  Memphis: -2,
  Northland: -4,
};

// Preset values shared by the posting, editing and search screens. Values are what
// the server stores: engine size in cc, colours in English.

export const YEAR_VALUES: number[] = (() => {
  const years: number[] = [];
  for (let y = new Date().getFullYear() + 1; y >= 1990; y--) years.push(y);
  return years;
})();

export const ENGINE_SIZES_CC = [
  800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000,
  2200, 2400, 2500, 2700, 2800, 3000, 3500, 4000, 5000, 6000,
];

export const POWER_STEPS = [50, 75, 100, 125, 150, 200, 250, 300, 400, 500];
export const MILEAGE_STEPS = [10000, 25000, 50000, 75000, 100000, 150000, 200000, 250000, 300000];
export const PRICE_STEPS = [1000, 2000, 3000, 5000, 7500, 10000, 15000, 20000, 30000, 50000, 75000, 100000];

export const DOOR_VALUES = ['2', '3', '4', '5'];
export const SEAT_VALUES = ['2', '4', '5', '6', '7', '9'];

export const COLOR_KEYS = [
  'Black', 'White', 'Silver', 'Gray', 'Blue', 'Red', 'Green', 'Brown', 'Yellow', 'Orange', 'Beige', 'Gold', 'Purple',
];

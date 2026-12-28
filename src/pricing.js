
// Slot prices in paise. booking-rules.md section 2.

import { readFile } from 'node:fs/promises';
import { weekdayOf } from './ist.js';

const BASE_PAISE = {
  box_cricket: {
    offPeak: 80000,
    peak: 140000,
    late: 100000
  },
  football_5: {
    offPeak: 100000,
    peak: 160000,
    late: 100000
  }
};

const SPECIAL_DATES_FILE = new URL(
  '../data/special-dates.json',
  import.meta.url
);

async function loadSpecialDates() {
  return JSON.parse(
    await readFile(SPECIAL_DATES_FILE, 'utf8')
  );
}

export async function priceFor(pitch, date, hour) {
  const table = BASE_PAISE[pitch.sport];

  if (!table) {
    throw new Error(`Unknown sport: ${pitch.sport}`);
  }

  let price;

  if (hour >= 23) {
    price = table.late;
  } else if (hour >= 17) {
    price = table.peak;
  } else {
    price = table.offPeak;
  }

  const special = await loadSpecialDates();
  const weekday = weekdayOf(date);

  const isWeekend =
    weekday === 'Sat' || weekday === 'Sun';

  // Special dates are stored as objects containing date and label.
  const isSpecialDate = special.dates.some(
    (specialDate) => specialDate.date === date
  );

  // Apply the surcharge only once, even if both conditions are true.
  if (isWeekend || isSpecialDate) {
    price += special.surchargePaise;
  }

  return price;
}

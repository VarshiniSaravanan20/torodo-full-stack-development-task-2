
export function formatRupees(paise) {
  const rupees = Math.floor(paise / 100);
  const cents = paise % 100;

  const formattedRupees = rupees.toLocaleString('en-IN');

  if (cents === 0) {
    return `₹${formattedRupees}`;
  }

  return `₹${formattedRupees}.${String(cents).padStart(2, '0')}`;
}

export function formatHour(hhmm) {
  const h = Number(String(hhmm).slice(0, 2));

  if (h === 0 || h === 24) return 'midnight';
  if (h === 12) return '12 noon';

  return h < 12 ? `${h} am` : `${h - 12} pm`;
}

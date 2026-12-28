
// Indian mobile numbers.
// Customers may enter the same number in different formats.
// Always store the normalized 10-digit mobile number.

/** Returns the 10-digit mobile number, or null if invalid. */
export function normalisePhone(raw) {
  if (typeof raw !== 'string') return null;

  // Remove spaces and hyphens.
  let phone = raw.replace(/[ -]/g, '');

  // Remove the Indian country code.
  if (phone.startsWith('+91')) {
    phone = phone.slice(3);
  } else if (phone.length === 12 && phone.startsWith('91')) {
    phone = phone.slice(2);
  }

  // Remove a leading zero from an 11-digit number.
  if (phone.length === 11 && phone.startsWith('0')) {
    phone = phone.slice(1);
  }

  // Remaining number must be 10 digits and start with 6, 7, 8 or 9.
  if (!/^[6-9]\d{9}$/.test(phone)) {
    return null;
  }

  return phone;
}

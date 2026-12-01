export interface LatLng {
  lat: number;
  lng: number;
}

export const HYDERABAD_CENTER: LatLng = { lat: 17.4126, lng: 78.4398 };

export const HYDERABAD_AREAS: Record<string, LatLng> = {
  Madhapur: { lat: 17.4483, lng: 78.3915 },
  "Banjara Hills": { lat: 17.4156, lng: 78.4347 },
  Secunderabad: { lat: 17.4399, lng: 78.4983 },
  Kukatpally: { lat: 17.4948, lng: 78.3996 },
  Gachibowli: { lat: 17.4401, lng: 78.3489 },
  "Jubilee Hills": { lat: 17.4319, lng: 78.4092 },
  Ameerpet: { lat: 17.4375, lng: 78.4483 },
  Begumpet: { lat: 17.4447, lng: 78.4664 },
};

/**
 * Computes great-circle distance in kilometers between two coordinates using the Haversine formula.
 */
export function haversineKm(a: LatLng, b: LatLng): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h = sinLat * sinLat + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)) * 10) / 10;
}

/**
 * Builds a free WhatsApp deep link (`wa.me`) with prefilled donation details.
 */
export function buildWhatsAppShareUrl(message: string, phone?: string): string {
  const encoded = encodeURIComponent(message);
  if (phone) {
    const cleanPhone = phone.replace(/[^\d]/g, "");
    const withCountry = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
    return `https://wa.me/${withCountry}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildGoogleMapsDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

const BASE32_CHARS = '0123456789bcdefghjkmnpqrstuvwxyz';

/**
 * Encodes geographic coordinates (latitude, longitude) into a standard Base32 geohash.
 */
export function encodeGeohash(
  lat: number,
  lng: number,
  precision = 9
): string {
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return '';
  let minLat = -90.0;
  let maxLat = 90.0;
  let minLng = -180.0;
  let maxLng = 180.0;
  let isEvenBit = true;
  let bit = 0;
  let ch = 0;
  let hash = '';

  const targetPrecision = Math.max(1, Math.min(12, Math.floor(precision)));

  while (hash.length < targetPrecision) {
    if (isEvenBit) {
      const mid = (minLng + maxLng) / 2;
      if (lng >= mid) {
        ch |= 1 << (4 - bit);
        minLng = mid;
      } else {
        maxLng = mid;
      }
    } else {
      const mid = (minLat + maxLat) / 2;
      if (lat >= mid) {
        ch |= 1 << (4 - bit);
        minLat = mid;
      } else {
        maxLat = mid;
      }
    }

    isEvenBit = !isEvenBit;
    if (bit < 4) {
      bit += 1;
    } else {
      hash += BASE32_CHARS[ch];
      bit = 0;
      ch = 0;
    }
  }

  return hash;
}

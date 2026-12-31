import { parcelWeight } from 'canary-a/src/parcel.js';

export function total(items) {
  return items.map((i) => parcelWeight(i.grams)).reduce((a, b) => a + b, 0);
}

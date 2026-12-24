import { API_URL } from './api';

const rupees = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });

// The API sends prices as strings such as "88000.0".
export const formatPrice = (price) => `Rs. ${rupees.format(Number(price) || 0)}`;

// "Iphone_14 pro max" -> "iPhone 14 Pro Max"
export const formatName = (name = '') =>
  (name || '')
    .replace(/_/g, ' ')
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
    .replace(/\biphone\b/gi, 'iPhone');

export const imageUrl = (product) =>
  product?.image?.url ? `${API_URL}${product.image.url}` : null;

// Higher model numbers first, then Pro Max, Pro and the standard model.
const modelRank = ({ name }) => {
  const number = Number((name || '').match(/\d+/)?.[0]) || 0;
  const tier = /pro\s*max/i.test(name) ? 2 : /pro/i.test(name) ? 1 : 0;
  return number * 10 + tier;
};

export const sorters = {
  newest: (a, b) => modelRank(b) - modelRank(a),
  priceLow: (a, b) => a.price - b.price,
  priceHigh: (a, b) => b.price - a.price,
};

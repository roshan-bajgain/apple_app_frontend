// Online, vercel.json forwards API requests to the back end, so they go to the
// site's own address and the login cookie works in every browser.
export const API_URL =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === 'production' ? '' : 'http://localhost:3000');

/**
 * imageUrl.js — Cloudinary-aware image URL optimizer.
 * Adds ?w=800&q=auto&f=auto to Cloudinary URLs for automatic format/quality optimization.
 */

const CLOUDINARY_REGEX = /res\.cloudinary\.com/;

/**
 * Optimize a Cloudinary image URL.
 * @param {string} url — original image URL
 * @param {object} options — { width, quality, format }
 * @returns {string} — optimized URL
 */
export function optimizeImageUrl(url, { width = 800, quality = 'auto', format = 'auto' } = {}) {
  if (!url) return '';
  if (!CLOUDINARY_REGEX.test(url)) return url; // Not Cloudinary, return as-is

  try {
    // Insert transformation params into Cloudinary URL
    // Cloudinary URL structure: .../upload/v123456/image.jpg
    // Transform to: .../upload/w_800,q_auto,f_auto/v123456/image.jpg
    const transform = `w_${width},q_${quality},f_${format}`;
    return url.replace('/upload/', `/upload/${transform}/`);
  } catch {
    return url;
  }
}

/**
 * Get optimized URL for different use cases.
 */
export const imgUrl = {
  /** Job card thumbnail (small) */
  card:    (url) => optimizeImageUrl(url, { width: 400 }),
  /** Profile picture */
  avatar:  (url) => optimizeImageUrl(url, { width: 200 }),
  /** Full-width hero/banner */
  hero:    (url) => optimizeImageUrl(url, { width: 1200 }),
  /** Default (800px wide) */
  default: (url) => optimizeImageUrl(url),
};

export default optimizeImageUrl;

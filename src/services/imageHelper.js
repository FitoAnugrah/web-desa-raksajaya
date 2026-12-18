/**
 * ImageHelper Service
 * Resolve image paths and provide placeholder images
 */

export const imageHelper = {
  /**
   * Get full image URL from relative path in JSON
   * @param {string} relativePath - Path from JSON
   * @returns {string} Full path relative to public
   */
  getImageUrl(relativePath) {
    if (!relativePath || relativePath.trim() === '') {
      return this.getPlaceholder('default');
    }
    return `/images/${relativePath}`;
  },

  /**
   * Get placeholder image for missing/broken images
   * @param {string} type - Type of placeholder
   * @returns {string} Path to placeholder image
   */
  getPlaceholder(type) {
    const placeholders = {
      profile: '/images/placeholders/profile.svg',
      gallery: '/images/placeholders/gallery.svg',
      hero: '/images/placeholders/hero.svg',
      default: '/images/placeholders/default.svg'
    };
    
    return placeholders[type] || placeholders.default;
  },

  /**
   * Validate image exists (optional, for preloading)
   * @param {string} path
   * @returns {Promise<boolean>}
   */
  async validateImage(path) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = path;
    });
  }
};

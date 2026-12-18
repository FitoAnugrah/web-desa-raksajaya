/**
 * DataLoader Service
 * Centralized service for fetching and caching JSON data
 */

class DataLoader {
  constructor() {
    this.cache = new Map();
    this.basePath = '/data';
  }

  /**
   * Fetch single JSON file
   * @param {string} filename - Name of JSON file (without path)
   * @returns {Promise<any>} Parsed JSON data
   */
  async fetchData(filename) {
    // Check cache first
    if (this.cache.has(filename)) {
      return this.cache.get(filename);
    }

    try {
      const response = await fetch(`${this.basePath}/${filename}`);
      
      if (!response.ok) {
        throw new Error(
          `Failed to load ${filename}: HTTP ${response.status}`
        );
      }
      
      const data = await response.json();
      
      // Cache the data
      this.cache.set(filename, data);
      
      return data;
    } catch (error) {
      console.error(`[DataLoader] ${filename}:`, error);
      throw new Error(
        `Gagal memuat data ${filename}. Silakan refresh halaman atau hubungi administrator.`
      );
    }
  }

  /**
   * Fetch multiple JSON files in parallel
   * @param {string[]} filenames - Array of JSON filenames
   * @returns {Promise<Record<string, any>>} Object mapping filename to data
   */
  async fetchMultiple(filenames) {
    const promises = filenames.map(filename => 
      this.fetchData(filename).then(data => ({ filename, data }))
    );
    
    const results = await Promise.all(promises);
    
    return results.reduce((acc, { filename, data }) => {
      acc[filename] = data;
      return acc;
    }, {});
  }

  /**
   * Clear in-memory cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Check if data is cached
   * @param {string} filename
   * @returns {boolean}
   */
  isCached(filename) {
    return this.cache.has(filename);
  }
}

// Export singleton instance
export const dataLoader = new DataLoader();

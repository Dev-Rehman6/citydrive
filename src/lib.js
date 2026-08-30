// Library functions for the game
window.lib = {
  /**
   * Get an asset by its ID
   * @param {string} id - The asset identifier
   * @returns {object|null} The asset object or null if not found
   */
  getAsset: function(id) {
    return (typeof assets !== 'undefined' && assets[id]) ? assets[id] : null;
  },

  /**
   * Log a message to the console
   * @param {string} msg - The message to log
   */
  log: function(msg) {
    console.log('[Game]', msg);
  },

  /**
   * Determine if touch controls should be used
   * @returns {boolean} True if touch controls should be enabled
   */
  shouldUseTouchControls: function() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  /**
   * Show game parameters (placeholder for future functionality)
   */
  showGameParameters: function() {
    this.log('Game parameters display not implemented');
  }
};

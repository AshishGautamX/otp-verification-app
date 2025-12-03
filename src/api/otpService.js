const API_BASE_URL = "https://kidoz.xyz/api/publisher";
const STATIC_PARAMS = {
  service: "22",
  pub_id: "13",
  click_id: "tfdt4hy547hg8bd98eq"
};

export const otpService = {
  /**
   * Generate PIN for mobile number
   * @param {string} msisdn - Mobile number without country code
   * @returns {Promise<Object>} API response
   */
  generatePin: async (msisdn) => {
    try {
      const payload = {
        msisdn: msisdn, // Send only the mobile number without country code
        ...STATIC_PARAMS
      };

      console.log('Sending PIN generation request:', payload);

      const response = await fetch(`${API_BASE_URL}/pin-generation/`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      // Check if response is ok
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('PIN generation response:', data);
      
      return data;
    } catch (error) {
      console.error('PIN generation error:', error);
      throw new Error(error.message || "Network error during PIN generation");
    }
  },

  /**
   * Verify PIN for mobile number
   * @param {string} msisdn - Mobile number without country code
   * @param {string} pin - OTP/PIN received by user
   * @returns {Promise<Object>} API response
   */
  verifyPin: async (msisdn, pin) => {
    try {
      const payload = {
        msisdn: msisdn, // Send only the mobile number without country code
        pin: pin,
        ...STATIC_PARAMS
      };

      console.log('Sending PIN verification request:', payload);

      const response = await fetch(`${API_BASE_URL}/pin-verification/`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      // Check if response is ok
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('PIN verification response:', data);
      
      return data;
    } catch (error) {
      console.error('PIN verification error:', error);
      throw new Error(error.message || "Network error during PIN verification");
    }
  }
};
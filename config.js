// HORUS Site Configuration
// This file contains all configurable media and settings
// Update these values to change video, logo, and other images easily

const siteConfig = {
    // Background video settings
    video: {
        // Your video URL - update this with your video path
        url: "./He doesn't just ride the storm. Every flap of his wings creates it.  _Quick question for the mythology experts- Horus is the god of the sky, but what did his right and left eyes represent  _ (1).mp4",
        // Alternative options (uncomment one and update the URL):
        // url: "./videos/horus-background.mp4",
        // url: "https://example.com/path/to/video.mp4",
        
        autoplay: true,
        loop: true,
        muted: true,
        opacity: 0.35, // Video background opacity (0 to 1)
    },
    
    // Logo settings
    logo: {
        // Path to your logo image
        // You can use local files, URLs, or base64 data URLs
        url: "./44.jpg", // Local file (recommended)
        // url: "https://example.com/path/to/horus-logo.png", // Online URL
        // url: "data:image/png;base64,...", // Base64 encoded image
        
        // Logo dimensions
        width: "48px",
        height: "48px",
        // Alternative sizes:
        // width: "64px", height: "64px",  // Larger logo
        // width: "36px", height: "36px",  // Smaller logo
        
        // Logo border
        borderColor: "rgba(255, 215, 0, 0.8)", // Gold border
        borderWidth: "2px",
    },
    
    // Site branding
    branding: {
        siteName: "HORUS",
        tagline: "7,000 Years of Quality",
        primaryColor: "#e8c76b", // Gold color
    },
    
    // Featured images for products (you can update these later)
    productImages: {
        placeholder: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop&auto=format",
    }
};

// Export config (for module systems)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = siteConfig;
}

// Make config globally accessible
window.siteConfig = siteConfig;


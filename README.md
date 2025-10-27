# HORUS - Premium E-commerce Fashion Store

A stunning e-commerce website with video backgrounds, HORUS theme (7,000 Years of Quality), beautiful golden gradients, smooth animations, and full internationalization support.

![HORUS Fashion Store](https://via.placeholder.com/800x400/e8c76b/0a0f2e?text=HORUS+Fashion+Store)

## ✨ Features

### 🎬 Video Background
- **Dynamic Video Background**: HORUS-themed video with 35% opacity
- **Golden Egyptian Theme**: Golden gradients matching HORUS branding
- **Smooth Overlay Effects**: Beautiful video overlay with golden accents
- **Automatic Playback**: Looping video background with muted audio

### 🌈 Stunning Golden Design
- **HORUS Branding**: Egyptian-inspired golden color scheme
- **Glass Morphism Effects**: Modern frosted glass design elements
- **Floating Elements**: Dynamic floating animations and effects
- **Modern Typography**: Clean, elegant fonts with golden text effects

### 🛍️ Complete E-commerce Functionality
- **Product Management**: Add, remove, and manage clothing products
- **Image Upload System**: Upload images from device or use URLs
- **Multiple Image Support**: Add multiple images per product
- **Image Preview**: Real-time preview of uploaded images
- **Shopping Cart**: Full cart functionality with quantity management
- **Order Tracking**: Complete order management system with status tracking
- **Payment Integration**: Multiple payment methods (Visa, Mastercard, PayPal, Bitcoin)
- **Admin Panel**: Comprehensive admin interface for store management

### 📸 Advanced Image Management
- **Dual Upload Options**: Upload from device or enter image URLs
- **Multiple File Selection**: Select multiple images at once
- **Image Validation**: Automatic validation of image files and URLs
- **Preview System**: Real-time preview with remove functionality
- **Base64 Storage**: Images stored as base64 for offline functionality
- **Format Support**: Support for all common image formats (JPG, PNG, GIF, WebP)
- **Image Optimization**: Automatic image compression and optimization

### 🌍 Advanced Internationalization Support
- **5 Languages Supported**: English, Arabic, Spanish, French, German
- **Dynamic Language Switching**: Real-time language changes without page reload
- **RTL Support**: Complete right-to-left language support for Arabic
- **Persistent Language Selection**: Language preference saved in browser
- **Comprehensive Translation**: All UI elements, messages, and content translated
- **Cultural Adaptation**: Proper text direction, fonts, and layout for each language
- **Extensible Translation System**: Easy to add new languages

### 🎭 Interactive Animations
- **Mouse Interactions**: 3D models respond to mouse movement
- **Scroll Animations**: Smooth parallax effects based on scroll position
- **Hover Effects**: Beautiful hover animations on product cards
- **Loading Animations**: Smooth transitions and loading states

### 📱 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark Theme**: Modern dark theme with gradient accents
- **Smooth Transitions**: CSS animations and transitions throughout
- **Accessibility**: Keyboard navigation and screen reader friendly

## 🚀 Quick Start

### Prerequisites
- Modern web browser with WebGL support
- Node.js (optional, for development server)

### Installation

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser, or
3. **Run a local server** (recommended):

```bash
# Using npm
npm install
npm start

# Or using live-server
npx live-server --port=3000
```

4. **Open** your browser to `http://localhost:3000`

## 🎮 How to Use

### For Customers
1. **Browse Products**: Scroll through the 3D hero section and product grid
2. **Add to Cart**: Click "Shop Now" on any product
3. **View Cart**: Click the cart icon in the navigation
4. **Checkout**: Click "Checkout" to place an order
5. **Fill Details**: Complete the checkout form with your information
6. **Change Language**: Use the language selector on the right side

### For Administrators
1. **Access Admin Panel**: Click the gear icon in the navigation
2. **Manage Products**: Add new products or remove existing ones
3. **Upload Images**: 
   - Choose "Image URL" to enter image links
   - Choose "Upload from Device" to select files from your computer
   - Select multiple images for a single product
   - Preview images before adding the product
4. **View Orders**: Track all customer orders and their status
5. **Configure Payments**: Set up payment methods
6. **Data Persistence**: All data automatically saved to browser localStorage
7. **Backend Ready**: Complete backend functionality with localStorage integration

### Language Features
1. **Change Language**: Use the language selector in the top-right corner
2. **Supported Languages**: 
   - 🇺🇸 English (Default)
   - 🇸🇦 Arabic (RTL Support)
   - 🇪🇸 Spanish
   - 🇫🇷 French
   - 🇩🇪 German
3. **Automatic Saving**: Your language preference is automatically saved
4. **RTL Support**: Arabic text displays right-to-left with proper layout
5. **Real-time Translation**: All content updates immediately when language changes

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Interactive functionality and 3D scene management
- **Three.js**: 3D graphics and WebGL rendering
- **Font Awesome**: Icons and visual elements

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance
- Optimized 3D rendering for smooth 60fps animations
- Lazy loading for images and content
- Efficient memory management for 3D objects
- Responsive design for all device sizes

## 📁 Project Structure

```
horus-fashion-store/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and golden theme
├── script.js           # JavaScript functionality and backend
├── config.js           # Configuration for media and settings
├── package.json        # Project dependencies
├── start.bat           # Windows startup script
├── images/             # Images folder
│   └── horus-logo.jpg  # HORUS logo
├── videos/             # Videos folder
│   └── horus-background.mp4  # Background video
├── .gitignore          # Git ignore file
└── README.md          # This file
```

## 🎨 Customization

### Adding New Products
1. Open the admin panel
2. Fill in the product form
3. Click "Add Product"

### Adding New Languages
1. **Edit the `translations` object** in `script.js`:
   ```javascript
   const translations = {
       // ... existing languages
       your_language_code: {
           home: "Your Translation",
           products: "Your Translation",
           // ... add all required keys
       }
   };
   ```

2. **Add message translations** in `messageTranslations` object:
   ```javascript
   const messageTranslations = {
       // ... existing languages
       your_language_code: {
           productAdded: "Your Translation",
           // ... add all required keys
       }
   };
   ```

3. **Add language option** to the HTML select element:
   ```html
   <option value="your_language_code">Your Language Name</option>
   ```

4. **Add RTL support** if needed:
   ```javascript
   if (language === 'your_rtl_language') {
       document.documentElement.setAttribute('dir', 'rtl');
   }
   ```

### Modifying 3D Scene
Edit the `createFloatingClothing()` and `createModelDisplay()` functions in `script.js` to:
- Change 3D model shapes
- Modify colors and materials
- Adjust animation parameters
- Add new interactive elements

### Styling Changes
Modify `styles.css` to:
- Change color schemes and gradients
- Adjust animations
- Modify layout and spacing
- Add new visual effects

## 🔧 Advanced Features

### 3D Scene Customization
- **Dual 3D Viewports**: Separate scenes for products and models
- **Camera Controls**: Orbit controls for 3D navigation
- **Lighting System**: Adjustable ambient and directional lighting
- **Material Properties**: Customizable 3D object materials
- **Animation Loops**: Smooth floating and rotation animations

### E-commerce Features
- **Cart Persistence**: Cart data persists during session
- **Order Management**: Complete order lifecycle management
- **Payment Processing**: Ready for payment gateway integration
- **Inventory Tracking**: Product quantity management

### Internationalization Features
- **Dynamic Translation**: Real-time language switching
- **RTL Support**: Right-to-left language support
- **Extensible System**: Easy to add new languages
- **Context-Aware**: Different translations for different contexts

## 🌟 Future Enhancements

- [ ] Real 3D clothing models (GLTF/GLB support)
- [ ] Virtual try-on functionality
- [ ] Advanced filtering and search
- [ ] User accounts and profiles
- [ ] Real payment gateway integration
- [ ] Mobile app version
- [ ] AR/VR support
- [ ] AI-powered recommendations
- [ ] Social media integration

## 📞 Support

For support or questions about the Dezel 3D Fashion Store:
- Create an issue in the repository
- Contact: support@dezel-fashion.com

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Dezel** - Where Fashion Meets Technology in 3D ✨

*Experience the future of online shopping with our stunning 3D interface and global reach.*

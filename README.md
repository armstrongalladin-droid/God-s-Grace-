# God's Grace Store

A modern, responsive e-commerce website for a neighborhood store selling groceries, beverages, snacks, and household essentials.

## Project Structure

```
God's Grace store/
├── index.html              # Homepage with hero section and featured products
├── products.html           # Product catalog with filtering and search
├── about.html             # About page with store information and team
├── contacts.html           # Contact page with form and store details
├── styles/
│   ├── main.css           # Main styles and layout
│   ├── components.css    # Reusable UI components
│   └── responsive.css    # Mobile and tablet responsive styles
├── assets/
│   ├── scripts/
│   │   ├── main.js       # Core functionality and store management
│   │   └── animations.js # Smooth animations and transitions
│   ├── images/
│   │   ├── products/     # Product placeholder images
│   │   └── icons/       # Icon files
│   └── fonts/           # Custom fonts (if needed)
└── README.md             # This file
```

## Features

### 🛍️ E-commerce Functionality
- **Product Catalog**: Browse products by category (Groceries, Beverages, Snacks, Household)
- **Shopping Cart**: Add/remove items, update quantities, view total
- **Search**: Real-time product search functionality
- **Filtering**: Filter products by category and sort by price/name/rating
- **Product Badges**: New, Popular, and Sale indicators

### 🎨 Modern Design
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with smooth animations
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Accessibility**: Semantic HTML5 structure with proper ARIA labels

### ⚡ Interactive Features
- **Dynamic Cart**: Real-time cart updates with localStorage persistence
- **Form Validation**: Client-side validation for contact and newsletter forms
- **Smooth Scrolling**: Animated navigation between sections
- **Toast Notifications**: User-friendly feedback messages
- **Loading States**: Professional loading animations

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Touch-Friendly**: Large tap targets and intuitive gestures
- **Flexible Grid**: Adaptive layouts for all screen sizes
- **Performance**: Optimized images and minimal JavaScript

## Technologies Used

### Frontend
- **HTML5**: Semantic markup with proper structure
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)**: Modern JavaScript with classes and modules
- **Font Awesome**: Icon library for UI elements

### Design System
- **CSS Variables**: Consistent color scheme and theming
- **Component-Based**: Modular, reusable CSS components
- **Responsive Grid**: Flexible layout system
- **Smooth Animations**: CSS transitions and JavaScript animations

## Getting Started

1. **Clone or download** the project files
2. **Open `index.html`** in your web browser
3. **Navigate** through the different pages using the navigation menu

## Pages Overview

### 🏠 Homepage (`index.html`)
- Hero section with call-to-action buttons
- Featured products showcase
- Store features and statistics
- Customer testimonials
- Newsletter subscription

### 🛍️ Products (`products.html`)
- Full product catalog with 12+ products
- Category filtering (Groceries, Beverages, Snacks, Household)
- Search functionality
- Sorting options (Price, Name, Rating)
- Pagination
- Product cards with ratings and quick-add to cart

### 📖 About (`about.html`)
- Store story and mission
- Core values and principles
- Team member profiles
- Company history and achievements

### 📞 Contact (`contacts.html`)
- Contact form with validation
- Store information (address, phone, hours)
- Interactive map placeholder
- FAQ section with accordion
- Multiple contact methods

## Shopping Cart Features

- **Add to Cart**: Click any product's "Add to Cart" button
- **View Cart**: Click the cart button in the navigation
- **Update Quantities**: Increase/decrease item quantities in cart modal
- **Remove Items**: Remove individual items from cart
- **Clear Cart**: Empty the entire cart at once
- **Checkout**: Simulated checkout process with confirmation
- **Persistence**: Cart data saved in localStorage

## Customization

### 🎨 Colors & Theming
Edit the CSS variables in `styles/main.css`:

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #e74c3c;
    --accent-color: #f39c12;
    /* ... more variables */
}
```

### 📦 Adding Products
Update the `products` array in `assets/scripts/main.js`:

```javascript
{
    id: 13,
    name: "New Product",
    price: 29.99,
    category: "groceries",
    image: "path/to/image.jpg",
    description: "Product description",
    badge: "new",
    rating: 4.5
}
```

### 🖼️ Images
Replace placeholder images with actual product photos:
- Product images: `assets/images/products/`
- Store images: Update image URLs in HTML files
- Icons: `assets/images/icons/`

## Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- **Lazy Loading**: Images load as needed
- **Optimized Animations**: GPU-accelerated CSS transforms
- **Minimal JavaScript**: Efficient, vanilla JS implementation
- **Responsive Images**: Properly sized images for all devices
- **CSS Optimization**: Organized, non-redundant stylesheets

## Future Enhancements

- [ ] Backend integration with real database
- [ ] User authentication and accounts
- [ ] Payment processing integration
- [ ] Real inventory management
- [ ] Advanced search with filters
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Multi-language support

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

---

**God's Grace Store** - Quality Products, Exceptional Service 🛍️✨

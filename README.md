# E-Commerce Application

A modern, responsive e-commerce web application built with React, Redux Toolkit, and Vite. This project demonstrates a full-featured online store with product browsing, shopping cart functionality, and checkout process.

## Features

- **Product Catalog**: Browse products with images, descriptions, and pricing
- **Shopping Cart**: Add/remove items, update quantities, persistent cart state
- **Product Details**: Detailed view of individual products
- **Checkout Process**: Complete order form with shipping and payment information
- **Responsive Design**: Mobile-first design using Tailwind CSS
- **State Management**: Redux Toolkit for predictable state management
- **API Integration**: Fetches product data from Fake Store API

## Tech Stack

- **Frontend**: React 19
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint
- **Deployment**: GitHub Pages (via gh-pages)

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd e-commerce
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run deploy` - Deploy to GitHub Pages

## API Documentation

This application uses the [Fake Store API](https://fakestoreapi.com/) for product data.

### Endpoints Used

- **GET /products** - Retrieves all products
  - Response: Array of product objects with id, title, price, description, category, image, rating

### Product Object Structure

```json
{
  "id": 1,
  "title": "Product Title",
  "price": 29.99,
  "description": "Product description...",
  "category": "electronics",
  "image": "https://fakestoreapi.com/img/product-image.jpg",
  "rating": {
    "rate": 4.5,
    "count": 120
  }
}
```

## Design Decisions

### Architecture

- **Component Structure**: Organized components by feature (pages, components, hooks, store)
- **State Management**: Redux Toolkit for global state, local state for forms
- **Routing**: React Router for client-side navigation
- **Styling**: Utility-first CSS with Tailwind for rapid development

### Key Decisions

1. **Redux Toolkit over plain Redux**: Simplified state management with less boilerplate
2. **Axios over Fetch**: Better error handling and request/response interceptors
3. **Tailwind CSS**: Rapid prototyping and consistent design system
4. **Vite over Create React App**: Faster development builds and better performance
5. **Fake Store API**: Quick setup for demo purposes, easily replaceable with real API

### File Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Page-level components
├── store/         # Redux store and slices
├── styles/        # Global styles and SCSS
├── utils/         # Utility functions
└── assets/        # Static assets
```

### Responsive Design

- Mobile-first approach with breakpoints for tablet and desktop
- Grid layouts for product listings
- Flexible forms that adapt to screen size

### Performance Considerations

- Lazy loading of components (not implemented yet, but planned)
- Optimized images from API
- Minimal bundle size with Vite's tree shaking

## Testing

Run tests with:

```bash
npm test
```

Current test coverage includes:

- ProductCard component rendering
- Add to cart functionality

## Deployment

The application is configured for deployment to GitHub Pages:

1. Build the project: `npm run build`
2. Deploy: `npm run deploy`

The deployment script automatically builds and pushes to the `gh-pages` branch.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is for educational purposes and is not licensed for commercial use.

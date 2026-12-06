# FIGURE — Fashion Store

A responsive fashion-commerce storefront concept built with React and Vite. The project focuses on editorial art direction, clear product discovery, and a calm shopping experience across desktop and mobile.

## Features

- Responsive editorial homepage and category collections
- Product search, category navigation, filtering, and sorting
- Product quick-view modal with size selection
- Wishlist saved in React state
- Shopping bag with quantity controls and subtotal
- Newsletter signup interaction (demo only)
- Accessible labels, semantic sections, and keyboard focus states

## Tech stack

- React 18
- Vite
- JavaScript
- CSS
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Notes

This is a frontend portfolio project. Product data is local and the cart/wishlist are held in client-side state, so they reset on refresh. Checkout, authentication, inventory, and newsletter delivery are intentionally demo interactions and need backend/payment integrations for production use.

Product and editorial photography is loaded from Unsplash URLs and therefore requires an internet connection.

## Project structure

```text
src/
  components/   Header, product card, product modal
  context/      Store state for bag and wishlist
  data/         Sample product catalogue
  pages/        Shopping bag page
  App.jsx       Page composition and collection interactions
  main.jsx      React entry point
  styles.css    Responsive visual system
```

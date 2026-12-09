# FIGURE — Fashion Store

[![Build check](https://github.com/shreya-karna/Figure-fashion-store/actions/workflows/ci.yml/badge.svg)](https://github.com/shreya-karna/Figure-fashion-store/actions/workflows/ci.yml)

A responsive fashion-commerce storefront concept built with React and Vite. The project focuses on editorial art direction, clear product discovery, and a calm shopping experience across desktop and mobile.

## Features

- Responsive editorial homepage and category collections
- Product search, category navigation, filtering, and sorting
- Product quick-view modal with size selection
- Wishlist saved between visits with browser storage
- Shopping bag with size-aware items, quantity controls, subtotal, and browser persistence
- Newsletter signup confirmation (demo only)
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

This is a frontend portfolio project. Product data is local. The bag and wishlist are saved in the browser with local storage, so they persist on the same browser but are not synced between devices. Checkout, authentication, inventory, and newsletter delivery are intentionally demo interactions and need backend/payment integrations for production use.

Product and editorial photography is loaded from Unsplash URLs and therefore requires an internet connection.

## Automated checks

GitHub Actions runs `npm install` and `npm run build` on pushes and pull requests targeting the main branch.

## Current scope

- Product variants are represented by the selected size in the shopping bag.
- Newsletter signup displays an on-page confirmation; no email is collected or sent to a service.
- Checkout is a placeholder and does not process payments.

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

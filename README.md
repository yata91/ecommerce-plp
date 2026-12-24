# Ecommerce Product Listing Page

A responsive product listing application built with Next.js, React, TypeScript, and Tailwind CSS. Products and categories are loaded from the [Fake Store API](https://fakestoreapi.com/docs).

## Features

- Responsive product grid across mobile, tablet, and desktop layouts
- Category filtering with apply and clear actions
- Infinite scrolling with duplicate-product protection
- Configuration-driven rich content, such as promotional banners
- Loading skeleton, empty result, and error states
- Accessible buttons and live result information
- Reusable product, grid, filter, and catalog components

## Requirements

- Node.js 24 or newer
- npm 11 or newer

Using Node.js 24 is recommended because the project dependencies and validation scripts were tested with it.

## Setup

1. Clone or download the repository.
2. Open the project directory:

```bash
cd ecommerce-plp
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000).

No environment variables or API keys are required.

## Available scripts

```bash
npm run dev     # Start the Next.js development server
npm run lint    # Run ESLint
npm run build   # Create an optimized production build
npm run start   # Start the production server
```

Run `npm run lint` and `npm run build` before submitting changes.

## Project structure

```text
app/                          # Next.js routes and layout
components/products/          # Reusable product, filter, grid, and state UI
hooks/                        # Catalog, cart, scrolling, and viewport hooks
lib/catalog/                  # API access, types, configuration, and grid config
```

The data flow is:

```text
Fake Store API
  -> lib/catalog/api.ts
  -> useCatalog hook
  -> category filtering and local pagination
  -> reusable product grid components
```

Grid rich-component placements can be changed in `lib/catalog/gridConfig.ts`. Rich component implementations are registered in `components/products/gridRichComponents.ts`.

## AI tools

This project was developed with the assistance of GitHub Copilot in VS Code. Copilot assisted with code generation, architecture, debugging, accessibility improvements, and validation. The project itself does not run an AI model or make AI API calls at runtime.

Example development tasks supported through AI assistance include:

- Creating the catalog API service and TypeScript models
- Separating UI components and custom hooks
- Implementing category filtering and infinite scrolling
- Creating loading, empty, and error states
- Reviewing lint and build diagnostics

## Current limitations

- The Fake Store API is an external demo service and may be unavailable or change its response.
- Product and category data is fetched on the client and stored only in component memory.
- Filtering and infinite scrolling operate locally over the fetched product collection.
- Product prices, ratings, and inventory are sample API data.
- Add to Cart updates an in-memory count only; there is no cart backend or persistence.
- Cart data is reset when the page reloads.
- There is no authentication, checkout, order history, or real inventory management.
- Error details are deliberately concise to avoid exposing internal implementation details.
- The implementation is intended as a front-end product listing demonstration.

## Testing the UI states

Use browser developer tools to test application states:

- **Loading:** throttle network requests or add a slow Fake Store API response.
- **Error:** block requests to `fakestoreapi.com`, reload, and then retry.
- **Empty:** category filtering can be temporarily forced to return no results for visual testing.

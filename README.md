# ShopZone - Product Listing & Detail Application

A responsive, high-performance eCommerce product listing and detail application built with React 19, Vite, and Tailwind CSS. It consumes the DummyJSON API to display products, handle complex multi-faceted filtering, and provide detailed product views.

## 🚀 Setup Instructions

1. **Clone the repository** (if applicable) and navigate to the project directory.
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 Assumptions Made

- **API Stability:** The `DummyJSON` API will remain publicly available and its response schema (e.g., `products`, `brand`, `price`, `category`) remains consistent.
- **Client-Side Processing:** Because the DummyJSON API limits query capabilities for complex multi-faceted filtering (e.g., combining a specific brand, price range, and a text query simultaneously), we pull a large batch of products initially and perform the complex filtering and pagination on the client side.
- **Public Access:** The application does not require authentication or user sessions for the primary product viewing flows.

## 🏗️ Architectural Decisions

- **React Context over Redux:** The project was initially scaffolded with Redux Toolkit. However, to reduce boilerplate and prevent over-engineering for an app of this size, global state management was refactored entirely to **React Context API** coupled with `useReducer`. This provides a clean, predictable, and native way to handle global data (like the search query and active filters) without pulling in external monolithic libraries.
- **Custom Data Fetching Hooks:** Implemented a robust `useFetch` custom hook to abstract away asynchronous API logic. This encapsulates `loading`, `error`, and `success` states, significantly cleaning up the view components and preventing memory leaks using unmount safety checks (`isMounted`).
- **Separation of Concerns:** Component bloat was reduced by extracting heavy algorithms—such as the multi-faceted `filterProducts` logic—into pure helper functions outside of the component body.
- **Performance Optimizations:** 
  - Extensively utilized `React.memo` on heavy or deeply-nested child components (`ProductCard`, `Filters`, `Pagination`) to prevent costly cascading re-renders when parent-level state updates rapidly (e.g., during live typing in the search bar).
  - Used `useMemo` for derived states (like extracting unique brands or compiling the filtered product list) so the calculations only run when their direct dependencies change.
- **Styling:** Utilized **Tailwind CSS** to build a highly responsive, modern UI with a mobile-first approach (including an animated slide-over drawer for mobile filters).

## 🔮 Improvements If Given More Time

1. **Server-Side Pagination & Filtering:** Instead of downloading 100+ items and filtering them locally, implementing a backend that accepts multi-faceted query strings would vastly reduce the initial payload size and improve the Time-To-Interactive (TTI).
2. **Virtualization:** For very large product lists, implement DOM virtualization using a library like `react-window` or `react-virtualized` to prevent the browser from lagging when rendering hundreds of product cards.
3. **Comprehensive Testing:** Add unit testing (using Jest/Vitest) specifically targeting the pure reducer functions and the complex `filterProducts` helper, alongside E2E testing (Cypress or Playwright) for the critical user journeys (searching -> filtering -> viewing detail).
4. **Enhanced Accessibility (a11y):** Implement stricter ARIA labels, focus trapping for the mobile filter drawer, and comprehensive keyboard navigation to ensure the application is usable by everyone.
5. **Robust Error Boundaries:** Implement React Error Boundaries to catch unhandled JavaScript exceptions in the component tree and display a fallback UI rather than crashing the entire page.

# Management Panel - Frontend Case Study

A comprehensive management panel application for managing products and users, built with React, TypeScript, Vite, and Ant Design.

### Products Management
- **Product Listing**: View all products with search and category filtering
- **Product Details**: View detailed information about each product
- **Add Product**: Create new products with form validation
- **Edit Product**: Update existing product information
- **Delete Product**: Remove products with confirmation
- **Favorites**: Add/remove/list products to/from favorites (Redux state management)

### Users Management
- **User Listing**: View all users in a table format
- **User Details**: View detailed user information
- **Edit User**: Update user profile information
- **Delete User**: Remove users with confirmation

## Technology Stack

- **React 19** with **TypeScript** - Modern UI library with type safety
- **Vite** - Fast build tool and development server
- **TanStack React Query** - Powerful data synchronization and caching
- **React Router** - Declarative routing for React
- **Ant Design** - Enterprise-class UI design language
- **Redux Toolkit** - State management for favorites
- **Axios** - HTTP client for API requests (GET, POST, PUT, DELETE)
- **LocalStorage** - Mock API persistence

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.tsx       # Main layout with navigation
│   └── UserEditForm.tsx # User edit form component
├── config/              # Configuration files
│   └── theme.ts         # Ant Design theme configuration
├── hooks/               # Custom React hooks
│   ├── useProducts.ts   # Product-related React Query hooks
│   └── useUsers.ts      # User-related React Query hooks
├── pages/               # Page components
│   ├── ProductsPage.tsx
│   ├── ProductDetailPage.tsx
│   ├── ProductAddPage.tsx
│   ├── ProductEditPage.tsx
│   ├── UsersPage.tsx
│   └── UserDetailPage.tsx
├── services/            # API services
│   ├── api.ts           # Axios instance configuration
│   └── mockApi.ts       # Mock API implementation using Axios patterns
├── store/               # Redux store
│   ├── store.ts         # Store configuration
│   ├── favoritesSlice.ts # Favorites slice
│   └── hooks.ts         # Typed Redux hooks
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx              # Main app component with routing
└── main.tsx             # Application entry point
```

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn


## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint


## Key Implementation Details

### Custom Theme Configuration
- Custom Ant Design token structure
- Consistent design system across all components
- Responsive breakpoints and spacing

### Performance Optimizations
- React Query caching reduces unnecessary API calls
- Memoized category lists
- Optimized re-renders with proper React patterns
- Lazy loading and code splitting ready

### Responsive Design
- Mobile-first approach
- Responsive grid layouts
- Adaptive navigation menu
- Touch-friendly interactions


## 📄 License

This project is created for a case study evaluation.

---

**Built with ❤️ using React, TypeScript, and Ant Design**

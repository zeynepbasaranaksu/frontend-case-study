
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, Spin } from 'antd';
import { Provider } from 'react-redux';
import Layout from './components/Layout';
import { store } from './store/store';
import { themeConfig } from './config/theme';

// Lazy load pages for code splitting and better performance
const ProductsPage = lazy(() => import('./pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const ProductAddPage = lazy(() => import('./pages/ProductAddPage'));
const ProductEditPage = lazy(() => import('./pages/ProductEditPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const UsersPage = lazy(() => import('./pages/UsersPage'));
const UserDetailPage = lazy(() => import('./pages/UserDetailPage'));

// Create a client for React Query with performance optimizations
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes - data is considered fresh for 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes - cache garbage collection time (formerly cacheTime)
    },
  },
});

// Loading component for Suspense
const PageLoader = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <Spin size="large" />
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider theme={themeConfig}>
          <BrowserRouter>
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<Navigate to="/products" replace />} />
                  <Route path="/products" element={<ProductsPage />} />
                  <Route path="/products/add" element={<ProductAddPage />} />
                  <Route path="/products/edit/:id" element={<ProductEditPage />} />
                  <Route path="/products/:id" element={<ProductDetailPage />} />
                  <Route path="/favorites" element={<FavoritesPage />} />
                  <Route path="/users" element={<UsersPage />} />
                  <Route path="/users/:id" element={<UserDetailPage />} />
                  <Route path="*" element={<Navigate to="/products" replace />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </ConfigProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;

/**
 * Products listing page with search and filter
 */

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, Select, Row, Col, Space, Typography, Empty, message, Spin } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useProducts } from '../hooks/useProducts';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/favoritesSlice';
import ProductCard from '../components/ProductCard';

const { Search } = Input;
const { Title } = Typography;

const ProductsPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const favoriteIds = useAppSelector((state) => state.favorites.productIds);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce search term - wait 500ms after user stops typing
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    // Set new timer
    debounceTimerRef.current = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    // Cleanup on unmount or when searchTerm changes
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchTerm]);

  // Use debounced search term for actual query
  const { data: products = [], isLoading } = useProducts(debouncedSearchTerm, selectedCategory);

  // Get unique categories from products
  const categories = useMemo(() => {
    const allProducts = products;
    const uniqueCategories = Array.from(new Set(allProducts.map((p) => p.category)));
    return uniqueCategories;
  }, [products]);

  const handleProductClick = useCallback((id: string) => {
    navigate(`/products/${id}`);
  }, [navigate]);

  const handleToggleFavorite = useCallback((e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    const isFavorite = favoriteIds.includes(productId);
    dispatch(toggleFavorite(productId));
    message.success(isFavorite ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi');
  }, [favoriteIds, dispatch]);

  return (
    <div>
      <Title level={2}>Ürünler</Title>
      
      <Space direction="vertical" size="large" style={{ width: '100%', marginBottom: 24 }}>
        <Row gutter={16}>
          <Col xs={24} sm={12} md={12}>
            <Search
              placeholder="Ürün ara..."
              allowClear
              enterButton={<SearchOutlined />}
              size="large"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={12} md={12}>
            <Select
              placeholder="Kategoriye göre filtrele"
              allowClear
              size="large"
              style={{ width: '100%' }}
              value={selectedCategory}
              onChange={setSelectedCategory}
            >
              {categories.map((category) => (
                <Select.Option key={category} value={category}>
                  {category}
                </Select.Option>
              ))}
            </Select>
          </Col>
        </Row>
      </Space>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin size="large" />
        </div>
      ) : products.length === 0 ? (
        <Empty description="Ürün bulunamadı" />
      ) : (
        <Row gutter={[16, 16]}>
          {products.map((product) => {
            const isFavorite = favoriteIds.includes(product.id);
            return (
              <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
                <ProductCard
                  product={product}
                  isFavorite={isFavorite}
                  onToggleFavorite={handleToggleFavorite}
                  onClick={handleProductClick}
                />
              </Col>
            );
          })}
        </Row>
      )}
    </div>
  );
};

export default ProductsPage;


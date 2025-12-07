/**
 * Favorites page - displays all favorite products
 */

import { useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Button, Typography, Empty, message, Spin } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { getProducts } from '../services/mockApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/favoritesSlice';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const { Title, Text } = Typography;

const FavoritesPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.favorites.productIds);

  // Fetch all products to filter favorites
  const { data: allProducts = [], isLoading } = useQuery({
    queryKey: ['products', 'all'],
    queryFn: getProducts,
  });

  // Memoize filtered products to avoid unnecessary recalculations
  const favoriteProducts = useMemo(() => {
    return allProducts.filter((product: Product) =>
      favoriteIds.includes(product.id)
    );
  }, [allProducts, favoriteIds]);

  const handleProductClick = useCallback((id: string) => {
    navigate(`/products/${id}`);
  }, [navigate]);

  const handleToggleFavorite = useCallback((e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    const isFavorite = favoriteIds.includes(productId);
    dispatch(toggleFavorite(productId));
    message.success(isFavorite ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi');
  }, [favoriteIds, dispatch]);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div>
      <Title level={2}>
        <HeartFilled style={{ color: '#ff4d4f', marginRight: 8 }} />
        Favorilerim
      </Title>

      {favoriteProducts.length === 0 ? (
        <Empty
          description="Henüz favori ürününüz yok"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => navigate('/products')}>
            Ürünlere Göz At
          </Button>
        </Empty>
      ) : (
        <>
          <Text type="secondary" style={{ marginBottom: 24, display: 'block' }}>
            Favorilerde {favoriteProducts.length} {favoriteProducts.length === 1 ? 'ürün' : 'ürün'} var
          </Text>
          <Row gutter={[16, 16]}>
            {favoriteProducts.map((product: Product) => {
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
        </>
      )}
    </div>
  );
};

export default FavoritesPage;


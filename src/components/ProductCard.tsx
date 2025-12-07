/**
 * Product Card component - Memoized for performance
 */

import React from 'react';
import { Card, Button, Typography } from 'antd';
import { HeartOutlined, HeartFilled } from '@ant-design/icons';
import { Product } from '../types';

const { Text } = Typography;
const { Meta } = Card;

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, productId: string) => void;
  onClick: (id: string) => void;
}

const ProductCard: React.FC<ProductCardProps> = React.memo(({ 
  product, 
  isFavorite, 
  onToggleFavorite, 
  onClick 
}) => {
  return (
    <Card
      hoverable
      actions={[
        <Button
          key="favorite"
          type="text"
          icon={isFavorite ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
          onClick={(e) => onToggleFavorite(e, product.id)}
        />,
      ]}
      onClick={() => onClick(product.id)}
      style={{ height: '100%' }}
    >
      <Meta
        title={product.name}
        description={
          <div>
            <Text strong style={{ color: '#1890ff', fontSize: '16px' }}>
              ₺{product.price.toFixed(2)}
            </Text>
            <br />
            <Text type="secondary" ellipsis>
              {product.description}
            </Text>
            <br />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {product.category}
            </Text>
          </div>
        }
      />
    </Card>
  );
}, (prevProps, nextProps) => {
  // Custom comparison function for better memoization
  return (
    prevProps.product.id === nextProps.product.id &&
    prevProps.isFavorite === nextProps.isFavorite &&
    prevProps.product.name === nextProps.product.name &&
    prevProps.product.price === nextProps.product.price &&
    prevProps.product.description === nextProps.product.description &&
    prevProps.product.category === nextProps.product.category
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;


/**
 * Product detail page with favorite button and delete functionality
 */

import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Space, Typography, Popconfirm, message, Spin, Row, Col } from 'antd';
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useProduct, useDeleteProduct } from '../hooks/useProducts';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleFavorite } from '../store/favoritesSlice';

const { Title, Text, Paragraph } = Typography;

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const favoriteIds = useAppSelector((state) => state.favorites.productIds);

  const { data: product, isLoading } = useProduct(id || '');
  const deleteProductMutation = useDeleteProduct();

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div>
        <Title level={2}>Ürün bulunamadı</Title>
        <Button onClick={() => navigate('/products')}>Ürünlere Dön</Button>
      </div>
    );
  }

  const isFavorite = favoriteIds.includes(product.id);

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite(product.id));
    message.success(isFavorite ? 'Favorilerden çıkarıldı' : 'Favorilere eklendi');
  };

  const handleDelete = async () => {
    try {
      await deleteProductMutation.mutateAsync(product.id);
      message.success('Ürün başarıyla silindi');
      navigate('/products');
    } catch (error) {
      message.error('Ürün silinirken hata oluştu');
    }
  };

  const handleEdit = () => {
    navigate(`/products/edit/${product.id}`);
  };

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/products')}
        style={{ marginBottom: 16 }}
      >
        Ürünlere Dön
      </Button>

      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Row gutter={24}>
            <Col xs={24}>
              <Title level={2}>{product.name}</Title>
              <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                <div>
                  <Text strong style={{ fontSize: '24px', color: '#1890ff' }}>
                    ₺{product.price.toFixed(2)}
                  </Text>
                </div>
                <div>
                  <Text type="secondary">Kategori: </Text>
                  <Text strong>{product.category}</Text>
                </div>
                <Paragraph>{product.description}</Paragraph>
                <Space>
                  <Button
                    type="primary"
                    icon={isFavorite ? <HeartFilled /> : <HeartOutlined />}
                    onClick={handleToggleFavorite}
                    danger={isFavorite}
                  >
                    {isFavorite ? 'Favorilerden Çıkar' : 'Favorilere Ekle'}
                  </Button>
                  <Button icon={<EditOutlined />} onClick={handleEdit}>
                    Düzenle
                  </Button>
                  <Popconfirm
                    title="Ürünü Sil"
                    description="Bu ürünü silmek istediğinizden emin misiniz?"
                    onConfirm={handleDelete}
                    okText="Evet"
                    cancelText="Hayır"
                    okButtonProps={{ danger: true }}
                  >
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      loading={deleteProductMutation.isPending}
                    >
                      Sil
                    </Button>
                  </Popconfirm>
                </Space>
              </Space>
            </Col>
          </Row>
        </Space>
      </Card>
    </div>
  );
};

export default ProductDetailPage;


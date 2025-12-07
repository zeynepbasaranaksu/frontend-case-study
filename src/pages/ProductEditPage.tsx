/**
 * Product edit page
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, InputNumber, Select, Button, Card, Typography, message, Spin, Space } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useProduct, useUpdateProduct } from '../hooks/useProducts';
import { ProductFormData } from '../types';

const { Title } = Typography;
const { TextArea } = Input;

const ProductEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const { data: product, isLoading } = useProduct(id || '');
  const updateProductMutation = useUpdateProduct();

  const categories = [
    'Elektronik',
    'Mobilya',
    'Ev Aletleri',
    'Spor',
    'Giyim',
    'Kitap',
    'Diğer',
  ];

  React.useEffect(() => {
    if (product) {
      form.setFieldsValue({
        name: product.name,
        price: product.price,
        description: product.description,
        category: product.category,
      });
    }
  }, [product, form]);

  const onFinish = async (values: ProductFormData) => {
    if (!id) return;
    
    try {
      await updateProductMutation.mutateAsync({ id, data: values });
      message.success('Ürün başarıyla güncellendi');
      navigate(`/products/${id}`);
    } catch (error) {
      message.error('Ürün güncellenirken hata oluştu');
    }
  };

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

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate(`/products/${id}`)}
        style={{ marginBottom: 16 }}
      >
        Ürüne Dön
      </Button>

      <Card>
        <Title level={2}>Ürünü Düzenle</Title>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Ürün Adı"
            name="name"
            rules={[{ required: true, message: 'Lütfen ürün adını girin' }]}
          >
            <Input placeholder="Ürün adını girin" size="large" />
          </Form.Item>

          <Form.Item
            label="Fiyat"
            name="price"
            rules={[
              { required: true, message: 'Lütfen fiyatı girin' },
              { type: 'number', min: 0, message: 'Fiyat pozitif olmalıdır' },
            ]}
          >
            <InputNumber
              placeholder="Fiyatı girin"
              size="large"
              style={{ width: '100%' }}
              prefix="₺"
              min={0}
              step={0.01}
            />
          </Form.Item>

          <Form.Item
            label="Açıklama"
            name="description"
            rules={[{ required: true, message: 'Lütfen açıklama girin' }]}
          >
            <TextArea
              rows={4}
              placeholder="Ürün açıklamasını girin"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Kategori"
            name="category"
            rules={[{ required: true, message: 'Lütfen kategori seçin' }]}
          >
            <Select placeholder="Kategori seçin" size="large">
              {categories.map((category) => (
                <Select.Option key={category} value={category}>
                  {category}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" size="large" loading={updateProductMutation.isPending}>
                Ürünü Güncelle
              </Button>
              <Button size="large" onClick={() => navigate(`/products/${id}`)}>
                İptal
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ProductEditPage;


/**
 * Product add page with form
 */

import { useNavigate } from 'react-router-dom';
import { Form, Input, InputNumber, Select, Button, Card, Typography, message, Space } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useCreateProduct } from '../hooks/useProducts';
import { ProductFormData } from '../types';

const { Title } = Typography;
const { TextArea } = Input;

const ProductAddPage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const createProductMutation = useCreateProduct();

  const categories = [
    'Elektronik',
    'Mobilya',
    'Ev Aletleri',
    'Spor',
    'Giyim',
    'Kitap',
    'Diğer',
  ];

  const onFinish = async (values: ProductFormData) => {
    try {
      await createProductMutation.mutateAsync(values);
      message.success('Ürün başarıyla oluşturuldu');
      form.resetFields();
      navigate('/products');
    } catch (error) {
      message.error('Ürün oluşturulurken hata oluştu');
    }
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
        <Title level={2}>Yeni Ürün Ekle</Title>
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
              <Button type="primary" htmlType="submit" size="large" loading={createProductMutation.isPending}>
                Ürün Oluştur
              </Button>
              <Button size="large" onClick={() => navigate('/products')}>
                İptal
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default ProductAddPage;


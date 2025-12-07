/**
 * User edit form component
 */

import { useEffect } from 'react';
import { Form, Input, Button, Card, Typography, Space, Spin } from 'antd';
import { useUser, useUpdateUser } from '../hooks/useUsers';
import { UserFormData } from '../types';

const { Title } = Typography;

interface UserEditFormProps {
  userId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

const UserEditForm: React.FC<UserEditFormProps> = ({ userId, onSuccess, onCancel }) => {
  const [form] = Form.useForm();
  const { data: user, isLoading } = useUser(userId);
  const updateUserMutation = useUpdateUser();

  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user, form]);

  const onFinish = async (values: UserFormData) => {
    try {
      await updateUserMutation.mutateAsync({ id: userId, data: values });
      onSuccess();
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Card>
      <Title level={2}>Kullanıcıyı Düzenle</Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          label="Ad"
          name="name"
          rules={[{ required: true, message: 'Lütfen ad girin' }]}
        >
          <Input placeholder="Adı girin" size="large" />
        </Form.Item>

        <Form.Item
          label="E-posta"
          name="email"
          rules={[
            { required: true, message: 'Lütfen e-posta girin' },
            { type: 'email', message: 'Lütfen geçerli bir e-posta adresi girin' },
          ]}
        >
          <Input placeholder="E-posta adresini girin" size="large" type="email" />
        </Form.Item>

        <Form.Item label="Telefon" name="phone">
          <Input placeholder="Telefon numarasını girin" size="large" />
        </Form.Item>

        <Form.Item label="Adres" name="address">
          <Input.TextArea rows={3} placeholder="Adresi girin" size="large" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={updateUserMutation.isPending}
            >
              Kullanıcıyı Güncelle
            </Button>
            <Button size="large" onClick={onCancel}>
              İptal
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default UserEditForm;


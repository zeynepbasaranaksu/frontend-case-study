/**
 * User detail page with edit functionality
 */

import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Descriptions, Button, Space, Typography, Spin, Popconfirm, message, Avatar } from 'antd';
import { UserOutlined, EditOutlined, DeleteOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useUser, useDeleteUser } from '../hooks/useUsers';
import UserEditForm from '../components/UserEditForm';

const { Title } = Typography;

const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: user, isLoading } = useUser(id || '');
  const deleteUserMutation = useDeleteUser();
  const [isEditing, setIsEditing] = React.useState(false);

  const handleDelete = async () => {
    if (!id) return;
    try {
      await deleteUserMutation.mutateAsync(id);
      message.success('Kullanıcı başarıyla silindi');
      navigate('/users');
    } catch (error) {
      message.error('Kullanıcı silinirken hata oluştu');
    }
  };

  const handleEditSuccess = () => {
    setIsEditing(false);
    message.success('Kullanıcı başarıyla güncellendi');
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!user) {
    return (
      <div>
        <Title level={2}>Kullanıcı bulunamadı</Title>
        <Button onClick={() => navigate('/users')}>Kullanıcılara Dön</Button>
      </div>
    );
  }

  if (isEditing) {
    return (
      <div>
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => setIsEditing(false)}
          style={{ marginBottom: 16 }}
        >
          Detaylara Dön
        </Button>
        <UserEditForm userId={user.id} onSuccess={handleEditSuccess} onCancel={() => setIsEditing(false)} />
      </div>
    );
  }

  return (
    <div>
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate('/users')}
        style={{ marginBottom: 16 }}
      >
        Kullanıcılara Dön
      </Button>

      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <Avatar icon={<UserOutlined />} size={100} style={{ marginBottom: 16 }} />
          </div>

          <Descriptions bordered column={1}>
            <Descriptions.Item label="Ad">{user.name}</Descriptions.Item>
            <Descriptions.Item label="E-posta">{user.email}</Descriptions.Item>
            <Descriptions.Item label="Telefon">{user.phone || '-'}</Descriptions.Item>
            <Descriptions.Item label="Adres">
              {user.address || '-'}
            </Descriptions.Item>
          </Descriptions>

          <Space>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => setIsEditing(true)}
            >
              Kullanıcıyı Düzenle
            </Button>
            <Popconfirm
              title="Kullanıcıyı Sil"
              description="Bu kullanıcıyı silmek istediğinizden emin misiniz?"
              onConfirm={handleDelete}
              okText="Evet"
              cancelText="Hayır"
              okButtonProps={{ danger: true }}
            >
              <Button
                danger
                icon={<DeleteOutlined />}
                loading={deleteUserMutation.isPending}
              >
                Kullanıcıyı Sil
              </Button>
            </Popconfirm>
          </Space>
        </Space>
      </Card>
    </div>
  );
};

export default UserDetailPage;


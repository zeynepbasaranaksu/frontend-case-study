/**
 * Users listing page
 */

import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Table, Button, Space, Typography, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useUsers, useDeleteUser } from '../hooks/useUsers';
import { User } from '../types';

const { Title } = Typography;

const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: users = [], isLoading } = useUsers();
  const deleteUserMutation = useDeleteUser();

  const handleDelete = useCallback(async (id: string) => {
    try {
      await deleteUserMutation.mutateAsync(id);
      message.success('Kullanıcı başarıyla silindi');
    } catch (error) {
      message.error('Kullanıcı silinirken hata oluştu');
    }
  }, [deleteUserMutation]);

  // Memoize columns to prevent unnecessary re-renders
  const columns = useMemo(() => [
    {
      title: 'Ad',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'E-posta',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Telefon',
      dataIndex: 'phone',
      key: 'phone',
      render: (phone: string) => phone || '-',
    },
    {
      title: 'Adres',
      dataIndex: 'address',
      key: 'address',
      render: (address: string) => address || '-',
      ellipsis: true,
    },
    {
      title: 'İşlemler',
      key: 'actions',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: User) => (
        <Space size="small" wrap>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/users/${record.id}`);
            }}
            size="small"
          >
            <span className="responsive-text">Düzenle</span>
          </Button>
          <Popconfirm
            title="Kullanıcıyı Sil"
            description="Bu kullanıcıyı silmek istediğinizden emin misiniz?"
            onConfirm={(e) => {
              e?.stopPropagation();
              handleDelete(record.id);
            }}
            okText="Evet"
            cancelText="Hayır"
            okButtonProps={{ danger: true }}
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              loading={deleteUserMutation.isPending}
              size="small"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="responsive-text">Sil</span>
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ], [navigate, handleDelete, deleteUserMutation]);

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <Title level={2}>Kullanıcılar</Title>
      <Card style={{ width: '100%', overflow: 'hidden' }}>
        <Table
          dataSource={users}
          columns={columns}
          loading={isLoading}
          rowKey="id"
          scroll={{ x: 'max-content' }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Toplam ${total} kullanıcı`,
            responsive: true,
          }}
          onRow={(record) => ({
            onClick: () => navigate(`/users/${record.id}`),
            style: { cursor: 'pointer' },
          })}
        />
      </Card>
      <style>{`
        @media (max-width: 768px) {
          .responsive-text {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default UsersPage;


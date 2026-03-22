import {  Card, Typography, Button, Space } from 'antd';
import { ShoppingCartOutlined, StarOutlined } from '@ant-design/icons';
import type { IProduct } from '../types';
import { useNavigate } from 'react-router-dom';
const {Text} = Typography

export const ProductItem = ({ product }: { product: IProduct }) => {
  const navigate = useNavigate();

  return (
    <Card
      hoverable
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      cover={
        <div style={{ padding: '20px', background: '#fff' }}>
          <img
            alt={product.title}
            src={product.image}
            style={{ height: '200px', width: '100%', objectFit: 'contain' }}
          />
        </div>
      }
      actions={[
        <div 
          style={{ display: 'flex', alignItems: 'center', padding: '0 12px' }}
        >
          <div style={{ flex: 1, textAlign: 'left', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <StarOutlined style={{ color: '#fadb14' }} />
            <Text strong>{product.rating.rate}</Text>
          </div>
          <div style={{ flex: 2 }}>
            <Button 
              type="primary" 
              icon={<ShoppingCartOutlined />} 
              block 
              onClick={(e) => {
                e.stopPropagation(); 
                console.log('Добавлено в корзину');
              }}
            >
              В корзину
            </Button>
          </div>
        </div>
      ]}
    >
      <Card.Meta
        title={<div style={{ whiteSpace: 'normal', height: '50px', overflow: 'hidden' }}>{product.title}</div>}
        description={
          <Space direction="vertical" size={0}>
            <Text strong style={{ fontSize: '18px', color: '#1677ff' }}>
              ${product.price}
            </Text>
            <Text strong style={{ fontSize: '12px', color: '#8b9096' }}>
              Заказали {product.rating.count} раз(а)
            </Text>
          </Space>
        }
      />
    </Card>
  );
};

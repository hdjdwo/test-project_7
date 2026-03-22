import { useParams, useNavigate } from 'react-router-dom';
import { Layout, Button, Spin, Row, Col, Typography, Rate, Result } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useProduct } from '../hooks/useProducts';

const { Title, Text, Paragraph } = Typography;

export const ProductPage = () => {
  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();

 const { data: product, isLoading, isError } = useProduct(id || '');

 
  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" tip="Загрузка товара..." />
      </div>
    );
  }

 
  if (isError || !product) {
    return (
      <Result
        status="404"
        title="404"
        subTitle="К сожалению, товар не найден."
        extra={<Button type="primary" onClick={() => navigate('/')}>Вернуться в каталог</Button>}
      />
    );
  }

  return (
    <Layout style={{ padding: '24px', background: '#fff', minHeight: '100vh' }}>
     
      <Button 
        icon={<ArrowLeftOutlined />} 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: 20 }}
      >
        Назад
      </Button>
      
      <Row gutter={[48, 32]}>
        <Col xs={24} md={10} style={{ textAlign: 'center' }}>
          <div style={{ padding: '20px', border: '1px solid #f0f0f0', borderRadius: '8px' }}>
            <img 
              src={product.image} 
              alt={product.title} 
              style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }} 
            />
          </div>
        </Col>

        <Col xs={24} md={14}>
          <Text type="secondary" style={{ fontSize: '16px', textTransform: 'uppercase' }}>
            {product.category}
          </Text>
          <Title level={1} style={{ marginTop: 8 }}>{product.title}</Title>
          
          <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: '12px' }}>
          
            <Rate disabled value={product.rating?.rate} allowHalf />
            <Text type="secondary">({product.rating?.count} отзывов)</Text>
          </div>

          <Title level={2} style={{ color: '#1677ff', marginTop: 0 }}>
            ${product.price}
          </Title>

          <Divider />

          <Title level={4}>Описание</Title>
          <Paragraph style={{ fontSize: '16px', lineHeight: '1.6' }}>
            {product.description}
          </Paragraph>

          <div style={{ marginTop: 40 }}>
            <Button type="primary" size="large" style={{ height: '50px', padding: '0 40px' }}>
              Добавить в корзину
            </Button>
          </div>
        </Col>
      </Row>
    </Layout>
  );
};


const Divider = () => <div style={{ height: '1px', background: '#f0f0f0', margin: '24px 0' }} />;
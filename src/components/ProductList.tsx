import { Row, Col} from 'antd';
import { SkeletonCard } from './SkeletonCard';
import { ProductItem } from './ProductItem';
import type { IProduct } from '../types';
import type { FC } from 'react';

interface productListProp {
 products: IProduct[]; 
  isLoading: boolean;
}

export const ProductList: FC<productListProp> = ({products, isLoading}) => {
  return (
   <Row gutter={[16, 24]}> 
  {isLoading
  ?
  Array.from({length: 20}).map((_, i) => (
    <Col key={i} xs={24} sm={12} md={8} lg={8}>
      <SkeletonCard/>
    </Col>
  ))
  :
  products?.map((product) => (
    <Col key={product.id} xs={24} sm={12} md={8} lg={8}>
      <ProductItem product={product} />
    </Col>
  ))}
</Row>
  )
}

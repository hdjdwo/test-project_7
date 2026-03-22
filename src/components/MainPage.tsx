import { Layout, Typography, Input, Segmented, Slider, Select, Checkbox } from 'antd'

import { useMemo, useState } from 'react'

const { Header, Content, Footer, Sider } = Layout
const { Title, Text } = Typography
import '../App.css'
import { useProducts } from '../hooks/useProducts'
import { ProductList } from './ProductList'


export const MainPage = () => {
  const [filter, setFilter] = useState({ 
  sort: "По названию", 
  search: "", 
  category: "all",
  minPrice: 0, 
  maxPrice: 1000,
  highRated: false 
});

  const { data, isLoading } = useProducts()

  const categoryOptions = useMemo(() => {
    if (!data) return [{ label: 'All', value: 'all' }];
    const uniqueCategories = Array.from(new Set(data.map(item => item.category)));
    return [
      { label: 'All', value: 'all' },
      ...uniqueCategories.map(cat => ({
        label: cat.charAt(0).toUpperCase() + cat.slice(1),
        value: cat
      }))
    ];
  }, [data]);

  const priceRange = useMemo(() => {
    if (!data || data.length === 0) return [0, 1000];
    const prices = data.map(p => p.price);
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
  }, [data]);

  const filteredProducts = useMemo(() => {
    if (!data) return [];
    return data
      .filter(p => (filter.category === 'all' || p.category === filter.category))
      .filter(p => (p.price >= filter.minPrice && p.price <= filter.maxPrice))
      .filter(p => p.title.toLowerCase().includes(filter.search.toLowerCase()))
      .filter(p => (filter.highRated ? p.rating.rate >= 4 : true))
      .sort((a, b) => {
  if (filter.sort === 'price_asc') return a.price - b.price;
  if (filter.sort === 'price_desc') return b.price - a.price;
  
  if (filter.sort === 'rating_desc') return b.rating.rate - a.rating.rate;
  
  if (filter.sort === 'count_desc') return b.rating.count - a.rating.count;
  
  return a.title.localeCompare(b.title);
})
  }, [data, filter]);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#DFC399', borderBottom: '1px solid #C7AE84' }}>
        <Title level={3} style={{ margin: 0, color: '#393600' }}>Catalog</Title>
      </Header>
      
      <Layout>
        <Sider breakpoint="lg" collapsedWidth="0" width={250} style={{ background: '#FBEDDA', borderRight: '1px solid #C7AE84', padding: '20px' }}>
          <Title level={5} style={{ color: '#393600', marginBottom: '40px' }}>Фильтры</Title>
          
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ display: 'block', marginBottom: 8 }}>Категория:</Text>
            <Segmented
              block
              vertical
              options={categoryOptions}
              onChange={(value) => setFilter({ ...filter, category: value as string })}
            />
          </div>
          <div style={{ marginBottom: 24 }}>
  <Text strong style={{ display: 'block', marginBottom: 8 }}>Сортировка:</Text>
  <Select
    style={{ width: '100%' }}
    value={filter.sort}
    onChange={(value) => setFilter({ ...filter, sort: value })}
    options={[
      { value: 'title', label: 'По названию' },
      { value: 'price_asc', label: 'Сначала дешевые' },
      { value: 'price_desc', label: 'Сначала дорогие' },
      { value: 'rating_desc', label: 'Высокий рейтинг' },
      { value: 'count_desc', label: 'Популярные (много заказов)' },
    ]}
  />
</div>
          <div style={{ marginBottom: 24 }}>
            <Text strong style={{ display: 'block', marginBottom: 12 }}>Цена ($)</Text>
            <Slider
              range
              min={priceRange[0]}
              max={priceRange[1]}
              defaultValue={[priceRange[0], priceRange[1]]}
              tooltip={{ formatter: (value) => `$${value}` }}
              onAfterChange={(val) => setFilter({ ...filter, minPrice: val[0], maxPrice: val[1] })}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text type="secondary">${priceRange[0]}</Text>
              <Text type="secondary">${priceRange[1]}</Text>
            </div>
          </div>
          <Checkbox 
  checked={filter.highRated}
  onChange={(e) => setFilter({ ...filter, highRated: e.target.checked })}
>
  Только 4 звезды и выше
</Checkbox>
        </Sider>

        <Content style={{ padding: '20px' }}>
          <Input 
            placeholder='Поиск товара' 
            style={{ marginBottom: '20px', border: '2px solid #C7AE84' }} 
            onChange={(e) => setFilter({...filter, search: e.target.value})}
          />
          <div style={{ background: '#FBEDDA', padding: '24px', borderRadius: '8px', minHeight: '280px' }}>
            <ProductList products={filteredProducts} isLoading={isLoading} />
          </div>
        </Content>
      </Layout>
      
      <Footer style={{ textAlign: 'center' }}>
        Test project ©2026 Created by Vlad
      </Footer>
    </Layout>
  )
}

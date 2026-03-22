import { Card, Skeleton} from 'antd';

export const SkeletonCard = () => {
  return (
    <Card
    style={{ height: '100%' }}
    cover={
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200, background: '#f0f0f0' }}>
        <Skeleton.Image active style={{ width: 100, height: 100 }} />
      </div>
    }
  >
    <Skeleton active paragraph={{ rows: 4 }} title={true} />
  </Card>
  )
}

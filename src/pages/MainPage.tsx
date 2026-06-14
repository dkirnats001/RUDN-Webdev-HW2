import React from 'react';
import { Row, Spin } from 'antd';
import { useTasks } from '../hooks/useTasks';
import StatusColumn from '../components/StatusColumn/StatusColumn';

const MainPage: React.FC = () => {
  const { tasks, isLoading } = useTasks();

  console.log('MainPage рендерится, задач:', tasks.length);

  if (isLoading) {
    return <Spin size="large" style={{ display: 'block', margin: '100px auto' }} />;
  }

  return (
    <Row gutter={[16, 16]}>
      <StatusColumn 
        title="К выполнению" 
        icon="📋" 
        color="#1890ff" 
        tasks={tasks.filter(task => task.status === 0)} 
      />
      <StatusColumn 
        title="В работе" 
        icon="⚙️" 
        color="#faad14" 
        tasks={tasks.filter(task => task.status === 1)} 
      />
      <StatusColumn 
        title="Выполнено" 
        icon="✅" 
        color="#52c41a" 
        tasks={tasks.filter(task => task.status === 2)} 
      />
    </Row>
  );
};

export default MainPage;
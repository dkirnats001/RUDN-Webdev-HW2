import React from 'react';
import { Col, Typography, Empty } from 'antd';
import TaskCard from '../TaskCard/TaskCard';
import { type Task } from '../../types/task';

const { Title } = Typography;

interface StatusColumnProps {
  title: string;
  icon: string;
  color: string;
  tasks: Task[];
}

const StatusColumn: React.FC<StatusColumnProps> = ({ title, icon, color, tasks }) => {
  return (
    <Col span={8}>
      <div style={{ backgroundColor: '#f8f9fa', borderRadius: 12, padding: 16, minHeight: '70vh' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, paddingBottom: 12, borderBottom: `3px solid ${color}` }}>
          <span style={{ fontSize: 24 }}>{icon}</span>
          <Title level={4} style={{ margin: 0, color }}>{title}</Title>
          <span style={{ marginLeft: 'auto', backgroundColor: '#e9ecef', padding: '2px 8px', borderRadius: 20, fontSize: 12 }}>
            {tasks.length}
          </span>
        </div>
        {tasks.length === 0 ? (
          <Empty description="Нет задач" />
        ) : (
          tasks.map(task => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </Col>
  );
};

export default StatusColumn;
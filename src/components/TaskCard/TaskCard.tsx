import React from 'react';
import { Card, Tag, Typography } from 'antd';
import { Link } from 'react-router-dom';
import { type Task } from '../../types/task';

const { Text } = Typography;

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const getStatusColor = () => {
    if (task.status === 0) return 'blue';
    if (task.status === 1) return 'orange';
    return 'green';
  };

  const getStatusText = () => {
    if (task.status === 0) return 'К выполнению';
    if (task.status === 1) return 'В работе';
    return 'Выполнено';
  };

  return (
    <Card hoverable style={{ marginBottom: 16, borderRadius: 8 }}>
      <Link to={`/task/${task.id}`} style={{ textDecoration: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text strong style={{ color: '#1890ff' }}>#{task.id}</Text>
          <Tag color={getStatusColor()}>{getStatusText()}</Tag>
        </div>
        <Text style={{ fontWeight: 500 }}>{task.title}</Text>
        {task.description && (
          <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 8 }}>
            {task.description}
          </Text>
        )}
      </Link>
    </Card>
  );
};

export default TaskCard;
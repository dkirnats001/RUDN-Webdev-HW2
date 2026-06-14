import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { Card, Descriptions, Button, Space, message, Alert } from 'antd';

const TaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks, updateTask, deleteTask } = useTasks();
  const task = tasks.find(t => t.id === Number(id));

  console.log('TaskPage рендерится, задача:', task);
  console.log('Все задачи:', tasks);

  if (!task) {
    return <Alert message="Задача не найдена" type="error" />;
  }

  const getStatusText = (status: number) => {
    if (status === 0) return 'К выполнению';
    if (status === 1) return 'В работе';
    return 'Выполнено';
  };

  const handleStatusChange = (newStatus: 0 | 1 | 2) => {
    console.log('handleStatusChange вызван, новый статус:', newStatus);
    console.log('Текущая задача до изменения:', task);
    updateTask({ ...task, status: newStatus });
    message.success(`Статус изменён на "${getStatusText(newStatus)}"`);
  };

  const handleDelete = () => {
    console.log('handleDelete вызван, id задачи:', task.id);
    console.log('Задача для удаления:', task);
    deleteTask(task.id);
    message.success('Задача удалена');
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <Card title={`Задача №${task.id}`}>
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Название">{task.title}</Descriptions.Item>
        <Descriptions.Item label="Описание">{task.description || 'Нет описания'}</Descriptions.Item>
        <Descriptions.Item label="Дата создания">{task.createdAt.toLocaleString()}</Descriptions.Item>
        <Descriptions.Item label="Статус">{getStatusText(task.status)}</Descriptions.Item>
      </Descriptions>
      <Space style={{ marginTop: 20 }}>
        {task.status !== 0 && (
          <Button onClick={() => handleStatusChange(0)}>В "К выполнению"</Button>
        )}
        {task.status !== 1 && (
          <Button onClick={() => handleStatusChange(1)}>В "В работе"</Button>
        )}
        {task.status !== 2 && (
          <Button onClick={() => handleStatusChange(2)}>В "Выполнено"</Button>
        )}
        <Button danger onClick={handleDelete}>Удалить</Button>
        <Button onClick={() => navigate('/')}>На главную</Button>
      </Space>
    </Card>
  );
};

export default TaskPage;
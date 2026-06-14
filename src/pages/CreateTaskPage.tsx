import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { Form, Input, Button, Card, message } from 'antd';

const { TextArea } = Input;

const CreateTaskPage: React.FC = () => {
  const navigate = useNavigate();
  const { addTask, tasks } = useTasks();
  const [form] = Form.useForm();

  console.log('CreateTaskPage рендерится, текущих задач:', tasks.length);

  const onFinish = (values: { title: string; description: string }) => {
    console.log('onFinish вызван, значения формы:', values);
    
    const newTask = {
      title: values.title,
      description: values.description || '',
      status: 0 as const,
    };
    
    console.log('Вызываем addTask с параметром:', newTask);
    addTask(newTask);
    
    message.success('Задача создана!');
    form.resetFields();
    
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  return (
    <Card title="Создание задачи">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item 
          label="Название" 
          name="title" 
          rules={[{ required: true, message: 'Введите название' }]}
        >
          <Input placeholder="Введите название задачи" />
        </Form.Item>
        <Form.Item label="Описание" name="description">
          <TextArea rows={4} placeholder="Введите описание (необязательно)" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">Создать</Button>
          <Button style={{ marginLeft: 10 }} onClick={() => navigate('/')}>Отмена</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default CreateTaskPage;
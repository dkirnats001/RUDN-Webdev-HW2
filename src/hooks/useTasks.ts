/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { type Task } from '../types/task';

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Сделать дизайн канбан-доски',
    description: 'Нарисовать макет в Figma',
    createdAt: new Date(),
    status: 0
  },
  {
    id: 2,
    title: 'Написать компоненты',
    description: 'Создать TaskCard и StatusColumn',
    createdAt: new Date(),
    status: 0
  },
  {
    id: 3,
    title: 'Настроить маршрутизацию',
    description: 'Настроить React Router',
    createdAt: new Date(),
    status: 1
  },
  {
    id: 4,
    title: 'Подключить Ant Design',
    description: 'Установить и настроить',
    createdAt: new Date(),
    status: 2
  }
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    console.log;
    const saved = localStorage.getItem('kanban-tasks');
    
    if (saved) {
      console.log(saved);
      const parsed: Task[] = JSON.parse(saved);
      const tasksWithDates: Task[] = parsed.map((task: Task) => ({
        ...task,
        createdAt: new Date(task.createdAt)
      }));
      console.log(tasksWithDates.length);
      
      setTasks(tasksWithDates);
    } else {
      console.log;
      setTasks(initialTasks);
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      console.log(tasks.length);
      localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = (newTask: { title: string; description: string; status: 0 | 1 | 2 }) => {
    console.log;
    console.log(newTask);
    
    const task: Task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      createdAt: new Date(),
      status: newTask.status
    };
    
    console.log(task);
    console.log(tasks);
    
    setTasks((prevTasks: Task[]) => {
      console.log('useTasks.addTask: prevTasks в setTasks:', prevTasks);
      const newTasks = [...prevTasks, task];
      console.log(newTasks);
      return newTasks;
    });
  };

  const updateTask = (updatedTask: Task) => {
    console.log;
    console.log(updatedTask);
    
    setTasks((prevTasks: Task[]) => {
      const newTasks = prevTasks.map((task: Task) => 
        task.id === updatedTask.id ? updatedTask : task
      );
      console.log(newTasks);
      return newTasks;
    });
  };

  const deleteTask = (id: number) => {
    console.log;
    console.log(id);
    console.log(tasks);
    
    setTasks((prevTasks: Task[]) => {
      console.log(prevTasks);
      const newTasks = prevTasks.filter((task: Task) => task.id !== id);
      console.log(newTasks);
      return newTasks;
    });
  };

  return {
    tasks,
    isLoading,
    addTask,
    updateTask,
    deleteTask
  };
};
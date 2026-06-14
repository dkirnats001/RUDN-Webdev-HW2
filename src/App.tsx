import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import MainPage from './pages/MainPage';
import TaskPage from './pages/TaskPage';
import CreateTaskPage from './pages/CreateTaskPage';

const { Header, Content } = Layout;

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ color: 'white', fontSize: 24, marginRight: 50 }}>📋 Доска задач</div>
          <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} style={{ flex: 1 }}>
            <Menu.Item key="1"><Link to="/">Главная</Link></Menu.Item>
            <Menu.Item key="2"><Link to="/create">Создать задачу</Link></Menu.Item>
          </Menu>
        </Header>
        <Content style={{ padding: 24, background: '#f0f2f5' }}>
          <Routes>
            <Route path="/" element={<MainPage />} />
            <Route path="/task/:id" element={<TaskPage />} />
            <Route path="/create" element={<CreateTaskPage />} />
          </Routes>
        </Content>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
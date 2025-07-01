import { AppShell, Text, Group, Button } from '@mantine/core';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';
import { useAuth } from '../../../contexts/AuthContext';

export default function AdminLayout() {
  const [opened, { toggle }] = useDisclosure();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
    logout();
  }

  return (
    <AppShell
      padding="md"
      navbar={{
        width: 220,
        breakpoint: 'sm',
      }}
      header={{ height: 60 }}
    >
      <AppShell.Navbar p="md">
        <NavLink to="/admin">🏠 Dashboard</NavLink><br />
        <NavLink to="/admin/blogs">📝 Danh sách bài viết</NavLink><br />
        <NavLink to="/admin/blogs/create">✍️ Tạo bài viết</NavLink>
      </AppShell.Navbar>

      <AppShell.Header>
        <Group position="apart" style={{ height: '100%', display: 'flex', justifyContent: 'space-between' }}>
          <Text>Admin Dashboard</Text>
          {user ? (
            <Group>
              <Text size="sm">Xin chào, {user.name}</Text>
              <Button size="xs" color="red" onClick={handleLogout}>Đăng xuất</Button>
            </Group>
          ) : (
            <Text size="sm" color="dimmed">Bạn chưa đăng nhập</Text>
          )}
        </Group>
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
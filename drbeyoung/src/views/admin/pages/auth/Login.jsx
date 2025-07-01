import { useState } from "react";
import { TextInput, Button, Paper, Title, Container, Stack, Notification } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../contexts/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    try {
      await login(email, password)
      navigate("/admin")
    } catch (err) {
      setError(err.response?.data?.message || "Đăng nhập thất bại")
    }
  };

  return (
    <Container size="xs" mt="xl">
      <Paper p="md" shadow="sm">
        <Title order={3} mb="md">Đăng nhập Admin</Title>
        <form onSubmit={handleLogin}>
          <Stack>
            <TextInput
              label="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <TextInput
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <Button type="submit" fullWidth>Đăng nhập</Button>
            {error && <Notification color="red">{error}</Notification>}
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
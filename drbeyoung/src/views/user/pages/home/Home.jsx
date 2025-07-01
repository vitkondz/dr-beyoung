import {
  Box,
  Button,
  Container,
  Group,
  Stack,
  Text,
  Title,
  Image,
  Paper,
  Center
} from "@mantine/core";
import {
  IconBrandTiktok,
  IconBrandYoutube,
  IconBrandFacebook,
  IconMail,
  IconChevronDown
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Image
        src="src/assets/img/drKhanhBui.jpg"
        style={{ height: "auto", maxWidth: "100%" }}
      />
      <Center mt="xs" mb="xs" style={{ height: 40 }}>
        <IconChevronDown
          size={32}
          color="#888"
          style={{
            animation: "bounce 1.2s infinite",
          }}
        />
      </Center>
      {/* CSS animation keyframes */}
      <style>
        {`
                  @keyframes bounce {
                    0%, 100% { transform: translateY(0);}
                    50% { transform: translateY(12px);}
                  }
                `}
      </style>
      <Box
        style={{
          minHeight: "100vh",
          // background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ef 100%)",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container size="md">
          <Paper
            p="xl"
            radius="md"
            shadow="md"
            withBorder
            style={{ background: "rgba(255,255,255,0.95)" }}
          >
            <Group align="flex-start" spacing="xl" noWrap>
              <Stack spacing="xs" style={{ flex: 1 }}>
                <Title order={2} color="teal">
                  BS Khánh Bùi
                </Title>
                <Text size="lg" weight={500}>
                  Chuyên gia da liễu thẩm mỹ
                </Text>
                <Text>
                  Chia sẻ kiến thức chống lão hóa, chăm sóc da theo triết lý{" "}
                  <b>an toàn, bền vững</b> và <b>dựa trên khoa học</b>.
                </Text>
                <Group spacing="xs" mt="xs">
                  <Button
                    component="a"
                    href="mailto:drkhanhbeyoung@gmail.com"
                    leftSection={<IconMail size={18} />}
                    variant="subtle"
                    color="teal"
                    compact
                  >
                    drkhanhbeyoung@gmail.com
                  </Button>
                  <Button
                    component="a"
                    href="https://www.tiktok.com/@bskhanhbeyoung"
                    leftSection={<IconBrandTiktok size={18} />}
                    variant="subtle"
                    color="gray"
                    compact
                    target="_blank"
                  >
                    Tiktok
                  </Button>
                  <Button
                    component="a"
                    href="https://www.youtube.com/@BsKhanhBeYoung"
                    leftSection={<IconBrandYoutube size={18} />}
                    variant="subtle"
                    color="red"
                    compact
                    target="_blank"
                  >
                    Youtube
                  </Button>
                  <Button
                    component="a"
                    href="https://www.facebook.com/groups/625689557070717"
                    leftSection={<IconBrandFacebook size={18} />}
                    variant="subtle"
                    color="blue"
                    compact
                    target="_blank"
                  >
                    Group FB
                  </Button>
                  <Button
                    component="a"
                    href="https://www.facebook.com/profile.php?id=100087165983240"
                    leftSection={<IconBrandFacebook size={18} />}
                    variant="subtle"
                    color="blue"
                    compact
                    target="_blank"
                  >
                    Facebook cá nhân
                  </Button>
                </Group>
                <Button
                  mt="md"
                  size="md"
                  color="teal"
                  radius="xl"
                  onClick={() => navigate("/blogs")}
                >
                  Xem các bài chia sẻ
                </Button>
              </Stack>
            </Group>
          </Paper>
        </Container>
      </Box>
    </>
  );
}

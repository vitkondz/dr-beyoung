import { Box, Group, Text, Anchor, Stack } from '@mantine/core';
import {
  IconBrandTiktok,
  IconBrandYoutube,
  IconBrandFacebook,
  IconMail,
} from '@tabler/icons-react';

export default function Footer() {
  return (
    <Box
      component="footer"
      py="md"
      px="md"
      style={{
        background: '#f9fbfc',
        borderTop: '1px solid #e0e7ef',
        marginTop: 40,
      }}
    >
      <Stack align="center" spacing={6}>
        {/* Mail */}
        <Group spacing={6}>
          <IconMail size={16} />
          <Anchor href="mailto:drkhanhbeyoung@gmail.com" size="sm" underline="hover">
            drkhanhbeyoung@gmail.com
          </Anchor>
        </Group>

        {/* Social handles */}
        <Group spacing={12}>
          <Group spacing={4}>
            <IconBrandTiktok size={16} />
            <Text size="sm">bskhanhbeyoung</Text>
          </Group>
          <Group spacing={4}>
            <IconBrandYoutube size={16} />
            <Text size="sm">BsKhanhBeYoung</Text>
          </Group>
        </Group>

        {/* Facebook links */}
        <Group spacing={12}>
          <Group spacing={4}>
            <IconBrandFacebook size={16} />
            <Anchor
              href="https://www.facebook.com/groups/625689557070717"
              target="_blank"
              size="sm"
              underline="hover"
            >
              Group FB
            </Anchor>
          </Group>
          <Group spacing={4}>
            <IconBrandFacebook size={16} />
            <Anchor
              href="https://www.facebook.com/profile.php?id=100087165983240"
              target="_blank"
              size="sm"
              underline="hover"
            >
              Cá nhân
            </Anchor>
          </Group>
        </Group>

        {/* Copyright */}
        <Text size="xs" color="dimmed">
          &copy; {new Date().getFullYear()} All rights reserved.
        </Text>
      </Stack>
    </Box>
  );
}

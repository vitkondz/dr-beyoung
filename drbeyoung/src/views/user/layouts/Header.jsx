import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Box,
  Burger,
  Drawer,
  Group,
  Container,
  Flex,
  Text,
  useMantineTheme,
  rem,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [opened, { open, close, toggle }] = useDisclosure(false);
  const location = useLocation();
  const theme = useMantineTheme();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Trang chủ', to: '/' },
    { label: 'Sản phẩm', to: '/products' },
    { label: 'Blog', to: '/blogs' },
    { label: 'Liên hệ', to: '/contact' },
  ];

  const linkStyles = (to) => ({
    textDecoration: 'none',
    fontWeight: 500,
    color:
      location.pathname === to
        ? theme.white
        : scrolled
        ? theme.colors.gray[2]
        : theme.colors.blue[7],
    borderBottom:
      location.pathname === to ? `2px solid ${theme.white}` : 'none',
    paddingBottom: rem(2),
    transition: 'color 0.2s, border-bottom 0.2s',
  });

  return (
    <Box
      style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 1000,
        // backgroundColor: scrolled ? theme.colors.blue[7] : 'transparent',
        // backgroundColor: '#13ced1',
        backgroundColor: (isHome && !scrolled) ? 'transparent' : '#13ced1',
        transition: 'background-color 0.3s ease',
        backdropFilter: scrolled ? 'blur(6px)' : 'none',
        borderBottom: scrolled ? `1px solid ${theme.colors.gray[4]}` : 'none',
      }}
    >
      <Container size="lg">
        <Flex
          h={60}
          justify="space-between"
          align="center"
        >
          <Text
            fw={700}
            fz="xl"
            color={scrolled ? 'white' : 'blue.7'}
            style={{ transition: 'color 0.3s ease' }}
          >
            Dr Beyoung
          </Text>

          {/* Desktop links */}
          <Group spacing="lg" visibleFrom="sm">
            {links.map((link) => (
              <Link key={link.to} to={link.to} style={linkStyles(link.to)}>
                {link.label}
              </Link>
            ))}
          </Group>

          {/* Mobile burger */}
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" color={scrolled ? 'white' : 'black'} />
        </Flex>
      </Container>

      {/* Mobile drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        padding="md"
        size="100%"
        title="Menu"
        hiddenFrom="sm"
        styles={{
          title: { fontWeight: 700 },
        }}
      >
        <Flex direction="column" gap="md">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={close}
              style={{
                textDecoration: 'none',
                fontSize: rem(18),
                fontWeight: 600,
                color: location.pathname === link.to ? theme.colors.blue[7] : theme.black,
              }}
            >
              {link.label}
            </Link>
          ))}
        </Flex>
      </Drawer>
    </Box>
  );
}

import { 
  Container, 
  Title, 
  Text, 
  Card, 
  Group, 
  Badge, 
  Stack, 
  Image, 
  Avatar, 
  Skeleton,
  Grid,
  ActionIcon,
  Divider,
  Box,
  Center,
  Paper,
  Space
} from "@mantine/core";
import { IconCalendar, IconUser, IconEye, IconHeart, IconShare } from "@tabler/icons-react";
import { useApi } from "../../../../api/useApi";
import { useNavigate } from "react-router-dom";

// Helper function to extract plain text from TipTap content
const extractTextFromContent = (content, maxLength = 150) => {
  if (!content) return "";
  
  // If content is already a string (HTML), extract text
  if (typeof content === 'string') {
    const div = document.createElement('div');
    div.innerHTML = content;
    const text = div.textContent || div.innerText || '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  }
  
  // If content is TipTap JSON format
  if (content.type === 'doc' && content.content) {
    let text = '';
    const extractText = (nodes) => {
      nodes.forEach(node => {
        if (node.type === 'text') {
          text += node.text + ' ';
        } else if (node.content) {
          extractText(node.content);
        }
      });
    };
    extractText(content.content);
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text.trim();
  }
  
  return "";
};

// Helper function to format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Loading skeleton component
const BlogCardSkeleton = () => (
  <Card shadow="sm" padding="lg" radius="md" withBorder>
    <Card.Section>
      <Skeleton height={200} />
    </Card.Section>
    <Stack spacing="xs" mt="md">
      <Skeleton height={24} width="80%" />
      <Skeleton height={16} width="100%" />
      <Skeleton height={16} width="70%" />
      <Group spacing="xs" mt="md">
        <Skeleton height={20} width={60} radius="xl" />
        <Skeleton height={20} width={80} radius="xl" />
      </Group>
    </Stack>
  </Card>
);

// Individual blog card component
const BlogCard = ({ blog, onClick }) => {
  const excerpt = extractTextFromContent(blog.content);
  const formattedDate = formatDate(blog.createdAt);

  return (
    <Card 
      shadow="sm" 
      padding="lg" 
      radius="md" 
      withBorder
      style={{ 
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        height: '100%'
      }}
      onClick={() => onClick(blog.slug)}
      className="blog-card"
    >
      <Card.Section>
        <Image
          src={blog.thumbnail || 'src/assets/img/skincare_thumble.jpg'}
          height={200}
          alt={blog.title}
          fallbackSrc="src/assets/img/skincare_thumble.jpg"
        />
      </Card.Section>

      <Stack spacing="xs" mt="md" style={{ flex: 1 }}>
        <Title order={3} size="h4" lineClamp={2} style={{ minHeight: '3rem' }}>
          {blog.title}
        </Title>

        <Text size="sm" color="dimmed" lineClamp={3} style={{ minHeight: '4rem' }}>
          {excerpt}
        </Text>

        <Group spacing="xs" mt="auto">
          {blog.tags && blog.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="light" size="sm" radius="sm">
              {tag}
            </Badge>
          ))}
          {blog.tags && blog.tags.length > 3 && (
            <Badge variant="outline" size="sm" radius="sm">
              +{blog.tags.length - 3}
            </Badge>
          )}
        </Group>

        <Divider my="sm" />

        <Group justify="space-between" align="center">
          <Group spacing="xs" align="center">
            <Avatar size="sm" radius="xl" color="blue">
              {blog.author?.name?.charAt(0) || 'A'}
            </Avatar>
            <div>
              <Text size="sm" weight={500}>
                {blog.author?.name || 'Anonymous'}
              </Text>
              <Group spacing={4} align="center">
                <IconCalendar size={12} />
                <Text size="xs" color="dimmed">
                  {formattedDate}
                </Text>
              </Group>
            </div>
          </Group>

          <Group spacing="xs">
            <ActionIcon variant="subtle" size="sm" color="gray">
              <IconEye size={16} />
            </ActionIcon>
            <ActionIcon variant="subtle" size="sm" color="red">
              <IconHeart size={16} />
            </ActionIcon>
            <ActionIcon variant="subtle" size="sm" color="blue">
              <IconShare size={16} />
            </ActionIcon>
          </Group>
        </Group>
      </Stack>
    </Card>
  );
};

export default function Blogs() {
  const { data: blogs, loading, error } = useApi({ url: "/api/blog" });
  const navigate = useNavigate();

  const handleBlogClick = (slug) => {
    navigate(`/blogs/${slug}`);
  };

  if (loading) {
    return (
      <Container size="lg" py="xl">
        <Space h="xl" />
        <Space h="xl" />
        <Stack spacing="xl">
          <Box ta="center">
            <Title order={1} size="h1" mb="md">
              Chào mừng đến với Blog làm đẹp
            </Title>
            <Text size="lg" color="dimmed" maw={600} mx="auto">
              Khám phá những bí quyết làm đẹp, xu hướng mỹ phẩm mới nhất và chia sẻ kinh nghiệm chăm sóc da
            </Text>
          </Box>
          
          <Grid>
            {[...Array(6)].map((_, index) => (
              <Grid.Col key={index} span={{ base: 12, sm: 6, md: 4 }}>
                <BlogCardSkeleton />
              </Grid.Col>
            ))}
          </Grid>
        </Stack>
      </Container>
    );
  }

  if (error) {
    return (
      <Container size="sm" py="xl">
        <Paper p="xl" radius="md" withBorder>
          <Center>
            <Stack spacing="md" align="center">
              <Title order={2} color="red">
                Oops! Có lỗi xảy ra
              </Title>
              <Text color="dimmed" ta="center">
                Không thể tải danh sách bài viết. Vui lòng thử lại sau.
              </Text>
            </Stack>
          </Center>
        </Paper>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Space h="xl" />
      <Space h="xl" />
      <Stack spacing="xl">
        {/* Header Section */}
        <Box ta="center">
          <Title order={1} size="h1" mb="md" 
            style={{
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
          >
            Chào mừng đến với Blog làm đẹp
          </Title>
          <Text size="lg" color="dimmed" maw={600} mx="auto">
            Khám phá những bí quyết làm đẹp, xu hướng mỹ phẩm mới nhất và chia sẻ kinh nghiệm chăm sóc da
          </Text>
        </Box>

        {/* Blog Grid */}
        {blogs && blogs.length > 0 ? (
          <Grid>
            {blogs.map((blog) => (
              <Grid.Col key={blog._id} span={{ base: 12, sm: 6, md: 4 }}>
                <BlogCard blog={blog} onClick={handleBlogClick} />
              </Grid.Col>
            ))}
          </Grid>
        ) : (
          <Paper p="xl" radius="md" withBorder>
            <Center>
              <Stack spacing="md" align="center">
                <Title order={3} color="dimmed">
                  Chưa có bài viết nào
                </Title>
                <Text color="dimmed" ta="center">
                  Hãy quay lại sau để đọc những bài viết mới nhất về mỹ phẩm và làm đẹp!
                </Text>
              </Stack>
            </Center>
          </Paper>
        )}
      </Stack>

      <style jsx>{`
        .blog-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }
      `}</style>
    </Container>
  );
}
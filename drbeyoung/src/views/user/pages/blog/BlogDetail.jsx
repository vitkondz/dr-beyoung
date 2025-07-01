import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import {
  Container,
  Title,
  Text,
  Stack,
  Group,
  Badge,
  Alert,
  Paper,
  Image,
  Avatar,
  Divider,
  Button,
  ActionIcon,
  Box,
  Skeleton,
  Breadcrumbs,
  Anchor,
  Card,
  Center,
  Space
} from "@mantine/core";
import { 
  IconAlertCircle, 
  IconCalendar, 
  IconUser, 
  IconTag,
  IconArrowLeft,
  IconHeart,
  IconShare,
  IconBookmark,
  IconEye,
  IconClock
} from "@tabler/icons-react";
import { Link } from "@mantine/tiptap";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import {Image as ImageEx} from "@tiptap/extension-image";
import { useApi } from "../../../../api/useApi";

// Helper function to calculate reading time
const calculateReadingTime = (content) => {
  if (!content) return 0;
  
  let wordCount = 0;
  
  if (typeof content === 'string') {
    const div = document.createElement('div');
    div.innerHTML = content;
    const text = div.textContent || div.innerText || '';
    wordCount = text.trim().split(/\s+/).length;
  } else if (content.type === 'doc' && content.content) {
    const extractText = (nodes) => {
      nodes.forEach(node => {
        if (node.type === 'text') {
          wordCount += node.text.trim().split(/\s+/).length;
        } else if (node.content) {
          extractText(node.content);
        }
      });
    };
    extractText(content.content);
  }
  
  // Average reading speed: 200 words per minute
  return Math.max(1, Math.ceil(wordCount / 200));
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
const BlogDetailSkeleton = () => (
  <Container size="md" py="xl">
    <Stack spacing="lg">
      <Skeleton height={8} width={200} />
      <Skeleton height={40} width="80%" />
      <Group spacing="md">
        <Skeleton height={32} width={32} radius="xl" />
        <div>
          <Skeleton height={16} width={120} mb={4} />
          <Skeleton height={12} width={80} />
        </div>
      </Group>
      <Group spacing="xs">
        <Skeleton height={24} width={60} radius="xl" />
        <Skeleton height={24} width={80} radius="xl" />
        <Skeleton height={24} width={70} radius="xl" />
      </Group>
      <Skeleton height={300} />
      <Stack spacing="md">
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="95%" />
        <Skeleton height={16} width="88%" />
        <Skeleton height={16} width="92%" />
      </Stack>
    </Stack>
  </Container>
);

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  // API call
  const { data, loading, error } = useApi({ url: `/api/blog/${slug}` });

  // Tiptap editor (read-only)
  const editor = useEditor({
    editable: false,
    extensions: [
      StarterKit,
      Underline,
      Link,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      ImageEx.configure({
        inline: true,
        allowBase64: true,
        HTMLAttributes: {
          class: "blog-detail-image",
        },
      }),
    ],
    content: "",
  });

  // Update TipTap content when blog data is available
  useEffect(() => {
    if (editor && data?.content) {
      editor.commands.setContent(data.content);
    }
  }, [data, editor]);

  // Loading state
  if (loading || !editor) {
    return <BlogDetailSkeleton />;
  }

  // Error state
  if (error) {
    return (
      <Container size="md" py="xl">
        <Paper p="xl" radius="md" withBorder>
          <Center>
            <Stack spacing="md" align="center">
              <IconAlertCircle size={48} color="red" />
              <Title order={2} color="red" ta="center">
                Oops! Có lỗi xảy ra
              </Title>
              <Text color="dimmed" ta="center" maw={400}>
                {error.message || "Không tìm thấy bài viết hoặc có lỗi khi tải nội dung."}
              </Text>
              <Button 
                leftSection={<IconArrowLeft size={16} />}
                variant="light"
                onClick={() => navigate('/blogs')}
              >
                Quay lại danh sách bài viết
              </Button>
            </Stack>
          </Center>
        </Paper>
      </Container>
    );
  }

  if (!data) {
    return <BlogDetailSkeleton />;
  }

  const readingTime = calculateReadingTime(data.content);
  const formattedDate = formatDate(data.createdAt);
  const updatedDate = data.updatedAt !== data.createdAt ? formatDate(data.updatedAt) : null;

  return (
    <Container size="md" py="xl">
      <Space h="lg" />
      <Space h="lg" />
      <Stack spacing="xl">
        {/* Breadcrumbs */}
        <Breadcrumbs>
          <Anchor onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            Trang chủ
          </Anchor>
          <Anchor onClick={() => navigate('/blogs')} style={{ cursor: 'pointer' }}>
            Blog
          </Anchor>
          <Text>{data.title}</Text>
        </Breadcrumbs>

        {/* Back Button */}
        <Group>
          <Button 
            variant="subtle" 
            leftSection={<IconArrowLeft size={16} />}
            onClick={() => navigate('/blogs')}
            size="sm"
          >
            Quay lại
          </Button>
        </Group>

        {/* Article Header */}
        <Stack spacing="lg">
          <Title 
            order={1} 
            size="h1"
            style={{
              lineHeight: 1.2,
              letterSpacing: '-0.025em'
            }}
          >
            {data.title}
          </Title>

          {/* Article Meta */}
          <Card withBorder radius="md" p="md">
            <Group justify="space-between" wrap="wrap">
              <Group spacing="lg">
                <Group spacing="sm">
                  <Avatar size="md" radius="xl" color="blue">
                    {data.author?.name?.charAt(0) || 'A'}
                  </Avatar>
                  <div>
                    <Text fw={500} size="sm">
                      {data.author?.name || 'Ẩn danh'}
                    </Text>
                    <Text size="xs" color="dimmed">
                      {/* {data.author?.email} */}
                      Author
                    </Text>
                  </div>
                </Group>

                <Divider orientation="vertical" />

                <Group spacing="xs" align="center">
                  <IconCalendar size={16} color="gray" />
                  <div>
                    <Text size="sm">
                      {formattedDate}
                    </Text>
                    {updatedDate && (
                      <Text size="xs" color="dimmed">
                        Cập nhật: {updatedDate}
                      </Text>
                    )}
                  </div>
                </Group>

                <Divider orientation="vertical" />

                <Group spacing="xs" align="center">
                  <IconClock size={16} color="gray" />
                  <Text size="sm">
                    {readingTime} phút đọc
                  </Text>
                </Group>
              </Group>

              {/* Action Buttons */}
              <Group spacing="xs">
                <ActionIcon variant="subtle" color="red" size="lg">
                  <IconHeart size={20} />
                </ActionIcon>
                <ActionIcon variant="subtle" color="blue" size="lg">
                  <IconBookmark size={20} />
                </ActionIcon>
                <ActionIcon variant="subtle" color="green" size="lg">
                  <IconShare size={20} />
                </ActionIcon>
              </Group>
            </Group>
          </Card>

          {/* Tags */}
          {data.tags && data.tags.length > 0 && (
            <Group spacing="xs">
              <IconTag size={16} color="gray" />
              {data.tags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="light" 
                  size="md"
                  radius="sm"
                  style={{ cursor: 'pointer' }}
                >
                  {tag}
                </Badge>
              ))}
            </Group>
          )}

          {/* Featured Image */}
          {data.thumbnail && (
            <Box>
              <Image
                src={data.thumbnail}
                alt={data.title}
                radius="md"
                style={{
                  maxHeight: '400px',
                  objectFit: 'cover'
                }}
                fallbackSrc="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop"
              />
            </Box>
          )}
        </Stack>

        {/* Article Content */}
        <Paper 
          p="xl" 
          radius="md" 
          style={{
            fontSize: '16px',
            lineHeight: 1.7,
            color: 'var(--mantine-color-text)',
          }}
        >
          <div className="blog-content">
            <EditorContent editor={editor} />
          </div>
        </Paper>

        {/* Article Footer */}
        <Card withBorder radius="md" p="md">
          <Stack spacing="md">
            <Group justify="space-between">
              <Text fw={500}>Bạn thấy bài viết này như thế nào?</Text>
              <Group spacing="xs">
                <Button variant="light" color="red" leftSection={<IconHeart size={16} />}>
                  Thích
                </Button>
                <Button variant="light" color="blue" leftSection={<IconShare size={16} />}>
                  Chia sẻ
                </Button>
              </Group>
            </Group>

            <Divider />

            <Group justify="center">
              <Button 
                variant="outline"
                onClick={() => navigate('/blogs')}
                leftSection={<IconArrowLeft size={16} />}
              >
                Xem thêm bài viết khác
              </Button>
            </Group>
          </Stack>
        </Card>
      </Stack>

      {/* Custom Styles */}
      <style jsx>{`
        .blog-content {
          max-width: 100%;
        }
        
        .blog-content .ProseMirror {
          outline: none;
          border: none;
          padding: 0;
        }
        
        .blog-content .blog-detail-image {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 1.5rem 0;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          display: block;
          margin-left: auto;
          margin-right: auto;
        }
        
        .blog-content h1,
        .blog-content h2,
        .blog-content h3,
        .blog-content h4,
        .blog-content h5,
        .blog-content h6 {
          margin-top: 2rem;
          margin-bottom: 1rem;
          font-weight: 600;
          line-height: 1.3;
        }
        
        .blog-content h1 { font-size: 2rem; }
        .blog-content h2 { font-size: 1.75rem; }
        .blog-content h3 { font-size: 1.5rem; }
        .blog-content h4 { font-size: 1.25rem; }
        
        .blog-content p {
          margin-bottom: 1.25rem;
          text-align: justify;
        }
        
        .blog-content ul,
        .blog-content ol {
          margin-bottom: 1.25rem;
          padding-left: 2rem;
        }
        
        .blog-content li {
          margin-bottom: 0.5rem;
        }
        
        .blog-content blockquote {
          border-left: 4px solid var(--mantine-color-blue-5);
          padding-left: 1rem;
          margin: 1.5rem 0;
          font-style: italic;
          background-color: var(--mantine-color-gray-0);
          padding: 1rem;
          border-radius: 4px;
        }
        
        .blog-content code {
          background-color: var(--mantine-color-gray-1);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-family: 'Monaco', 'Menlo', monospace;
          font-size: 0.9em;
        }
        
        .blog-content pre {
          background-color: var(--mantine-color-gray-1);
          padding: 1rem;
          border-radius: 8px;
          overflow-x: auto;
          margin: 1.5rem 0;
        }
        
        .blog-content a {
          color: var(--mantine-color-blue-6);
          text-decoration: none;
        }
        
        .blog-content a:hover {
          text-decoration: underline;
        }
        
        .blog-content hr {
          margin: 2rem 0;
          border: none;
          border-top: 1px solid var(--mantine-color-gray-3);
        }
      `}</style>
    </Container>
  );
}
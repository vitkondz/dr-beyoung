import {
  TextInput,
  Button,
  Paper,
  Stack,
  Title,
  Container,
  Group,
  Text,
  Notification,
} from "@mantine/core";
import { IconCheck, IconX } from "@tabler/icons-react";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useApi } from "../../../../api/useApi";
import Loadable from "../../../../utils/Loadable";

const TiptapEditor = Loadable(React.lazy(() => import('../../components/TiptapEditor')))

export default function BlogCreate() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [tags, setTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const editor = useSelector(state => state.editor);

  const { data, loading, error, refetch } = useApi({
    url: "/api/blog",
    method: "post",
    body: {
      title,
      slug,
      tags,
      content: editor?.content || "",
    },
    skip: true,
  });

  const handleSubmit = () => {
    if (!title || !editor) {
      alert("Tittle or editor null!");
      return;
    }
    refetch();
    setSubmitted(true);
  };

  return (
    <Container size="md" mt="xl">
      <Title order={2} mb="lg">
        Tạo bài viết mới
      </Title>

      <Paper p="md" shadow="sm" >
        <Stack spacing="md">
          <TextInput
            label="Tiêu đề"
            placeholder="Nhập tiêu đề bài viết"
            value={title}
            onChange={(e) => setTitle(e.currentTarget.value)}
            required
          />

          <TextInput
            label="Slug"
            placeholder="Nhập slug bài viết"
            value={slug}
            onChange={(e) => setSlug(e.currentTarget.value)}
            required
          />

          <TextInput
            label="Tags"
            placeholder="Nhập tags bài viết, các tags cách nhau bởi dấu ','"
            value={tags}
            onChange={(e) => setTags(e.currentTarget.value.split(","))}
          />

          <Text fw={500}>Nội dung</Text>
          {/* <Button
            variant="outline"
            onClick={() => {
              const url = window.prompt("Nhập URL hình ảnh:");
              if (url && editor) {
                editor.chain().focus().setImage({ src: url }).run();
              }
            }}
          >
            Thêm ảnh
          </Button> */}

          <TiptapEditor />

          <Group justify="flex-end" mt="md">
            <Button onClick={handleSubmit}>Lưu bài viết</Button>
          </Group>

          {submitted && (
            <Notification icon={<IconCheck />} color="teal" title="Thành công" withCloseButton={false}>
              Bài viết đã được lưu (console log)!
            </Notification>
          )}

          {error && (
            <Notification icon={<IconX />} color="red" title="Lỗi" withCloseButton={false}>
              {typeof error === 'string' ? error : JSON.stringify(error)}
            </Notification>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}

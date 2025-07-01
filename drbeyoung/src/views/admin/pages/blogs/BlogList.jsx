import { Table, Title } from '@mantine/core'
import { useApi } from '../../../../api/useApi'


export default function BlogList() {
  const { data: blogs, loading, error } = useApi({ url: '/api/blog' })

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: Lỗi server</div>

  return (
    <>
      <Title order={3}>Danh sách bài viết</Title>
      <Table mt="md" highlightOnHover>
        <thead>
          <tr>
            <th>Tiêu đề</th>
            <th>Slug</th>
          </tr>
        </thead>
        <tbody>
          {blogs ? blogs.map(blog => (
            <tr key={blog.id}>
              <td>{blog.title}</td>
              <td>{blog.slug}</td>
            </tr>
          )) : (
            <tr>
              <td colSpan="2">Không có bài viết nào</td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  )
}

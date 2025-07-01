import express from 'express'
import Blog from '../models/Blog.js'
import { requireAuth, requireRoles } from '../middlewares/authMiddlewares.js'

const router = express.Router()

// Lấy blog (public)
router.get('/', async (req, res) => {
  const blogs = await Blog.find().populate('author', 'name email');
  res.json(blogs);
});

router.get('/:slug', async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug }).populate('author', 'name email')
  if (!blog) return res.status(404).json({ message: 'Not found' })
  res.json(blog)
})


// Tạo blog (yêu cầu role admin)
router.post(
  '/',
  requireAuth,
  requireRoles(['admin']), // chỉ admin
  async (req, res) => {
    const { title, slug, content, tags, thumbnail } = req.body;

    // Check if slug already exists
    const existingBlog = await Blog.findOne({ slug });
    if (existingBlog) {
      return res.status(400).json({ message: 'Slug đã tồn tại, vui lòng chọn slug khác.' });
    }

    const blog = new Blog({
      title,
      slug,
      content,
      tags,
      thumbnail,
      author: req.user._id
    });

    await blog.save();
    res.status(201).json({ message: 'Blog đã tạo', blog });
  }
);

// Cập nhật blog (admin)
router.put('/:id', requireAuth, requireRoles(['admin']), async (req, res) => {
  const updatedBlog = await Blog.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updatedAt: Date.now() },
    { new: true }
  );
  res.json(updatedBlog);
});

// Xoá blog (admin)
router.delete('/:id', requireAuth, requireRoles(['admin']), async (req, res) => {
  const deleted = await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Đã xoá', blog: deleted });
});

export default router
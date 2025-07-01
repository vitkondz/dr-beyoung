import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// const JWT_SECRET = process.env.JWT_SECRET

// Middleware kiểm tra người dùng đã đăng nhập chưa
export const requireAuth = async (req, res, next) => {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: 'Chưa đăng nhập' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'Người dùng không tồn tại' });

    req.user = user; // Gán thông tin user vào request
    next();
  } catch (err) {
    console.error('Lỗi xác thực token:', err);
    return res.status(401).json({ message: 'Token không hợp lệ' });
  }
};

export const requireRoles = (allowedRoles = []) => {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: 'Không xác thực người dùng' });

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Không đủ quyền truy cập' });
    }

    next();
  };
};
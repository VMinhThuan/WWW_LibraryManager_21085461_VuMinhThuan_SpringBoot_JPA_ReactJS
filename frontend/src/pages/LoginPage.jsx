import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/booksApi';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(username, password);
      onLogin(user);
      navigate('/');
    } catch (err) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  return (
    <div className="login-container">
      <div className="intro-section">
        <h1>Chào mừng đến với Hệ thống Quản lý Thư viện</h1>
        <p>
          Đây là ứng dụng đơn giản giúp quản lý sách trong thư viện nhà trường.
          Bạn có thể tìm kiếm sách, xem thông tin chi tiết. Nếu có quyền phù hợp,
          bạn có thể thêm mới, chỉnh sửa hoặc xóa sách khỏi hệ thống.
        </p>
      </div>
      <div className="login-form-section">
        <form onSubmit={handleSubmit} className="card p-4">
          <h2>Đăng nhập</h2>
          {error && <p className="error-text">{error}</p>}
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group mt-3">
            <label>Mật khẩu</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary mt-4 w-100">Đăng nhập</button>
          
          <div className="mt-4">
            <small>Tài khoản dùng thử:</small>
            <ul>
              <li><small>Sinh viên (Student): <strong>student</strong> / student123</small></li>
              <li><small>Thủ thư (Bookkeeper): <strong>bookkeeper</strong> / bookkeeper123</small></li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

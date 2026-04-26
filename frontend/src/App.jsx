import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, Navigate, useNavigate } from 'react-router-dom';
import BookCreatePage from './pages/BookCreatePage';
import BookDetailPage from './pages/BookDetailPage';
import BookEditPage from './pages/BookEditPage';
import BookListPage from './pages/BookListPage';
import LoginPage from './pages/LoginPage';
import { getCurrentUser, logout } from './api/booksApi';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [toast, setToast] = useState(location.state?.success || '');

  useEffect(() => {
    if (location.state?.success) {
      setToast(location.state.success);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/login');
  };

  const isBookkeeper = user?.roles?.includes('ROLE_BOOKKEEPER');

  return (
    <div className="layout">
      {user && (
        <header className="top-bar">
          <Link to="/" className="brand">
            Quản Lý Thư Viện
          </Link>
          <div className="user-info">
            <span className="username">Xin chào, {user.username} ({isBookkeeper ? 'Thủ thư' : 'Sinh viên'})</span>
            <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
          </div>
        </header>
      )}

      <main className="container">
        {toast && <p className="success-text">{toast}</p>}
        <Routes>
          <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
          
          <Route path="/" element={user ? <BookListPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/books/new" element={user && isBookkeeper ? <BookCreatePage /> : <Navigate to="/" />} />
          <Route path="/books/:id" element={user ? <BookDetailPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/books/:id/edit" element={user && isBookkeeper ? <BookEditPage /> : <Navigate to="/" />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

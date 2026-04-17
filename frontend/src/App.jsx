import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import BookCreatePage from './pages/BookCreatePage';
import BookDetailPage from './pages/BookDetailPage';
import BookEditPage from './pages/BookEditPage';
import BookListPage from './pages/BookListPage';

function App() {
  const location = useLocation();
  const [toast, setToast] = useState(location.state?.success || '');

  useEffect(() => {
    if (location.state?.success) {
      setToast(location.state.success);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div className="layout">
      <header className="top-bar">
        <Link to="/" className="brand">
          Library Manager
        </Link>
      </header>

      <main className="container">
        {toast && <p className="success-text">{toast}</p>}
        <Routes>
          <Route path="/" element={<BookListPage />} />
          <Route path="/books/new" element={<BookCreatePage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/books/:id/edit" element={<BookEditPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

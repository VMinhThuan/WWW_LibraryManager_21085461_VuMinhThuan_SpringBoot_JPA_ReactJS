import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BookTable from '../components/BookTable';
import { deleteBook, getBooks, searchBooks } from '../api/booksApi';

function BookListPage({ user }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isBookkeeper = user?.roles?.includes('ROLE_BOOKKEEPER');

  async function loadBooks() {
    try {
      setLoading(true);
      setError('');
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    try {
      setError('');
      if (!keyword.trim()) {
        await loadBooks();
        return;
      }
      const data = await searchBooks(keyword);
      setBooks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Bạn có chắc muốn xóa sách này?');
    if (!confirmed) return;

    try {
      await deleteBook(id);
      setMessage('Xóa sách thành công');
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <div className="header-row">
        <h1>Quản Lý Sách</h1>
        {isBookkeeper && (
          <Link className="btn primary" to="/books/new">
            + Thêm sách
          </Link>
        )}
      </div>

      <form className="search-bar" onSubmit={handleSearch}>
        <input
          placeholder="Tìm theo tên sách, tác giả hoặc thể loại..."
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
        />
        <button type="submit" className="btn primary">
          Tìm kiếm
        </button>
      </form>

      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}

      {loading ? <p>Đang tải dữ liệu...</p> : <BookTable books={books} onDelete={handleDelete} isBookkeeper={isBookkeeper} />}
    </section>
  );
}

export default BookListPage;

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBookById } from '../api/booksApi';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=60';

function BookDetailPage({ user }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isBookkeeper = user?.roles?.includes('ROLE_BOOKKEEPER');

  useEffect(() => {
    async function loadDetail() {
      try {
        setLoading(true);
        const data = await getBookById(id);
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDetail();
  }, [id]);

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section>
      <div className="header-row">
        <h2>Chi Tiết Sách</h2>
        <div className="button-group">
          <Link className="btn" to="/">
            Quay lại
          </Link>
          {isBookkeeper && (
            <Link className="btn primary" to={`/books/${id}/edit`}>
              Chỉnh sửa
            </Link>
          )}
        </div>
      </div>

      {book && (
        <article className="book-detail">
          <img
            src={book.imageUrl || DEFAULT_IMAGE}
            alt={book.title}
            onError={(event) => {
              event.currentTarget.src = DEFAULT_IMAGE;
            }}
          />
          <div>
            <p>
              <strong>ID:</strong> {book.id}
            </p>
            <p>
              <strong>Tên sách:</strong> {book.title}
            </p>
            <p>
              <strong>Tác giả:</strong> {book.author}
            </p>
            <p>
              <strong>Thể loại:</strong> {book.category || '-'}
            </p>
            <p>
              <strong>Nhà xuất bản:</strong> {book.publisher || '-'}
            </p>
            <p>
              <strong>Năm xuất bản:</strong> {book.publishedYear || '-'}
            </p>
            <p>
              <strong>Số lượng:</strong> {book.quantity}
            </p>
            <p>
              <strong>Mô tả:</strong> {book.description || '-'}
            </p>
          </div>
        </article>
      )}
    </section>
  );
}

export default BookDetailPage;

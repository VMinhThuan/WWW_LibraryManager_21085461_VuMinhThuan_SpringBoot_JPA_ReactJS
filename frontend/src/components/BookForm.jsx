import { useMemo, useState } from 'react';

const EMPTY_BOOK = {
  title: '',
  author: '',
  category: '',
  publisher: '',
  publishedYear: '',
  quantity: 0,
  description: '',
  imageUrl: '',
};

function BookForm({ initialValue, onSubmit, submitText, busy }) {
  const initialBook = useMemo(
    () => ({ ...EMPTY_BOOK, ...initialValue, quantity: initialValue?.quantity ?? 0 }),
    [initialValue],
  );
  const [form, setForm] = useState(initialBook);
  const [errors, setErrors] = useState({});

  function validate(current) {
    const nextErrors = {};
    if (!current.title?.trim()) nextErrors.title = 'Tên sách không được rỗng';
    if (!current.author?.trim()) nextErrors.author = 'Tác giả không được rỗng';
    if (Number(current.quantity) < 0) nextErrors.quantity = 'Số lượng không được âm';
    if (current.publishedYear) {
      const year = Number(current.publishedYear);
      const max = new Date().getFullYear() + 1;
      if (Number.isNaN(year) || year < 1000 || year > max) {
        nextErrors.publishedYear = `Năm xuất bản phải trong khoảng 1000 - ${max}`;
      }
    }
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: ['publishedYear', 'quantity'].includes(name) ? (value === '' ? '' : Number(value)) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    await onSubmit({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category?.trim() || null,
      publisher: form.publisher?.trim() || null,
      description: form.description?.trim() || null,
      imageUrl: form.imageUrl?.trim() || null,
      publishedYear: form.publishedYear === '' ? null : Number(form.publishedYear),
      quantity: Number(form.quantity) || 0,
    });
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <label>
        Tên sách *
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <span className="error-text">{errors.title}</span>}
      </label>

      <label>
        Tác giả *
        <input name="author" value={form.author} onChange={handleChange} />
        {errors.author && <span className="error-text">{errors.author}</span>}
      </label>

      <label>
        Thể loại
        <input name="category" value={form.category || ''} onChange={handleChange} />
      </label>

      <label>
        Nhà xuất bản
        <input name="publisher" value={form.publisher || ''} onChange={handleChange} />
      </label>

      <label>
        Năm xuất bản
        <input type="number" name="publishedYear" value={form.publishedYear ?? ''} onChange={handleChange} />
        {errors.publishedYear && <span className="error-text">{errors.publishedYear}</span>}
      </label>

      <label>
        Số lượng
        <input type="number" name="quantity" value={form.quantity} onChange={handleChange} />
        {errors.quantity && <span className="error-text">{errors.quantity}</span>}
      </label>

      <label>
        Link ảnh (image_url)
        <input name="imageUrl" value={form.imageUrl || ''} onChange={handleChange} />
      </label>

      <label>
        Mô tả
        <textarea name="description" value={form.description || ''} onChange={handleChange} rows={4} />
      </label>

      <button className="btn primary" type="submit" disabled={busy}>
        {busy ? 'Đang xử lý...' : submitText}
      </button>
    </form>
  );
}

export default BookForm;

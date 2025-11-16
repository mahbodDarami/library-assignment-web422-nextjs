import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

export default function LibraryPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ id: '', title: '', author: '', isbn: '' });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  function showAlert(message, type = 'success') {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  }

  useEffect(() => {
    async function init() {
      try {
        const res = await fetch('/api/auth/me');
        if (!res.ok) {
          router.push('/');
          return;
        }
        const data = await res.json();
        setUser(data.user);
        await loadBooks();
      } catch {
        router.push('/');
      }
    }
    init();
  }, [router]);

  async function loadBooks() {
    try {
      const res = await fetch('/api/books');
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
      showAlert('Failed to load books', 'danger');
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function resetForm() {
    setForm({ id: '', title: '', author: '', isbn: '' });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      let res;
      if (form.id) {
        res = await fetch(`/api/books/${form.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: form.title,
            author: form.author,
            isbn: form.isbn,
          }),
        });
      } else {
        res = await fetch('/api/books', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: form.title,
            author: form.author,
            isbn: form.isbn,
          }),
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error saving book');

      resetForm();
      await loadBooks();
      showAlert('Book saved successfully');
    } catch (err) {
      showAlert(err.message, 'danger');
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(book) {
    setForm({
      id: book._id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!confirm('Delete this book?')) return;
    try {
      const res = await fetch(`/api/books/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Delete failed');
      await loadBooks();
      showAlert('Book deleted');
    } catch (err) {
      showAlert(err.message, 'danger');
    }
  }

 async function handleBorrow(id) {
  try {
    const res = await fetch('/api/borrow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId: id }),
    });

    let data = null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await res.json();
    }

    if (!res.ok) {
      const msg = data && data.message ? data.message : 'Borrow failed';
      throw new Error(msg);
    }

    await loadBooks();
    showAlert('Book borrowed');
  } catch (err) {
    console.error(err);
    showAlert(err.message || 'Borrow failed', 'danger');
  }
}


 async function handleReturn(id) {
  try {
    const res = await fetch('/api/return', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bookId: id }),
    });

    let data = null;
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      data = await res.json();
    }

    if (!res.ok) {
      const msg = data && data.message ? data.message : 'Return failed';
      throw new Error(msg);
    }

    await loadBooks();
    showAlert('Book returned');
  } catch (err) {
    console.error(err);
    showAlert(err.message || 'Return failed', 'danger');
  }
}


  return (
    <>
      <Navbar />
      <main className="container py-4 py-md-5">
        {alert && (
          <div
            className={`alert text-center rounded-pill alert-${
              alert.type === 'danger' ? 'danger' : 'success'
            }`}
          >
            {alert.message}
          </div>
        )}

        <div className="row g-4">
          <div className="col-lg-4">
            <div className="glass-card p-4 h-100">
              <h4 className="mb-3">
                <i className="bi bi-pencil-square me-2 text-warning" />
                Add / Edit Book
              </h4>
              <form onSubmit={handleSubmit} className="vstack gap-3">
                <div>
                  <label className="form-label small">Title</label>
                  <input
                    className="form-control"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="form-label small">Author</label>
                  <input
                    className="form-control"
                    name="author"
                    value={form.author}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="form-label small">ISBN</label>
                  <input
                    className="form-control"
                    name="isbn"
                    value={form.isbn}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="submit"
                    className="btn btn-primary flex-grow-1 rounded-pill"
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary rounded-pill"
                    onClick={resetForm}
                  >
                    Reset
                  </button>
                </div>
              </form>
              {user && (
                <p className="text-secondary small mt-3 mb-0">
                  Logged in as <span className="text-info">{user.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="col-lg-8">
            <div className="glass-card p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0">
                  <i className="bi bi-book-half me-2 text-info" />
                  Library
                </h4>
                <span className="text-secondary small">
                  {books.length} book{books.length !== 1 ? 's' : ''} in catalog
                </span>
              </div>
              <div className="row g-3">
                {books.length === 0 && (
                  <div className="col-12 text-center text-secondary py-4">
                    <i className="bi bi-emoji-neutral me-2" />
                    No books yet. Add your first book on the left.
                  </div>
                )}
                {books.map((book) => (
                  <div key={book._id} className="col-md-6 col-xl-4">
                    <div className="glass-card-light p-3 h-100 d-flex flex-column">
                      <div className="d-flex gap-3 mb-2">
                        <img
                          src={book.coverImage}
                          alt={book.title}
                          className="book-cover-img"
                        />
                        <div>
                          <div className="fw-semibold">{book.title}</div>
                          <div className="text-secondary small">{book.author}</div>
                          <div className="text-secondary small">ISBN: {book.isbn}</div>
                        </div>
                      </div>
                      <div className="mt-auto d-flex justify-content-between align-items-center">
                        <span
                          className={
                            'badge ' +
                            (book.isAvailable
                              ? 'bg-success-subtle text-success border border-success'
                              : 'bg-warning-subtle text-warning border border-warning')
                          }
                        >
                          {book.isAvailable ? 'Available' : 'Borrowed'}
                        </span>
<div className="btn-group btn-group-sm">
  <button
    className="btn btn-outline-light"
    onClick={() => handleEdit(book)}
    title="Edit book"
    aria-label="Edit book"
  >
    <i className="bi bi-pencil me-1" />
    <span className="d-none d-xl-inline">Edit</span>
  </button>

  <button
    className="btn btn-outline-danger"
    onClick={() => handleDelete(book._id)}
    title="Delete book"
    aria-label="Delete book"
  >
    <i className="bi bi-trash me-1" />
    <span className="d-none d-xl-inline">Delete</span>
  </button>

  {book.isAvailable ? (
    <button
      className="btn btn-outline-success"
      onClick={() => handleBorrow(book._id)}
      title="Borrow book"
      aria-label="Borrow book"
    >
      <i className="bi bi-box-arrow-in-right me-1" />
      <span className="d-none d-xl-inline">Borrow</span>
    </button>
  ) : (
    <button
      className="btn btn-outline-warning"
      onClick={() => handleReturn(book._id)}
      title="Return book"
      aria-label="Return book"
    >
      <i className="bi bi-arrow-counterclockwise me-1" />
      <span className="d-none d-xl-inline">Return</span>
    </button>
  )}
</div>

                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

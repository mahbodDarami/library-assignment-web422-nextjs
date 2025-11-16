// components/Navbar.js
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function fetchMe() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      }
    }
    fetchMe();
  }, []);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    router.push('/');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-blur">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
          <i className="bi bi-bookshelf fs-4 text-warning" />
          <span className="fw-semibold">Mahbod Library</span>
        </Link>
        <div className="d-flex align-items-center gap-3">
          <Link
            href="/library"
            className={
              'text-sm ' + (router.pathname === '/library' ? 'fw-semibold text-info' : '')
            }
          >
            Library
          </Link>
          <Link
            href="/about"
            className={
              'text-sm ' + (router.pathname === '/about' ? 'fw-semibold text-info' : '')
            }
          >
            About
          </Link>
          {user ? (
            <>
              <span className="text-sm text-secondary d-none d-md-inline">
                Hi, {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="btn btn-sm btn-outline-light rounded-pill"
              >
                <i className="bi bi-box-arrow-right me-1" />
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </nav>
  );
}

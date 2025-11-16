import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

const heroImages = [
  'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/1850021/pexels-photo-1850021.jpeg?auto=compress&cs=tinysrgb&w=1600',
];

export default function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [alert, setAlert] = useState(null);
  const [isLoginLoading, setIsLoginLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  function showAlert(message, type = 'success') {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  }

  async function handleLogin(e) {
    e.preventDefault();
    setIsLoginLoading(true);
    const form = new FormData(e.target);
    const email = form.get('email');
    const password = form.get('password');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }
      showAlert('Logged in successfully');
      router.push('/library');
    } catch (err) {
      showAlert(err.message, 'danger');
    } finally {
      setIsLoginLoading(false);
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setIsRegisterLoading(true);
    const form = new FormData(e.target);
    const name = form.get('name');
    const email = form.get('email');
    const password = form.get('password');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }
      showAlert('Welcome! Your account is created.');
      router.push('/library');
    } catch (err) {
      showAlert(err.message, 'danger');
    } finally {
      setIsRegisterLoading(false);
    }
  }

  const heroStyle = {
    backgroundImage: `linear-gradient(to right, rgba(15,23,42,0.9), rgba(15,23,42,0.4)), url('${heroImages[heroIndex]}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  return (
    <>
      <Navbar />
      <main className="container py-4 py-md-5">
        {alert && (
          <div
            className={`alert rounded-pill text-center alert-${
              alert.type === 'danger' ? 'danger' : 'success'
            }`}
          >
            {alert.message}
          </div>
        )}

        <section className="hero-section mb-4 mb-md-5" style={heroStyle}>
          <div className="hero-overlay" />
          <div className="hero-content row align-items-center g-4">
            <div className="col-lg-7">
              <h1 className="display-5 fw-semibold mb-3">
                A modern <span className="text-warning">Library System</span> for
                curious minds
              </h1>
              <p className="lead text-slate-100 mb-3">
                Browse books, track availability, and manage borrow &amp; return with
                a clean, modern interface built on Next.js and MongoDB.
              </p>
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="badge bg-dark border border-info text-info">
                  <i className="bi bi-lightning-charge me-1" />
                  Fast & Interactive
                </span>
                <span className="badge bg-dark border border-success text-success">
                  <i className="bi bi-shield-lock me-1" />
                  Secure Login
                </span>
                <span className="badge bg-dark border border-warning text-warning">
                  <i className="bi bi-cloud-arrow-up me-1" />
                  MongoDB Powered
                </span>
              </div>
              <button
                className="btn btn-gradient btn-lg rounded-pill"
                onClick={() =>
                  document
                    .getElementById('auth-section')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                <i className="bi bi-door-open me-2" />
                Start exploring the library
              </button>
            </div>

            <div className="col-lg-5 d-none d-lg-block">
              <div className="glass-card-light p-3">
                <h5 className="mb-2">
                  <i className="bi bi-activity me-2 text-info" />
                  Real-time access
                </h5>
                <p className="text-secondary small mb-2">
                  Login to see live availability and borrow books instantly. Your
                  activity is securely linked to your account.
                </p>
                <div className="ratio ratio-16x9 rounded overflow-hidden border border-secondary">
                  <iframe
                    src="https://www.youtube.com/embed/4dprtEzunIk"
                    title="Library Ambience"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Auth Section */}
        <section id="auth-section" className="row g-4">
          <div className="col-lg-6">
            <div className="glass-card p-4 h-100">
              <h4 className="mb-3">
                <i className="bi bi-box-arrow-in-right me-2 text-info" />
                Login
              </h4>
              <form onSubmit={handleLogin} className="vstack gap-3">
                <div>
                  <label className="form-label small">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="form-label small">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary rounded-pill w-100"
                  disabled={isLoginLoading}
                >
                  {isLoginLoading ? 'Logging in...' : 'Login'}
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="glass-card p-4 h-100">
              <h4 className="mb-3">
                <i className="bi bi-person-plus me-2 text-success" />
                Create an account
              </h4>
              <form onSubmit={handleRegister} className="vstack gap-3">
                <div>
                  <label className="form-label small">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Mahbod Darami"
                    required
                  />
                </div>
                <div>
                  <label className="form-label small">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="form-label small">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="At least 6 characters"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-success rounded-pill w-100"
                  disabled={isRegisterLoading}
                >
                  {isRegisterLoading ? 'Creating account...' : 'Register'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

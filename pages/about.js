import Navbar from '../components/Navbar';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container py-4 py-md-5">
        <div className="hero-section mb-4" style={{ backgroundImage: 'linear-gradient(135deg,#0f172a,#020617)' }}>
          <div className="hero-overlay" />
          <div className="hero-content row g-4 align-items-center">
            <div className="col-md-7">
              <h1 className="fw-semibold mb-3">About Mahbod Darami</h1>
              <p className="text-secondary mb-2">
                I&apos;m a Computer Programming student at Seneca Polytechnic, based in
                Toronto, with a strong passion for modern web technologies, automation,
                and AI-powered solutions.
              </p>
              <p className="text-secondary mb-3">
                This library system is one of my full-stack projects, built with
                Next.js, MongoDB, and a modern UI approach. I like creating tools that
                feel clean, fast, and enjoyable to use – not just &quot;school
                assignments&quot;, but real-world portfolio pieces.
              </p>
              <ul className="list-unstyled text-secondary small mb-3">
                <li className="mb-1">
                  <i className="bi bi-cpu me-2 text-info" />
                  Interested in AI, automation, and building smart workflows.
                </li>
                <li className="mb-1">
                  <i className="bi bi-terminal me-2 text-success" />
                  Comfortable with JavaScript, Node.js, and full-stack development.
                </li>
                <li className="mb-1">
                  <i className="bi bi-mortarboard me-2 text-warning" />
                  Currently studying Computer Programming at Seneca.
                </li>
              </ul>
              <div className="d-flex flex-wrap gap-2">
                <a
                  href="https://t.me/Mahbod74"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-info rounded-pill"
                >
                  <i className="bi bi-telegram me-2" />
                  Telegram: @Mahbod74
                </a>
              </div>
            </div>
            <div className="col-md-5 d-none d-md-block">
              <div className="glass-card-light p-3 h-100 d-flex flex-column justify-content-center">
                <h5 className="mb-2">
                  <i className="bi bi-lightbulb me-2 text-warning" />
                  About this project
                </h5>
                <p className="text-secondary small mb-2">
                  This system combines authentication, CRUD operations, and a dynamic
                  UI with a simple and focused design.
                </p>
                <p className="text-secondary small mb-0">
                  The idea is to show how a real-world library or small business could
                  manage their catalog and user interactions with a clean, modern tech
                  stack.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

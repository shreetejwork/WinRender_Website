import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";

const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Products",
    to: "/products",
    children: [
      ["SMx Metal Detector", "/products/smx"],
      ["Elevating De-Duster", "/products/deduster"],
      ["Combo (MD+DD)", "/products/combo"],
      ["CLx Metal Detector", "/products/clx"],
    ],
  },
  // { label: "Downloads", to: "/downloads" },
  { label: "Contact", to: "/contact" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="site-shell">
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="WinRender Systems home">
            <span className="brand-logo">
              <img
                src="/assets/winrender-logo.png"
                alt="WinRender Systems LLP"
              />
              <span className="brand-tagline">
                Excellence in <span>Metal Detection</span> Technology
              </span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((item) =>
              item.children ? (
                <div className="nav-dropdown" key={item.label}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label} <ChevronDown size={14} />
                  </NavLink>
                  <div className="dropdown-panel">
                    {item.children.map(([label, to]) => (
                      <Link key={to} to={to}>
                        {label}
                        <ArrowUpRight size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </nav>
      )}

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <img
              className="footer-logo"
              src="/assets/wrs-footer-logo.png"
              alt="WinRender Systems"
            />
          </div>
          <div>
            <h4>Company</h4>
            <Link to="/about">About us</Link>
            {/* <Link to="/downloads">Downloads</Link> */}
          </div>
          <div>
            <h4>Products</h4>
            <Link to="/products/smx">SMx Metal Detector</Link>
            <Link to="/products/deduster">De-Dusting Systems</Link>
            <Link to="/products/combo">Combo (MD+DD)</Link>
            <Link to="/products/clx">CLx Metal Detector</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+919822017652">
              <Phone size={15} /> +91 98220 17652
            </a>
            <a href="mailto:sales@winrendersystems.com">
              <Mail size={15} /> sales@winrendersystems.com
            </a>
            <div className="footer-address">
              <MapPin size={15} />
              <div>
                <span>
                  <strong>Reg. Office:</strong> 6, Shilptula, S. No. 157/28,
                  D.P. Road, Aundh, Pune (MH) – 411 007 (India)
                </span>
                <span>
                  <strong>Works:</strong>201, Mahindrakar Complex, Above SBI, S.
                  No. 42/1, Warje-Malwadi, NDA Road, Pune (MH) – 411 058 (India)
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} WinRender Systems LLP.</span>
        </div>
      </footer>
    </div>
  );
}

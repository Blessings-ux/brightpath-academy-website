import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  ["/", "Home"], ["/about", "About"], ["/academics", "Academics"], ["/campus-life", "Campus Life"],
  ["/notices", "Notices"], ["/admissions", "Admissions"], ["/contact", "Contact"],
];

export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="topbar">
        <div className="container row">
          <span>BrightPath, Kutus &nbsp; +254 1234 567 890 &nbsp; info@brightpathacademy.edu</span>
          <span>Parent Portal &nbsp; Alumni</span>
        </div>
      </div>
      <header className="header">
        <div className="container row">
          <Link to="/" className="brand">
            <span className="logo" />
            <span><strong>BrightPath Academy</strong><small>Learn · Grow · Succeed</small></span>
          </Link>
          <button
            className="menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
          <nav id="main-nav" className={open ? "open" : ""}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
            ))}
            <Link to="/admissions" className="btn btn-red">Enquire Now</Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="container grid-footer">
          <div>
            <div className="brand light"><span className="logo" /><strong>BrightPath Academy</strong></div>
            <p>Nurturing young minds and shaping futures in Kutus, Kenya.</p>
          </div>
          <div><h4>Quick links</h4><Link to="/about">About us</Link><Link to="/academics">Academics</Link><Link to="/campus-life">Campus life</Link><Link to="/notices">Notices</Link></div>
          <div><h4>Admissions</h4><Link to="/admissions">Apply online</Link><Link to="/contact">Campus tour</Link><Link to="/admissions">Fees and dates</Link><Link to="/admissions">FAQ</Link></div>
          <div><h4>Contact</h4><span>BrightPath, Kutus</span><span>+254 1234 567 890</span><span>info@brightpathacademy.edu</span></div>
        </div>
        <div className="container copy">© 2026 BrightPath Academy. All rights reserved.</div>
      </footer>
    </>
  );
}
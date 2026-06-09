import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const navItems = [
  { name: "Products", path: "/products" },
  { name: "Solutions", path: "/solutiond" },
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
  { name: "Human Data", path: "/human data" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setOpen(false);
  };

  const scrollToConsultation = () => {
    setOpen(false);

    setTimeout(() => {
      const section = document.getElementById("consultation");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
  };

  return (
    <header
      className="
    fixed top-0 left-0 right-0 z-50
    transition-all duration-300
    bg-[rgb(var(--bg))]/80 backdrop-blur-xl "
    >
      <div className="mx-[3%] py-3">
        <div className="relative flex items-center justify-between">
          {/* LEFT: Logo */}
          <div className="flex items-center gap-3">
            <NavLink to="/" onClick={() => handleNavClick("/")}>
              <div className="logo h-10 w-40 bg-contain  mr-5 bg-no-repeat bg-left logo-black" />
            </NavLink>

            <div className="hidden md:flex items-center gap-10">
              <nav className="flex items-center gap-8 text-[14px] font-medium">
                {navItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={({ isActive }) =>
                      ` relative pb-1 transition ${
                        isActive
                          ? "text-[rgb(var(--primary-color))]"
                          : "text-black hover:text-[rgb(var(--primary-color))]"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </nav>
            </div>
          </div>

          {/* CENTER TEXT (dead center) */}
          {/* <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
      <NavLink to="/" onClick={() => handleNavClick("/")}>
        <h1
          className={`
            text-2xl tracking-[0.1em]  font-medium transition
            ${scrolled ? "text-[rgb(var(--text-dark))]" : "text-white"}
          `}
        >
          Unity Heights
        </h1>
        </NavLink>
      </div> */}

          {/* RIGHT NAV */}

          <div className="hidden md:flex items-center gap-4">
            <button className="btn-outline-primary px-4 py-2">
              Sign in
            </button>

            <button className="btn-primary px-4 py-2">
              Sign up
            </button>
          </div>

          {/* MOBILE BURGER */}
          <button
            onClick={() => setOpen(!open)}
            className={`
          md:hidden inline-flex items-center justify-center  px-3 py-2 text-xl font-medium transition
          ${scrolled ? "bg-[rgb(var(--bg-dark))]/0 text-black" : " text-white"}
        `}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden fixed left-0 right-0 top-[72px] z-[999] bg-[rgb(var(--bg))]/95 backdrop-blur-2xl shadow-xl">
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => handleNavClick(item.path)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[rgb(var(--text-dark))] text-white"
                      : "text-[rgb(var(--text-dark))] hover:bg-[rgb(var(--text-dark))]/10"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <button
              className="rounded-2xl px-4 py-2 text-sm font-medium text-white bg-[rgb(var(--bg-dark))] hover:opacity-90 transition"
              onClick={scrollToConsultation}
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

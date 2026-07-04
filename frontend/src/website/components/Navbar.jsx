import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Dumbbell } from "lucide-react";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Trainers", path: "/trainers" },
  { name: "Membership", path: "/plans" },
  { name: "Classes", path: "/classes" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const resize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-[#0B1120]/90 backdrop-blur-2xl shadow-2xl"
          : "bg-white/80 backdrop-blur-2xl border-b border-slate-200/50"
      }`}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}

        <Link
          to="/"
          className="group flex items-center gap-4"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B8CFF] via-[#7C3AED] to-[#22D3EE] text-white shadow-xl shadow-blue-500/30 transition duration-300 group-hover:rotate-6">

            <Dumbbell size={24} />

          </div>

          <div>

            <h2
             className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent"
            >
              FITCORE
            </h2>

            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
              Train Beyond Limits
            </p>

          </div>
        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-10 md:flex">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
            >
              {({ isActive }) => (
                <span
                  className={`relative text-[15px] font-medium transition duration-300 ${
                  isActive
  ? "text-violet-600"
  : "text-slate-700 hover:text-violet-600"
                  }`}
                >
                  {item.name}

                  <span
                    className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="rounded-2xl bg-gradient-to-r from-[#5B8CFF] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/30"
          >
            Join Now
          </Link>

        </nav>

        {/* Mobile Button */}

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl border border-slate-300 bg-white p-2.5 text-slate-700 shadow-lg transition hover:bg-slate-100 md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

            {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out md:hidden ${
          open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mb-5 rounded-3xl border border-white/10 bg-[#111827]/95 p-6 backdrop-blur-2xl shadow-2xl">

          <div className="flex flex-col gap-2">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#5B8CFF] to-[#7C3AED] text-white shadow-lg"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-2xl bg-gradient-to-r from-[#5B8CFF] to-[#7C3AED] py-3 text-center text-sm font-semibold text-white transition duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/20"
            >
              Join Now
            </Link>

          </div>

        </div>
      </div>

    </header>
  );
}
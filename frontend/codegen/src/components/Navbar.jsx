import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Gerar", path: "/generate" },
  { label: "Sobre", path: "/sobre" },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <header className="navbar bg-transparent px-6 fixed top-0 inset-x-0 z-50 backdrop-blur-xl">
      {/* Logo */}
      <div className="navbar-start">
        <NavLink to="/" className="text-xl font-bold tracking-tight">
          CodeGen
        </NavLink>
      </div>

      {/* Menu Desktop */}
      <nav className="navbar-center hidden lg:flex">
        <ul className="relative flex gap-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path} className="relative">
                <NavLink
                  to={item.path}
                  className={`
                    px-1 py-2 text-sm font-medium
                    transition-colors
                    hover:text-primary
                    ${isActive ? "text-primary" : "text-base-content/70"}
                  `}
                >
                  {item.label}
                </NavLink>

                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute left-0 -bottom-1 h-[3px] w-full bg-primary rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Ações */}
      <div className="navbar-end gap-2">
        {/* Mobile */}
        <div className="dropdown dropdown-end lg:hidden">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h7"
              />
            </svg>
          </label>
          <ul className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-44 gap-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

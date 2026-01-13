import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass =
    "px-4 py-2 rounded-full text-sm font-medium transition-all";

  const activeClass =
    "bg-blue-500 text-white";

  const inactiveClass =
    "text-gray-700 hover:bg-gray-200";

  return (
    <nav className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center items-center">

        {/* Right Side – Navigation Links */}
        <div className="flex gap-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/translator"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Task 1
          </NavLink>

          <NavLink
            to="/string_generator"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : inactiveClass}`
            }
          >
            Task 2
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

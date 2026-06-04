import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-6 text-lg">

      <Link to="/">Home</Link>

      <Link to="/blog">Blog</Link>

      <Link to="/about">About</Link>

      <Link to="/dashboard">Dashboard</Link>

    </nav>
  );
}

export default Navbar;
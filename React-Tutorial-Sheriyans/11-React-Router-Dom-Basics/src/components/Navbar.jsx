import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full p-3 flex text-md justify-between items-center gap-4">
      <logo>Logo</logo>
      <div className="flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

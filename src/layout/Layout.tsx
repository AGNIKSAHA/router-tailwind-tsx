
import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-900 text-white p-4 flex gap-6">
        <NavLink to="/" className="hover:text-orange-400">Home</NavLink>
        <NavLink to="/about" className="hover:text-orange-400">About</NavLink>
      </header>

      <main className="flex-1 p-8">
        <Outlet />
      </main>

      <footer className="bg-gray-100 text-center p-4">
        Tailwind + React Router + TSX
      </footer>
    </div>
  );
}

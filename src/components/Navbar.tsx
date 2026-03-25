import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { Hotel, User, LogOut, LayoutDashboard, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 text-heritage-burgundy font-serif font-bold text-2xl">
            <Hotel className="w-7 h-7" />
            <span>Heritage Grand</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 font-sans text-sm uppercase tracking-widest">
            <Link to="/rooms" className="text-slate-600 hover:text-heritage-olive transition-colors">Rooms</Link>
            {user ? (
              <div className="flex items-center gap-6">
                {user.role === "admin" && (
                  <Link to="/admin" className="flex items-center gap-1 text-slate-600 hover:text-heritage-olive transition-colors">
                    <ShieldCheck className="w-4 h-4" />
                    Admin
                  </Link>
                )}
                <Link to="/dashboard" className="flex items-center gap-1 text-slate-600 hover:text-heritage-olive transition-colors">
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
                <button onClick={logout} className="flex items-center gap-1 text-slate-600 hover:text-red-800 transition-colors cursor-pointer">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <Link to="/login" className="text-slate-600 hover:text-heritage-olive transition-colors">Login</Link>
                <Link to="/register" className="bg-heritage-olive text-white px-5 py-2 rounded-sm hover:bg-heritage-burgundy transition-colors">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

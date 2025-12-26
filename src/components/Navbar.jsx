import { Link, useNavigate, useLocation } from "react-router";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const loggedIn = sessionStorage.getItem("isLoggedIn") === "true";
    const email = sessionStorage.getItem("userEmail") || "";
    setIsLoggedIn(loggedIn);
    setUserEmail(email);
  }, [location]);

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    setUserEmail("");
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-brand-100/50 px-8 py-4 bg-white/90 backdrop-blur-xl shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:rotate-12 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <span className="text-2xl font-black text-brand-700 tracking-tight">FoundIt</span>
        </Link>

        <div className="hidden md:flex gap-10 text-sm font-bold text-brand-700/70 uppercase tracking-widest">
          <Link to="/items" className="hover:text-brand-500 transition-colors">View Items</Link>
          <Link to="/found" className="hover:text-brand-500 transition-colors">Report Found</Link>
          <Link to="/lost" className="hover:text-brand-500 transition-colors">Report Lost</Link>
          <Link to="/contact" className="hover:text-brand-500 transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-6">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-brand-400 uppercase hidden lg:block">Hello, {userEmail.split('@')[0]}</span>
              <button
                onClick={handleLogout}
                className="px-6 py-2.5 bg-brand-100 text-brand-700 text-sm font-bold rounded-xl hover:bg-red-50 hover:text-red-600 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-500/10 uppercase tracking-widest"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-brand-700 hover:text-brand-500 transition-colors uppercase tracking-widest">Login</Link>
              <Link
                to="/signup"
                className="px-6 py-2.5 bg-brand-600 text-white text-sm font-bold rounded-xl hover:bg-brand-700 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-brand-600/20 uppercase tracking-widest"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

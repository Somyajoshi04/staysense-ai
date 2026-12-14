import { Link, useNavigate } from "react-router-dom";
import { useCallback, useMemo } from "react";

function Navbar({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  
  const navLinkClass = useMemo(() => darkMode
    ? "text-slate-300 transition hover:text-white"
    : "text-slate-600 transition hover:text-slate-900", [darkMode]);

  const authData = useMemo(() => {
    if (typeof window === "undefined") return { token: null, user: null };
    try {
      return {
        token: localStorage.getItem("staysense_token"),
        user: JSON.parse(localStorage.getItem("staysense_user") || "null")
      };
    } catch {
      return { token: null, user: null };
    }
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem("staysense_token");
    localStorage.removeItem("staysense_user");
    navigate("/login");
  }, [navigate]);

  const handleDarkModeToggle = useCallback(() => {
    setDarkMode(prev => !prev);
  }, [setDarkMode]);

  return (
    <nav className={`mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 rounded-3xl border px-5 py-3 shadow-[0_0_40px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:rounded-full ${darkMode ? "border-white/10 bg-slate-900/70" : "border-emerald-200 bg-white/80"}`}>
      <Link to="/" className={`text-lg font-semibold tracking-tight ${darkMode ? "text-white" : "text-slate-900"}`}>
        <span className="mr-2 text-orange-500">◎</span>
        StaySense AI
      </Link>

      <div className="flex flex-wrap items-center gap-3 sm:gap-6">
        <Link to="/" className={navLinkClass}>Home</Link>
        <Link to="/about" className={navLinkClass}>About</Link>
        <Link to="/dashboard" className={navLinkClass}>Dashboard</Link>

        {authData.token ? (
          <div className="flex items-center gap-3">
            {authData.user?.email && (
              <span className={`hidden text-sm sm:inline ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                {authData.user.email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition ${darkMode ? "bg-white/10 text-white hover:bg-white/20" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className={navLinkClass}>Login</Link>
        )}

        <button
          onClick={handleDarkModeToggle}
          className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-medium transition hover:scale-105 ${darkMode ? "bg-white/10 text-white hover:bg-white/20" : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"}`}
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
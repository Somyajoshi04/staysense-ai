import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Toast from "../components/ui/Toast";
import { api } from "../services/api";

function Login({ darkMode, setDarkMode }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      if (mode === "login") {
        await api.login(email, password);
        setSuccessMessage("Welcome back!");
      } else {
        await api.register(email, password);
        setSuccessMessage("Account created successfully.");
      }
      setTimeout(() => navigate("/dashboard"), 500);
    } catch (err) {
      setError(err.message || "Authentication failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }, [mode, email, password, navigate]);

  return (
    <div className={`min-h-screen ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <section className={`mt-6 sm:mt-10 rounded-[2rem] border p-6 shadow-[0_0_60px_rgba(0,0,0,0.2)] sm:p-12 ${darkMode ? "border-white/10 bg-slate-900/70" : "border-emerald-100 bg-white/80"}`}>
          <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>Secure access</p>
          <h1 className={`mt-3 sm:mt-4 text-2xl font-semibold sm:text-3xl lg:text-4xl ${darkMode ? "text-white" : "text-slate-900"}`}>{mode === "login" ? "Sign in to StaySense AI" : "Create your StaySense AI account"}</h1>
          <p className={`mt-3 sm:mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            Use email and password authentication with JWT protection for your dashboard.
          </p>

          <div className="mt-6 sm:mt-8 flex gap-3">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold ${mode === "login" ? "bg-emerald-500 text-white" : "bg-white/10 text-slate-300"}`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold ${mode === "register" ? "bg-emerald-500 text-white" : "bg-white/10 text-slate-300"}`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 w-full space-y-4 sm:max-w-md">
            <div>
              <label className={`mb-2 block text-sm font-medium ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${darkMode ? "border-white/10 bg-slate-950/70 text-white" : "border-emerald-100 bg-white text-slate-900"}`}
              />
            </div>
            <div>
              <label className={`mb-2 block text-sm font-medium ${darkMode ? "text-slate-200" : "text-slate-700"}`}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength="8"
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${darkMode ? "border-white/10 bg-slate-950/70 text-white" : "border-emerald-100 bg-white text-slate-900"}`}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[48px] w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}
            </button>
          </form>

          {error && (
            <div className="mt-4">
              <Toast message={error} type="error" onClose={() => setError("")} />
            </div>
          )}
          {successMessage && (
            <div className="mt-4">
              <Toast message={successMessage} type="success" onClose={() => setSuccessMessage("")} />
            </div>
          )}
        </section>
      </div>

      <Footer darkMode={darkMode} />
    </div>
  );
}

export default Login;
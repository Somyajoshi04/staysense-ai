import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/ui/Loader";
import Toast from "../components/ui/Toast";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import ReviewCard from "../components/ReviewCard";
import AiReviewAssistant from "../components/AiReviewAssistant";
import { api } from "../services/api";

const EMPTY_FORM = {
  guestName: "",
  rating: 5,
  text: "",
  sentiment: "positive",
  themes: [],
};

function validateForm(formData) {
  const errors = {};

  if (!formData.guestName.trim()) {
    errors.guestName = "Guest name is required.";
  } else if (formData.guestName.trim().length < 2) {
    errors.guestName = "Guest name must be at least 2 characters.";
  }

  if (!formData.text.trim()) {
    errors.text = "Review text is required.";
  } else if (formData.text.trim().length < 10) {
    errors.text = "Review text should be at least 10 characters.";
  }

  const rating = Number(formData.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = "Rating must be between 1 and 5.";
  }

  return errors;
}

function Dashboard({ darkMode, setDarkMode }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [reviewsData, statsData, userData] = await Promise.all([
        api.getReviews(),
        api.getStats(),
        api.getCurrentUserFromServer().catch(() => ({ user: api.getCurrentUser() })),
      ]);

      setReviews(reviewsData.data);
      setStats(statsData.data);
      setUser(userData.user);
    } catch (err) {
      setError(err.message || "Unable to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFormChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        themes: checked ? [...prev.themes, value] : prev.themes.filter((theme) => theme !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  }, []);

  const handleSubmitReview = useCallback(
    async (e) => {
      e.preventDefault();

      const errors = validateForm(formData);
      setFormErrors(errors);
      if (Object.keys(errors).length > 0) {
        return;
      }

      try {
        setSubmitting(true);
        setError(null);

        const payload = {
          guestName: formData.guestName.trim(),
          rating: parseInt(formData.rating, 10),
          text: formData.text.trim(),
          sentiment: formData.sentiment,
          themes: formData.themes,
        };

        if (editingId) {
          await api.updateReview(editingId, payload);
          setSuccessMessage("Review updated successfully.");
        } else {
          await api.createReview(payload);
          setSuccessMessage("Review added successfully.");
        }

        setFormData(EMPTY_FORM);
        setFormErrors({});
        setEditingId(null);
        setShowForm(false);

        await fetchData();
      } catch (err) {
        setError(err.message || "Something went wrong while saving this review.");
      } finally {
        setSubmitting(false);
      }
    },
    [formData, editingId, fetchData]
  );

  const handleEditReview = useCallback((review) => {
    setFormData({
      guestName: review.guestName,
      rating: review.rating,
      text: review.text,
      sentiment: review.sentiment,
      themes: review.themes || [],
    });
    setFormErrors({});
    setEditingId(review._id || review.id);
    setShowForm(true);
  }, []);

  const handleRequestDelete = useCallback((id) => {
    setPendingDeleteId(id);
  }, []);

  const handleCancelDelete = useCallback(() => {
    if (deleting) return;
    setPendingDeleteId(null);
  }, [deleting]);

  const handleConfirmDelete = useCallback(async () => {
    if (!pendingDeleteId) return;
    try {
      setDeleting(true);
      await api.deleteReview(pendingDeleteId);
      setSuccessMessage("Review deleted.");
      setPendingDeleteId(null);
      await fetchData();
    } catch (err) {
      setError(err.message || "Unable to delete this review. Please try again.");
    } finally {
      setDeleting(false);
    }
  }, [pendingDeleteId, fetchData]);

  const handleCancelEdit = useCallback(() => {
    setFormData(EMPTY_FORM);
    setFormErrors({});
    setEditingId(null);
    setShowForm(false);
  }, []);

  const handleLogout = useCallback(() => {
    api.logout();
    navigate("/login");
  }, [navigate]);

  const reviewCount = useMemo(() => reviews.length, [reviews]);

  return (
    <div className={`min-h-screen ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
      <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <div className={`mt-6 sm:mt-8 rounded-[2rem] border p-4 sm:p-6 lg:p-8 shadow-[0_0_80px_rgba(0,0,0,0.2)] ${darkMode ? "border-white/10 bg-slate-900/70" : "border-emerald-100 bg-white/80"}`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>Live intelligence</p>
              <h1 className={`mt-2 text-2xl font-semibold sm:text-3xl lg:text-4xl ${darkMode ? "text-white" : "text-slate-900"}`}>StaySense AI dashboard</h1>
              <p className={`mt-3 max-w-2xl text-base leading-7 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                Review performance, sentiment health, and recent conversations in one refined workspace.
              </p>
              {user && (
                <p className={`mt-2 text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                  Signed in as: <span className={`font-medium ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>{user.email}</span>
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <div className={`rounded-full border px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm ${darkMode ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>
                Updated in real time
              </div>
              <button
                onClick={handleLogout}
                className={`min-h-[44px] rounded-full border px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold transition ${darkMode ? "border-slate-600 text-slate-300 hover:bg-slate-800" : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"}`}
              >
                Sign Out
              </button>
              <button
                onClick={() => {
                  if (editingId) {
                    handleCancelEdit();
                  } else {
                    setShowForm(!showForm);
                  }
                }}
                className="min-h-[44px] rounded-full bg-orange-500 px-3 py-2 sm:px-4 text-xs sm:text-sm font-semibold text-white transition hover:bg-orange-400"
              >
                {editingId ? "✕ Cancel Edit" : "+ Add Review"}
              </button>
            </div>
          </div>

          {showForm && (
            <div className={`mt-6 sm:mt-8 rounded-2xl border p-4 sm:p-6 ${darkMode ? "border-emerald-400/20 bg-slate-800/50" : "border-emerald-100 bg-emerald-50/30"}`}>
              <h2 className={`mb-4 sm:mb-6 text-lg font-semibold sm:text-xl ${darkMode ? "text-white" : "text-slate-900"}`}>{editingId ? "✎ Edit Review" : "Add New Review"}</h2>
              <form onSubmit={handleSubmitReview} noValidate className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Guest Name</label>
                  <input
                    type="text"
                    name="guestName"
                    value={formData.guestName}
                    onChange={handleFormChange}
                    placeholder="Enter guest name"
                    aria-invalid={Boolean(formErrors.guestName)}
                    className={`mt-2 w-full rounded-lg border px-4 py-2 transition ${formErrors.guestName ? "border-red-500" : darkMode ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none" : "border-emerald-200 bg-white text-slate-900 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"}`}
                  />
                  {formErrors.guestName && <p className="mt-1 text-sm text-red-500">{formErrors.guestName}</p>}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className={`block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Rating (1-5)</label>
                    <select
                      name="rating"
                      value={formData.rating}
                      onChange={handleFormChange}
                      className={`mt-2 w-full rounded-lg border px-4 py-2 transition ${darkMode ? "border-slate-600 bg-slate-700 text-white focus:border-emerald-400 focus:outline-none" : "border-emerald-200 bg-white text-slate-900 focus:border-emerald-400 focus:outline-none"}`}
                    >
                      <option value="1">1 ⭐</option>
                      <option value="2">2 ⭐</option>
                      <option value="3">3 ⭐</option>
                      <option value="4">4 ⭐</option>
                      <option value="5">5 ⭐</option>
                    </select>
                  </div>

                  <div>
                    <label className={`block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Sentiment</label>
                    <select
                      name="sentiment"
                      value={formData.sentiment}
                      onChange={handleFormChange}
                      className={`mt-2 w-full rounded-lg border px-4 py-2 transition ${darkMode ? "border-slate-600 bg-slate-700 text-white focus:border-emerald-400 focus:outline-none" : "border-emerald-200 bg-white text-slate-900 focus:border-emerald-400 focus:outline-none"}`}
                    >
                      <option value="positive">Positive</option>
                      <option value="neutral">Neutral</option>
                      <option value="negative">Negative</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Review Text</label>
                  <textarea
                    name="text"
                    value={formData.text}
                    onChange={handleFormChange}
                    placeholder="Write the review..."
                    rows="4"
                    aria-invalid={Boolean(formErrors.text)}
                    className={`mt-2 w-full rounded-lg border px-4 py-2 transition ${formErrors.text ? "border-red-500" : darkMode ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none" : "border-emerald-200 bg-white text-slate-900 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"}`}
                  />
                  {formErrors.text && <p className="mt-1 text-sm text-red-500">{formErrors.text}</p>}
                </div>

                <div>
                  <label className={`block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Themes</label>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {["food", "host", "cleanliness", "location", "value"].map((theme) => (
                      <label key={theme} className={`flex items-center gap-2 rounded-lg border px-4 py-2 cursor-pointer transition ${formData.themes.includes(theme) ? (darkMode ? "border-emerald-400 bg-emerald-400/10" : "border-emerald-400 bg-emerald-50") : (darkMode ? "border-slate-600 hover:border-slate-500" : "border-emerald-200 hover:border-emerald-300")}`}>
                        <input
                          type="checkbox"
                          name="themes"
                          value={theme}
                          checked={formData.themes.includes(theme)}
                          onChange={handleFormChange}
                          className="rounded"
                        />
                        <span className={`text-sm font-medium capitalize ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{theme}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[48px] flex-1 rounded-lg bg-orange-500 px-4 py-2 font-semibold text-white transition hover:bg-orange-400 disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : editingId ? "Update Review" : "Submit Review"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className={`min-h-[48px] flex-1 rounded-lg border px-4 py-2 font-semibold transition ${darkMode ? "border-slate-600 text-slate-300 hover:bg-slate-700" : "border-emerald-200 text-slate-700 hover:bg-emerald-50"}`}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {error && (
            <div className="mt-6">
              <Toast message={`Error: ${error}`} type="error" onClose={() => setError(null)} />
            </div>
          )}
          {successMessage && (
            <div className="mt-6">
              <Toast message={successMessage} type="success" onClose={() => setSuccessMessage(null)} />
            </div>
          )}

          {loading ? (
            <div className="mt-8"><Loader /></div>
          ) : (
            <>
              {stats && (
                <div className="mt-6 sm:mt-8 grid gap-4 grid-cols-2 lg:grid-cols-4">
                  <div className={`rounded-2xl border p-5 ${darkMode ? "border-white/10 bg-slate-800/80" : "border-emerald-100 bg-slate-50"}`}>
                    <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Total Reviews</p>
                    <p className={`mt-3 text-2xl font-semibold sm:text-3xl ${darkMode ? "text-white" : "text-slate-900"}`}>{stats.totalReviews}</p>
                  </div>
                  <div className={`rounded-2xl border p-5 ${darkMode ? "border-white/10 bg-slate-800/80" : "border-emerald-100 bg-slate-50"}`}>
                    <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Average Rating</p>
                    <p className={`mt-3 text-2xl font-semibold sm:text-3xl ${darkMode ? "text-white" : "text-slate-900"}`}>{stats.averageRating}/5</p>
                  </div>
                  <div className={`rounded-2xl border p-5 ${darkMode ? "border-white/10 bg-slate-800/80" : "border-emerald-100 bg-slate-50"}`}>
                    <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Positive</p>
                    <p className="mt-3 text-2xl font-semibold text-emerald-400 sm:text-3xl">{stats.sentimentCounts.positive}</p>
                  </div>
                  <div className={`rounded-2xl border p-5 ${darkMode ? "border-white/10 bg-slate-800/80" : "border-emerald-100 bg-slate-50"}`}>
                    <p className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Negative</p>
                    <p className="mt-3 text-2xl font-semibold text-orange-400 sm:text-3xl">{stats.sentimentCounts.negative}</p>
                  </div>
                </div>
              )}

              <AiReviewAssistant darkMode={darkMode} />

              <div className="mt-6 sm:mt-8">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h2 className={`text-xl font-semibold sm:text-2xl ${darkMode ? "text-white" : "text-slate-900"}`}>Recent reviews</h2>
                  <span className={`text-sm ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{reviewCount} items</span>
                </div>

                {reviewCount === 0 ? (
                  <EmptyState
                    title="No reviews yet"
                    description="Add your first guest review to start tracking sentiment and generating AI-powered replies."
                    actionLabel="+ Add Review"
                    onAction={() => setShowForm(true)}
                    darkMode={darkMode}
                  />
                ) : (
                  <div className="grid gap-4">
                    {reviews.map((review) => (
                      <ReviewCard
                        key={review._id || review.id}
                        review={review}
                        darkMode={darkMode}
                        onEdit={handleEditReview}
                        onDelete={handleRequestDelete}
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(pendingDeleteId)}
        title="Delete this review?"
        message="This action can't be undone. The review will be permanently removed."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        isProcessing={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        darkMode={darkMode}
      />

      <Footer darkMode={darkMode} />
    </div>
  );
}

export default Dashboard;

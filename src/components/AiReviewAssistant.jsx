import { useState, useCallback, useEffect } from "react";
import Toast from "./ui/Toast";
import { api } from "../services/api";

function AiReviewAssistant({ darkMode }) {
  const [reviewText, setReviewText] = useState("");
  const [variant, setVariant] = useState("balanced");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [streamingText, setStreamingText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const promptVariants = [
    { id: "balanced", label: "Balanced" },
    { id: "concise", label: "Concise" },
    { id: "insightful", label: "Insightful" }
  ];

  const runGeneration = useCallback(async () => {
    setError("");
    setResult(null);
    setStreamingText("");

    if (!reviewText.trim()) {
      setError("Please enter a review to summarise.");
      return;
    }

    setLoading(true);
    setIsStreaming(true);
    try {
      const response = await api.generateAiSummary(reviewText, variant);
      
      // Simulate streaming effect for better UX
      const fullSummary = response.data.summary || "";
      const fullReply = response.data.suggestedReply || "";
      
      let currentSummary = "";
      let currentReply = "";
      
      // Stream summary character by character
      for (let i = 0; i < fullSummary.length; i++) {
        currentSummary += fullSummary[i];
        setStreamingText({ summary: currentSummary, suggestedReply: "" });
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      
      // Stream reply character by character
      for (let i = 0; i < fullReply.length; i++) {
        currentReply += fullReply[i];
        setStreamingText({ summary: currentSummary, suggestedReply: currentReply });
        await new Promise(resolve => setTimeout(resolve, 20));
      }
      
      setResult(response.data);
      setStreamingText(null);
    } catch (err) {
      setError(err.message || "The AI assistant could not respond right now. Please try again.");
      setStreamingText(null);
    } finally {
      setLoading(false);
      setIsStreaming(false);
    }
  }, [reviewText, variant]);

  const handleSubmit = (event) => {
    event.preventDefault();
    runGeneration();
  };

  return (
    <div className={`mt-6 sm:mt-8 rounded-2xl border p-4 sm:p-6 ${darkMode ? "border-emerald-400/20 bg-slate-800/70" : "border-emerald-100 bg-emerald-50/40"}`}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.3em] ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>AI review assistant</p>
          <h2 className={`mt-2 text-xl font-semibold sm:text-2xl ${darkMode ? "text-white" : "text-slate-900"}`}>Summarise guest feedback and draft a reply</h2>
          <p className={`mt-2 max-w-2xl text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            Paste a guest review and let the AI turn it into a concise summary plus a polished host response.
          </p>
        </div>
        <div className={`rounded-full border px-2 py-1 sm:px-3 sm:py-1 text-xs sm:text-sm ${darkMode ? "border-slate-600 text-slate-300" : "border-emerald-200 text-emerald-700"}`}>
          Uses your configured AI provider
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 sm:mt-6 space-y-4">
        <div>
          <label className={`mb-2 block text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Review text</label>
          <textarea
            value={reviewText}
            onChange={(event) => setReviewText(event.target.value)}
            rows="5"
            disabled={loading}
            placeholder="Example: The host was friendly and the apartment was spotless. The location was perfect for exploring the city."
            className={`w-full rounded-xl border px-4 py-3 transition disabled:opacity-60 ${darkMode ? "border-slate-600 bg-slate-700 text-white placeholder-slate-400 focus:border-emerald-400 focus:outline-none" : "border-emerald-200 bg-white text-slate-900 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"}`}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <label className={`text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>Prompt style</label>
            <select
              value={variant}
              onChange={(event) => setVariant(event.target.value)}
              className={`rounded-lg border px-3 py-2 text-sm ${darkMode ? "border-slate-600 bg-slate-700 text-white" : "border-emerald-200 bg-white text-slate-900"}`}
            >
              {promptVariants.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-400 disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate AI Insight"}
          </button>
        </div>
      </form>

      {loading && (
        <div
          className={`mt-6 flex items-center gap-3 rounded-xl border px-4 py-4 ${darkMode ? "border-slate-600 bg-slate-900/70" : "border-emerald-100 bg-white"}`}
          role="status"
          aria-live="polite"
        >
          <span className="flex gap-1">
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.3s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-400 [animation-delay:-0.15s]" />
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-emerald-400" />
          </span>
          <span className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
            {isStreaming ? "Generating response…" : "Thinking through the review…"}
          </span>
        </div>
      )}

      {error && (
        <div className="mt-4 space-y-2">
          <Toast message={error} type="error" onClose={() => setError("")} />
          <button
            type="button"
            onClick={runGeneration}
            className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition ${darkMode ? "border-slate-600 text-slate-200 hover:bg-slate-800" : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"}`}
          >
            Try again
          </button>
        </div>
      )}

      {(result || streamingText) && (
        <div className={`mt-6 rounded-xl border p-4 ${darkMode ? "border-slate-600 bg-slate-900/70" : "border-emerald-100 bg-white"}`}>
          <div className="space-y-3">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>Summary</p>
              <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                {(streamingText?.summary || result?.summary || "")}
                {isStreaming && <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse" />}
              </p>
            </div>
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${darkMode ? "text-emerald-300" : "text-emerald-600"}`}>Suggested reply</p>
              <p className={`mt-2 text-sm leading-6 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                {(streamingText?.suggestedReply || result?.suggestedReply || "")}
                {isStreaming && !streamingText?.suggestedReply && <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse" />}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AiReviewAssistant;

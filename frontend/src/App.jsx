import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/chat";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(API_BASE_URL, { message: trimmed });
      const reply = response.data?.reply ?? "No reply from server.";
      const assistantMessage = { role: "assistant", content: reply };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      console.error(err);
      setError("Failed to reach the chatbot. Check backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-3xl h-[80vh] bg-slate-900/80 border border-slate-700 rounded-2xl shadow-2xl flex flex-col">
        <header className="px-6 py-4 border-b border-slate-700 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-white">AI Chatbot</h1>
            <p className="text-xs text-slate-400">
              Powered by Claude (Spring Boot + React)
            </p>
          </div>
          <span className="px-3 py-1 text-xs rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            Online
          </span>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {messages.length === 0 && (
            <div className="h-full flex items-center justify-center text-slate-500 text-sm">
              Start the conversation by typing a message below.
            </div>
          )}
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-indigo-600 text-white rounded-br-none"
                    : "bg-slate-800 text-slate-50 rounded-bl-none"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 mt-2">
              <span className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" />
              Claude is thinking...
            </div>
          )}
          {error && (
            <div className="mt-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-md px-3 py-2">
              {error}
            </div>
          )}
        </main>

        <form onSubmit={handleSend} className="border-t border-slate-700 p-4">
          <div className="flex items-end gap-3">
            <textarea
              rows={1}
              className="flex-1 resize-none rounded-xl bg-slate-800/80 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;


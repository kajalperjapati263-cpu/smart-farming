"use client";

import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState<
    { role: "user" | "ai"; text: string }[]
  >([]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false); // ✅ STEP 8: loading added

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;

    // user message add
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setInput("");

    // loading start
    setLoading(true);

    try {
      // API call
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      // AI reply add
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error: AI not responding" },
      ]);
    }

    // loading end
    setLoading(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      
      {/* Chat Messages */}
      <div className="h-96 overflow-y-auto border p-3 rounded mb-3 bg-white">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`mb-2 ${
              msg.role === "user" ? "text-right text-green-700" : "text-left text-gray-700"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {/* typing indicator */}
        {loading && (
          <div className="text-left text-gray-400 italic">
            AI is typing...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border flex-1 p-2 rounded"
          placeholder="Ask farming question..."
        />

        <button
          onClick={handleSend}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
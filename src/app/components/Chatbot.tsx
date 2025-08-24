"use client";
import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { role: "system", content: "You are a helpful assistant." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.reply) {
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    }
  };

  return (
    <div className="p-4 max-w-md mx-auto border rounded">
      <div className="h-64 overflow-y-auto border p-2 mb-2">
        {messages
          .filter((m) => m.role !== "system")
          .map((m, i) => (
            <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
              <p><b>{m.role}:</b> {m.content}</p>
            </div>
          ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border p-2 flex-1"
          placeholder="Type your message..."
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-500 text-white px-4 py-2"
        >
          {loading ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
}

"use client";
import { useState } from "react";
import styles from "./Chatbot.module.css";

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
    <div className={styles.container}>
      <div className={styles.messages}>
        {messages
          .filter((m) => m.role !== "system")
          .map((m, i) => (
            <div
              key={i}
              className={`${styles.message} ${
                m.role === "user" ? styles.user : styles.assistant
              }`}
            >
              <b>{m.role}:</b> {m.content}
            </div>
          ))}
      </div>

      <div className={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
          placeholder="Ask away..."
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className={styles.button}
        >
          {loading ? "..." : "➤"}
        </button>
      </div>
    </div>
  );
}

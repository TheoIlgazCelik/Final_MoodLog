"use client";
import { useState } from "react";
import styles from "./Chatbot.module.css";

export default function Chatbot() {
  const [messages, setMessages] = useState([ // Initial message
    { role: "assistant", content: "Hello! I’m your AI therapy companion. I’m here to provide support and listen to whatever is on your mind. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState(""); // For typewriter effect

  // Reflection/Check-in prompts
  const reflectionPrompts = [
    "How has your day been so far?",
    // "What was one thing that made you smile today?",
    // "Is there anything that’s been weighing on your mind?",
    // "How are you feeling emotionally right now?",
    // "What’s one small thing you’re grateful for today?",
  ];
  const [promptIndex, setPromptIndex] = useState(0);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    setTypingMessage(""); // Reset typewriter effect
    setMessages([...newMessages, { role: "assistant", content: "" }]);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.reply) {
      // Typewriter effect
       let index = 0;
       const fullText = data.reply;

       const interval = setInterval(() => {
        index++;
        
        setMessages((prev) => {
          const updated = [...prev];
          // Only update the LAST assistant message in place
          if (updated[updated.length - 1].role === "assistant") {
           updated[updated.length - 1] = {
            ...updated[updated.length - 1],
            content: fullText.slice(0, index),
         };
}
    return updated;
  });

        if (index === fullText.length) {
          clearInterval(interval);
          setLoading(false);

          // ✅ Only after typing finishes, add reflection prompt
          if (promptIndex < reflectionPrompts.length) {
            setTimeout(() => {
              setMessages((prev) => [
                ...prev,
                { role: "assistant", content: reflectionPrompts[promptIndex] },
              ]);
              setPromptIndex((prev) => prev + 1);
            }, 500); // small delay feels natural
          }
        }
      }, 25);
    } else {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h3>🤖 AI Therapy Companion</h3>
        <p>Your safe space for conversation</p>
      </div>

      {/* Messages */}
      <div className={styles.messages}>
  {messages.map((m, i) => {
    return (
      <div
        key={i}
        className={`${styles.messageRow} ${m.role === "user" ? styles.userRow : styles.assistantRow}`}
      >
        {/* Assistant avatar */}
        {m.role === "assistant" && (
          <div className={styles.avatar}>🤖</div>
        )}

        {/* Message bubble */}
        <div
          className={`${styles.message} ${m.role === "user" ? styles.user : styles.assistant}`}
        >
          {m.content}
        </div>

        {/* User avatar */}
        {m.role === "user" && (
          <div className={styles.avatar}>🧑</div>
        )}
      </div>
    );
  })}
</div>

      {/* Input */}
      <div className={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={styles.input}
          placeholder="Type your message here... Press Enter to send"
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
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

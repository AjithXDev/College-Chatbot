import { useState } from "react";
import "./Chatbot.css";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false); // bot typing animation

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const current = input;
    setInput("");
    setTyping(true);

    try {
  const response = await fetch("http://127.0.0.1:8000/chats", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: current })   // ✔ FIXED
  });

  const data = await response.json();
  setTyping(false);

  const botMsg = { sender: "bot", text: data.reply };
  setMessages((prev) => [...prev, botMsg]);
} catch {
  setTyping(false);
  setMessages((prev) => [...prev, { sender: "bot", text: "⚠️ Server issue." }]);
}

  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <div className="chatbot-launch" onClick={() => setOpen(true)}>
          💬
        </div>
      )}

      {/* FULL SCREEN CHATGPT UI */}
      {open && (
        <div className="chatbot-screen">
          <div className="chat-header">
            <span>AI Chat Assistant</span>
            <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.sender}`}>
                <div className="bubble">{msg.text}</div>
              </div>
            ))}

            {/* Typing Animation */}
            {typing && (
              <div className="chat-msg bot">
                <div className="bubble typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="chat-input">
            <input
              type="text"
              placeholder="Message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

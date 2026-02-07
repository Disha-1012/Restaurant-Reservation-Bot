import React, { useState } from "react";

const ChatPage = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome to our restaurant! I can help you book a table or check availability.",
    },
  ]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    setMessages((prev) => [...prev, { sender: "user", text: message }]);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { sender: "bot", text: data.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Server error. Please try again." },
      ]);
    }

    setMessage("");
  };

  /* ================= STYLES ================= */

  const pageStyle = {
    minHeight: "100vh",
    backgroundImage:
      "url('https://b.zmtcdn.com/data/pictures/8/20428478/22ecc11b26b202f25cba75cc70d28907.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  };

  const blurLayer = {
    position: "absolute",
    inset: 0,
    backdropFilter: "blur(3px)",
    backgroundColor: "rgba(0,0,0,0.45)",
    zIndex: 1,
  };

  const chatContainer = {
    position: "relative",
    zIndex: 2,
    width: "70vw",
    maxWidth: "900px",
    height: "85vh",
    borderRadius: "24px",
    backgroundColor: "rgba(255,255,255,0.96)",
    boxShadow: "0 35px 80px rgba(0,0,0,0.45)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  };

  const headerStyle = {
    padding: "22px",
    background: "linear-gradient(135deg, #ff6a00, #ee0979)",
    color: "#fff",
    textAlign: "center",
    fontSize: "20px",
  };

  const bodyStyle = {
    flex: 1,
    padding: "24px",
    overflowY: "auto",
    backgroundColor: "#f3f4f6",
    display: "flex",
    flexDirection: "column",
  };

  const footerStyle = {
    display: "flex",
    padding: "16px",
    borderTop: "1px solid #ddd",
    backgroundColor: "#fff",
  };

  const inputStyle = {
    flex: 1,
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "16px",
  };

  // 🖤 SEND BUTTON WITH BLACK BORDER
  const buttonStyle = {
    marginLeft: "14px",
    padding: "14px 22px",
    borderRadius: "12px",
    border: "2px solid #000000", // ✅ BLACK BORDER
    background: "linear-gradient(135deg, #ff6a00, #ee0979)",
    color: "#ffffff",
    fontSize: "16px",
    cursor: "pointer",
  };

  // 🟢 USER = GREEN | 🤖 BOT = GRAY
  const messageBubble = (sender) => ({
    padding: "14px 16px",
    borderRadius: "14px",
    maxWidth: "65%",
    backgroundColor: sender === "user" ? "#22c55e" : "#e5e7eb",
    color: sender === "user" ? "#fff" : "#000",
    fontSize: "15px",
    lineHeight: "1.5",
  });

  const messageRow = (sender) => ({
    display: "flex",
    justifyContent: sender === "user" ? "flex-end" : "flex-start",
    marginBottom: "16px",
  });

  /* ================= JSX ================= */

  return (
    <div style={pageStyle}>
      <div style={blurLayer}></div>

      <div style={chatContainer}>
        {/* Header */}
        <div style={headerStyle}>
          ✨ Cuisine Restaurant Bot
          <div style={{ fontSize: "14px", marginTop: "6px" }}>
            Book · Check availability · Get recommendations
          </div>
        </div>

        {/* Messages */}
        <div style={bodyStyle}>
          {messages.map((msg, index) => (
            <div key={index} style={messageRow(msg.sender)}>
              <div style={messageBubble(msg.sender)}>{msg.text}</div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div style={footerStyle}>
          <input
            type="text"
            placeholder="Ask for reservation..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            style={inputStyle}
          />
          <button onClick={sendMessage} style={buttonStyle}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

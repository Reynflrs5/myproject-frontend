import { useState, useEffect, useRef } from "react";
import { FaCommentDots } from "react-icons/fa";
import ProfileImg from "../assets/reynimg.png";
import "../css/Chatbot.css";

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi there! 👋🏻 I'm Reyn — a friendly 3rd-year student and aspiring web developer. Ask me anything about programming, web development, or tech career advice!",
      id: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Detect dark mode
  useEffect(() => {
    const checkDark = () => setIsDarkMode(document.body.classList.contains("dark-mode"));
    checkDark();
    window.addEventListener("click", checkDark);
    return () => window.removeEventListener("click", checkDark);
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input, id: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("http://192.168.100.96:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const botMessage = { sender: "bot", text: data.reply, id: Date.now() + 1 };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat API Error:", error);
      const errorMessage = {
        sender: "bot",
        text: "Oops! Something went wrong. Please try again.",
        id: Date.now() + 2,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chatbot-wrapper">
      {/* ✅ PILL BUTTON — SHOW ONLY WHEN CHAT IS CLOSED */}
      {!open && (
        <button
          className="chatbot-pill-button"
          style={{
            backgroundColor: isDarkMode ? "#fff" : "#0B092B",
            color: isDarkMode ? "#0B092B" : "#fff",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            transition: "all 0.3s ease",
          }}
          onClick={() => setOpen(true)}
        >
          <FaCommentDots
            className="pill-icon"
            style={{ marginRight: "8px", color: isDarkMode ? "#0B092B" : "#fff" }}
          />
          Chat with Reyn
        </button>
      )}

      {open && (
        <div
          className="chatbot-container"
          style={{
            backgroundColor: isDarkMode ? "#1E1E1E" : "#fafafa",
            color: isDarkMode ? "#fff" : "#000",
            borderRadius: "20px",
            width: "360px",
            maxWidth: "90vw",
            boxShadow: "0 12px 25px rgba(0,0,0,0.35)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            transition: "all 0.3s ease",
          }}
        >
          {/* Header */}
          <div
            className="chatbot-header"
            style={{
              backgroundColor: "#0B092B",
              color: "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 15px",
              fontWeight: "600",
              fontSize: "15px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src={ProfileImg}
                alt="Reyn"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "2px solid #fff",
                }}
              />
              <div>
                <div>Reyn</div>
                <div style={{ fontSize: "11px", color: "#4cd137" }}>● Online</div>
              </div>
            </div>

            {/* ✅ X BUTTON — ONLY EXIT BUTTON */}
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "#fff",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            className="chatbot-body"
            style={{
              display: "flex",
              flexDirection: "column",
              height: "450px",
              justifyContent: "space-between",
            }}
          >
            <div
              className="chatbot-messages"
              style={{
                padding: "15px",
                overflowY: "auto",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    maxWidth: "75%",
                    alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                    gap: "10px",
                  }}
                >
                  {msg.sender === "bot" && (
                    <img
                      src={ProfileImg}
                      alt="Bot"
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        flexShrink: 0,
                        border: "2px solid #0B092B",
                      }}
                    />
                  )}

                  <div
                    style={{
                      padding: "10px 16px",
                      borderRadius: "20px",
                      backgroundColor:
                        msg.sender === "user"
                          ? "#0B092B"
                          : isDarkMode
                          ? "#2C2C2C"
                          : "#e0e0e0",
                      color: msg.sender === "user" ? "#fff" : isDarkMode ? "#fff" : "#000",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                      wordBreak: "break-word",
                    }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "10px",
                    maxWidth: "75%",
                    alignSelf: "flex-start",
                  }}
                >
                  <img
                    src={ProfileImg}
                    alt="Typing"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      flexShrink: 0,
                      border: "2px solid #0B092B",
                    }}
                  />
                  <div
                    style={{
                      padding: "8px 12px",
                      borderRadius: "20px",
                      backgroundColor: isDarkMode ? "#2C2C2C" : "#e0e0e0",
                      color: isDarkMode ? "#fff" : "#000",
                      fontStyle: "italic",
                      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                    }}
                  >
                    Reyn is typing...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div
              className="chatbot-input"
              style={{
                display: "flex",
                padding: "12px 15px",
                borderTop: isDarkMode ? "1px solid #555" : "1px solid #ccc",
                backgroundColor: isDarkMode ? "#1E1E1E" : "#fafafa",
              }}
            >
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={{
                  flex: 1,
                  padding: "10px 16px",
                  borderRadius: "25px",
                  border: "1px solid #ccc",
                  outline: "none",
                  backgroundColor: isDarkMode ? "#2A2A2A" : "#fff",
                  color: isDarkMode ? "#fff" : "#000",
                  fontSize: "14px",
                  transition: "all 0.3s ease",
                }}
              />
              <button
                onClick={handleSend}
                style={{
                  marginLeft: "10px",
                  padding: "10px 18px",
                  borderRadius: "25px",
                  border: "none",
                  backgroundColor: "#0B092B",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                  transition: "all 0.3s ease",
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;

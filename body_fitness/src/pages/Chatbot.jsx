import React, { useState } from "react";
import API from "../api";
import "../styles/chatbot.css";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [open, setOpen] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return; // don't send empty messages

    const userMsg = { sender: "user", text: message };
    setChat([...chat, userMsg]);

    try {
      const res = await API.post("chatbot/", { message });
      const botMsg = { sender: "bot", text: res.data.bot };
      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      console.log(err);
      const botMsg = { sender: "bot", text: "Error: Could not get response" };
      setChat((prev) => [...prev, botMsg]);
    }

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // prevent new line
      sendMessage();
    }
  };

  return (
    <>
      <div className="chatbot-button" onClick={() => setOpen(!open)}>
        💬
      </div>

      {open && (
        <div className="chat-container">
          <div className="chat-box">
            {chat.map((msg, idx) => (
              <div
                key={idx}
                className={msg.sender === "user" ? "user-msg" : "bot-msg"}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={handleKeyDown}
            />
            {/* optional small button, can hide */}
            <button
              onClick={sendMessage}
              disabled={!message.trim()}
              style={{ display: "none" }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
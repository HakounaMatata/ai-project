import { useState } from "react";
import { generateText, generateImage } from "./api";
import "./index.css";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [type, setType] = useState("text");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = {
      id: Date.now(),
      role: "user",
      type,
      content: input.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      if (type === "text") {
        const reply = await generateText(userMsg.content);
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "assistant", type: "text", content: reply },
        ]);
      } else {
        const imgUrl = generateImage(userMsg.content);
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, role: "assistant", type: "image", content: imgUrl },
        ]);
      }
    } catch {
      alert("Error generating response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>AI Chat (Text + Image)</header>

      <div className="chat">
        {messages.length === 0 && (
          <div className="empty">Start chatting...</div>
        )}
        {messages.map((msg) => (
          <div key={msg.id} className={`bubble ${msg.role}`}>
            {msg.type === "text" ? (
              msg.content
            ) : (
              <img src={msg.content} alt="Generated" />
            )}
          </div>
        ))}
        {loading && <div className="assistant bubble">Typing...</div>}
      </div>

      <form onSubmit={handleSend} className="input-box">
        <div className="type-switch">
          <button
            type="button"
            className={type === "text" ? "active" : ""}
            onClick={() => setType("text")}
            disabled={loading}
          >
            Text
          </button>
          <button
            type="button"
            className={type === "image" ? "active" : ""}
            onClick={() => setType("image")}
            disabled={loading}
          >
            Image
          </button>
        </div>

        <div className="input-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              type === "text"
                ? "Ask me anything..."
                : "Describe the image you want..."
            }
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </div>
      </form>
    </div>
  );
}

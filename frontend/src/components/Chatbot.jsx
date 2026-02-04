import React, { useState } from "react";
import Message from "./Message";
import QuickReplies from "./QuickReplies";
import "../styles.css";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 I’m AmplifyEase Assistant. May I know your name?" }
  ]);

  const [input, setInput] = useState("");
  const [step, setStep] = useState("askName");
  const [userData, setUserData] = useState({ name: "", email: "" });

  const handleUserMessage = (text) => {
    setMessages(prev => [...prev, { sender: "user", text }]);

    if (step === "askName") {
      setUserData(prev => ({ ...prev, name: text }));
      setStep("askEmail");

      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          { sender: "bot", text: `Nice to meet you, ${text}! 😊 Can you share your email?` }
        ]);
      }, 600);

    } else if (step === "askEmail") {
      setUserData(prev => ({ ...prev, email: text }));
      setStep("chat");

      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          { sender: "bot", text: "Thanks! How can I help you today?" }
        ]);
      }, 600);

    } else {
      botReply(text);
    }
  };

  const botReply = (text) => {
    let reply = "Sorry, I didn’t understand that.";

    if (text.toLowerCase().includes("pricing")) {
      reply = "Our pricing starts from ₹999/month.";
    } else if (text.toLowerCase().includes("demo")) {
      reply = "Sure! Please share your email and our team will contact you.";
    } else if (text.toLowerCase().includes("contact")) {
      reply = "You can contact us at support@amplifyease.com";
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: "bot", text: reply }]);
    }, 600);
  };

  const sendMessage = () => {
    if (input.trim() === "") return;
    handleUserMessage(input);
    setInput("");
  };

  return (
    <div className="chatbot-container">
      <div className="chat-window">
        {messages.map((msg, i) => (
          <Message key={i} sender={msg.sender} text={msg.text} />
        ))}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

      <QuickReplies onSelect={handleUserMessage} />
    </div>
  );
};

export default Chatbot;

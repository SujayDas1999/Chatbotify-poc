import { useState } from "react";
import ChatbotIcon from "./ChatbotIcon";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const ChatBot = ({ sendDataToParent }) => {
  const [message, setMessage] = useState([
    { id: 1, sender: "bot", text: "Hi there! how can I help you" },
    { id: 2, sender: "user", text: "Yo who are you" },
    { id: 3, sender: "bot", text: "I am developed by CommSec" },
  ]);

  const showChatUi = false;

  const [userInput, setUserInput] = useState("");

  const addMessage = () => {
    setMessage((prevState) => [
      ...prevState,
      {
        id: Date.now(),
        sender: "user",
        text: userInput,
      },
    ]);

    const thinkingId = "thinking";
    setMessage((prev) => [
      ...prev,
      { id: thinkingId, sender: "bot", thinking: true },
    ]);
    setUserInput("");

    setTimeout(() => {
      setMessage((prev) =>
        prev.map((msg) => {
          if (msg.id === thinkingId) {
            return addBotMessage();
          } else return msg;
        })
      );
    }, 2000);
  };

  const addBotMessage = (text) => {
    return { id: Date.now(), sender: "bot", text: "Your mm is mine" };
  };

  const hideChatBot = () => {
    sendDataToParent(!showChatUi);
  };

  return (
    <div className="container">
      <div className="chatbot-popup">
        {/** Chat bot header */}
        <div className="chat-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
          </div>
          <button onClick={hideChatBot} class="material-symbols-outlined">
            keyboard_arrow_down
          </button>
        </div>
        {/** Chatbot Body */}
        <div className="chat-body">
          {message.map((msg) => {
            return (
              <>
                {msg.sender === "bot" && (
                  <div className="message bot-message">
                    <ChatbotIcon />
                    <p className="message-text">
                      {msg.thinking ? <Skeleton width={80} /> : msg.text}
                    </p>
                  </div>
                )}
                {msg.sender === "user" && (
                  <div className="message user-message">
                    <p className="message-text"> {msg.text}</p>
                  </div>
                )}
              </>
            );
          })}
        </div>
        <div className="chat-footer">
          <form action="#" className="chat-form">
            <input
              type="text"
              value={userInput}
              placeholder="Message"
              className="message-input"
              onChange={(e) => setUserInput(e.target.value)}
            ></input>
            <button onClick={addMessage}>{"Send"}</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatBot;

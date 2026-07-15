import React, { useState } from "react";
import API from "../services/api";

function Chat() {

  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);


  const sendMessage = async () => {

    if (!message) return;


    const userMessage = {
      role: "user",
      text: message,
    };


    setChats((prev) => [...prev, userMessage]);


    try {

      const response = await API.post("/chat", {
        message,
      });


      const aiMessage = {
        role: "ai",
        text: response.data.reply,
      };


      setChats((prev) => [...prev, aiMessage]);


    } catch (error) {

      setChats((prev) => [
        ...prev,
        {
          role: "ai",
          text: "AI response error",
        },
      ]);

    }


    setMessage("");

  };


  return (

    <div className="chat-container">

      <h1>🤖 Chat AI</h1>


      <div className="chat-box">


        {chats.map((chat, index) => (

          <div
            key={index}
            className={chat.role === "user" ? "user-chat" : "ai-chat"}
          >

            {chat.text}

          </div>

        ))}


      </div>


      <div>

        <input

          type="text"

          placeholder="Ask anything..."

          value={message}

          onChange={(e)=>setMessage(e.target.value)}

        />


        <button onClick={sendMessage}>
          Send
        </button>

      </div>


    </div>

  );

}

export default Chat;
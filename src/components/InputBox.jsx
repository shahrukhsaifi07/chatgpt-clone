import React, { useState } from "react";

export default function InputBox({ messages, setMessages, setIsTyping }) {
  const [input, setInput] = useState("");
  const sendMessage = async () => {
    if (input.trim() === "") return;
    const userMessage = {
      role: "user",
      content: input,
    };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);
    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: input,
        }),
      });
      const data = await response.json();
      const botReply = {
        role: "bot",
        content: data.reply,
      };
      setMessages((prev) => [...prev, botReply]);
    } catch (error) {
      console.log("Error", error);
    }
    setIsTyping(false);
    // setTimeout(() => {
    //   const botReply = {
    //     role: "bot",
    //     content: "This is a demo AI response 🤖",
    //   };
    //   setMessages((prev) => [...prev, botReply]);
    //   setIsTyping(false);
    // }, 1500);
  };
  return (
    <div className="p-4 border-t border-gray-700 flex gap-2">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            sendMessage();
          }
        }}
        type="text"
        placeholder="Send a message..."
        className="w-full p-3 rounded bg-gray-800 outline-none"
      />
      {/* <button onClick={setMessage} className="bg-blue-600 px-4 rounded">
        Send
      </button> */}
    </div>
  );
}

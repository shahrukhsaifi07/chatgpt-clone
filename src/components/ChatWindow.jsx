import React, { useEffect, useRef } from "react";
import Message from "./Message";

export default function ChatWindow({ messages, isTyping }) {
  const bottomRef = useRef(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 p-6 overflow-y-auto space-y-4">
      {messages.map((msg, index) => (
        <Message key={index} role={msg.role} content={msg.content} />
      ))}
      {isTyping && (
        <div className="flex justify-start">
          <div className="bg-gray-700 p-3 rounded max-w-xs animate-pulse">
            Bot is typing...
          </div>
        </div>
      )}
      <div ref={bottomRef}></div>
    </div>
  );
}

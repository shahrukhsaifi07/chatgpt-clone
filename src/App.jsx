import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import InputBox from "./components/InputBox";
import Sidebar from "./components/Sidebar";

function App() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  return (
    <div className="h-screen flex bg-gray-900 text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Messages */}
        <ChatWindow messages={messages} isTyping={isTyping} />

        {/* Input Area */}
        <InputBox
          setMessages={setMessages}
          messages={messages}
          setIsTyping={setIsTyping}
        />
      </div>
    </div>
  );
}

export default App;

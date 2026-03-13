import React from "react";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 p-4">
      <h2 className="text-xl font-bold mb-4">Chats</h2>
      <button className="w-full bg-gray-700 p-2 rounded"> + New Chat</button>
    </div>
  );
}

export default Sidebar;

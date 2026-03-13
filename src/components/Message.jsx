function Message({ role, content }) {
  return (
    <div
      className={`flex items-start gap-3 ${role === "user" ? "justify-end" : "justify-start"}`}
    >
      {role === "bot" && (
        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-sm">
          🤖
        </div>
      )}

      <div
        className={`p-3 rounded-lg max-w-xs ${
          role === "user" ? "bg-blue-600" : "bg-gray-700"
        }`}
      >
        {content}
      </div>

      {role === "user" && (
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm">
          🙂
        </div>
      )}
    </div>
  );
}

export default Message;

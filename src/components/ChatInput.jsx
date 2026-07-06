import { Button } from "antd";
import { IoSend } from "react-icons/io5";

const ChatInput = ({
  input,
  setInput,
  onSend,
}) => {
  return (
    <div className="border-t border-gray-300 bg-white p-3 sm:p-4">
      <div className="flex items-center gap-2 rounded-full border border-gray-300 bg-white px-2 py-2 shadow-sm">

        <input
          type="text"
          placeholder="Ask anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSend();
            }
          }}
          className="
            flex-1
            bg-transparent
            border-none
            outline-none
            px-2
            text-sm
            sm:text-base
            placeholder:text-gray-400
          "
        />

        <Button
          type="primary"
          shape="circle"
          icon={<IoSend />}
          onClick={onSend}
        />

      </div>
    </div>
  );
};

export default ChatInput;
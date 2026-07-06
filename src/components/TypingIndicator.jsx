import { Avatar } from "antd";
import { RiRobot2Fill } from "react-icons/ri";

const TypingIndicator = () => {
  return (
    <div className="flex items-start gap-2">

      <Avatar
        size={{ xs: 30, sm: 34, md: 38 }}
        className="bg-blue-600"
        icon={<RiRobot2Fill />}
      />

      <div
        className="
          bg-white
          rounded-2xl
          rounded-tl-sm
          shadow
          px-4
          py-3
        "
      >
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></span>
          <span
            className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
            style={{ animationDelay: "0.2s" }}
          ></span>
          <span
            className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>
      </div>

    </div>
  );
};

export default TypingIndicator;
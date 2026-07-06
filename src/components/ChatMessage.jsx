import { Avatar, Typography } from "antd";
import { RiRobot2Fill } from "react-icons/ri";
import { FaUser } from "react-icons/fa";

import ChatOption from "./ChatOption";

const { Text } = Typography;

const ChatMessage = ({ message, onOptionClick }) => {
  // ==========================
  // User Message
  // ==========================
  if (message.type === "user") {
    return (
      <div className="flex justify-end">
        <div className="flex items-end gap-2 max-w-full">

          <div
            className="
              bg-blue-600
              text-white
              rounded-2xl
              rounded-br-sm
              px-3
              py-2.5
              sm:px-4
              sm:py-3
              shadow
              max-w-[75%]
              sm:max-w-[80%]
              wrap-break-word
            "
          >
            <Text className="text-white! whitespace-pre-wrap">
              {message.text}
            </Text>
          </div>

          <Avatar
            size={{ xs: 30, sm: 34, md: 38 }}
            className="bg-blue-600 shrink-0"
            icon={<FaUser />}
          />
        </div>
      </div>
    );
  }

  // ==========================
  // Bot Message
  // ==========================

  return (
    <div className="w-full">

      <div className="flex items-start gap-2 max-w-full">

        <Avatar
          size={{ xs: 30, sm: 34, md: 38 }}
          className="bg-blue-600 shrink-0"
          icon={<RiRobot2Fill />}
        />

        <div
          className="
            bg-white
            rounded-2xl
            rounded-tl-sm
            px-3
            py-2.5
            sm:px-4
            sm:py-3
            shadow
            max-w-[80%]
            wrap-break-word
          "
        >
          <Text className="whitespace-pre-wrap text-gray-700">
            {message.node.message}
          </Text>
        </div>

      </div>

      {/* Options */}

      {message.node.options?.length > 0 && (
        <div
          className="
            ml-10
            sm:ml-12
            mt-3
            flex
            flex-col
            gap-2
          "
        >
          {message.node.options.map((option) => (
            <ChatOption
              key={option.label}
              option={option}
              disabled={message.selected}
              onClick={onOptionClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ChatMessage;
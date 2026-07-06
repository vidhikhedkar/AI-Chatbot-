import { Button } from "antd";
import { RightOutlined } from "@ant-design/icons";
import {
  FaRegCommentDots,
  FaCanadianMapleLeaf,
  FaPassport,
  FaGraduationCap,
  FaFileAlt,
  FaMoneyBillWave,
  FaPenNib,
  FaClipboardList,
  FaUniversity,
  FaUserTie,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

const iconMap = {
  FaRegCommentDots,
  FaCanadianMapleLeaf,
  FaPassport,
  FaGraduationCap,
  FaFileAlt,
  FaMoneyBillWave,
  FaPenNib,
  FaClipboardList,
  FaUniversity,
  FaUserTie,
  FaClock,
  FaPaperPlane,
};

const ChatOption = ({ option, onClick, disabled }) => {
  const Icon = iconMap[option.icon];

  return (
    <Button
      block
      disabled={disabled}
      onClick={() => onClick(option)}
      className="
        h-auto!
        min-h-12!
        py-3!
        px-4!
        rounded-xl!
        border-blue-200!
        hover:border-blue-500!
        hover:text-blue-600!
        hover:bg-blue-50!
        shadow-sm!
        transition-all
        duration-200
      "
    >
      <div className="flex items-center justify-between w-full">
        {/* Left Side */}
        <div className="flex items-center gap-3 min-w-0">
          {Icon && (
            <Icon
              className="text-blue-600 text-base sm:text-lg shrink-0"
            />
          )}

          <span className="text-sm sm:text-base text-left truncate">
            {option.label}
          </span>
        </div>

        {/* Right Arrow */}
        <RightOutlined className="text-gray-400 text-xs shrink-0" />
      </div>
    </Button>
  );
};

export default ChatOption;
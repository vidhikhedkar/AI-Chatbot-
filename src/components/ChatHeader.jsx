import { Avatar, Badge, Tooltip } from "antd";
import { RiRobot2Fill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { MdRefresh } from "react-icons/md";

const ChatHeader = ({ onClose, onReset }) => {
    return (
        <div className="bg-[#0D47A1] text-white flex items-center justify-between px-3 sm:px-4 md:px-5 py-3 sm:py-4 rounded-t-3xl">

            {/* Left Section */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">

                <Badge dot color="#22c55e">
                    <Avatar
                        size={{ xs: 38, sm: 42, md: 46 }}
                        className="bg-white shrink-0"
                        icon={<RiRobot2Fill className="text-[#0D47A1]" />}
                    />
                </Badge>

                <div className="min-w-0">
                    <h2 className="font-semibold text-sm sm:text-base md:text-lg truncate">
                        GlobalPath Education
                    </h2>

                    <p className="text-[11px] sm:text-xs text-blue-100 truncate">
                        Online
                    </p>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">

                <Tooltip title="Restart Chat">
                    <button
                        onClick={onReset}
                        className="p-2 rounded-full hover:bg-white/20 transition cursor-pointer"
                    >
                        <MdRefresh className="text-lg sm:text-xl" />
                    </button>
                </Tooltip>

                <Tooltip title="Close">
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-white/20 transition cursor-pointer"
                    >
                        <IoClose className="text-xl sm:text-2xl" />
                    </button>
                </Tooltip>

            </div>

        </div>
    );
};

export default ChatHeader;
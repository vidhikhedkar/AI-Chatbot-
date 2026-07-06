import { useState } from "react";
import { BsChatDotsFill } from "react-icons/bs";
import ChatBot from "./ChatBot";

function FloatingChatButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Chatbot popup */}
            {open && (
                <div className="fixed bottom-4 right-4 z-50">
                    <ChatBot onClose={() => setOpen(false)} />
                </div>
            )}

            {/* Floating Button */}
            {!open && (
                <button
                    onClick={() => setOpen(true)}
                    className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 cursor-pointer flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-600  text-white shadow-xl hover:bg-blue-700 hover:scale-105 transition-all duration-300"
                >
                    <BsChatDotsFill className="text-xl" />
                </button>
            )}
        </>
    );
}

export default FloatingChatButton;
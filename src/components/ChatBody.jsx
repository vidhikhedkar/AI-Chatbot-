import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

const ChatBody = ({
  messages,
  typing,
  onOptionClick,
}) => {
  const chatBodyRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (chatBodyRef.current) {
        chatBodyRef.current.scrollTo({
          top: chatBodyRef.current.scrollHeight,
          behavior: "smooth",
        });
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [messages, typing]);

  return (
    <div
      ref={chatBodyRef}
      className="
        flex-1
        overflow-y-auto
        bg-slate-100
        px-3
        sm:px-4
        md:px-5
        py-3
        sm:py-4
        space-y-4
        sm:space-y-5
        scroll-smooth
      "
    >
      {messages.map((message, index) => (
        <ChatMessage
          key={index}
          message={message}
          onOptionClick={onOptionClick}
        />
      ))}

      {typing && <TypingIndicator />}
    </div>
  );
};

export default ChatBody;
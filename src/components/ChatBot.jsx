import { useState } from "react";
import { message } from "antd";
import flow from "../data/chatbotFlow.json";
import ChatHeader from "./ChatHeader";
import ChatBody from "./ChatBody";
import ChatInput from "./ChatInput";
import { useNavigate } from "react-router-dom";

const ChatBot = ({ onClose }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  
  const [messages, setMessages] = useState([
    {
      type: "bot",
      node: flow.welcome,
    },
  ]);

  const [input, setInput] = useState("");

  const [typing, setTyping] = useState(false);

  //-------------------------------------------------

  const showNode = (key) => {
    if (!flow[key]) return;

    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          node: flow[key],
        },
      ]);
    }, 700);
  };

  //-------------------------------------------------

  const handleOptionClick = (option) => {
    setMessages((prev) => {

      const updated = [...prev];

      const lastBot = [...updated]
        .reverse()
        .find(x => x.type === "bot");

      if (lastBot) {
        lastBot.selected = true;
      }

      updated.push({
        type: "user",
        text: option.label
      });

      return updated;

    });

    if (option.next) {
      showNode(option.next);
    }

    if (option.action === "contact") {
      messageApi.success({
        content: "Our counselor will contact you shortly.",
        duration: 2,
      });
    }

    if (option.action === "apply") {
      messageApi.success({
        content: "Redirecting to application page...",
        duration: 2,
      });

      setTimeout(() => {
        navigate("/apply");
      }, 800);
    }
  };

  //-------------------------------------------------
  const resetChat = () => {
    setTyping(false);
    setInput("");

    setMessages([
      {
        type: "bot",
        node: flow.welcome,
      },
    ]);
  };




  const handleSend = () => {
    if (!input.trim()) return;

    const text = input.toLowerCase().trim();

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: input,
      },
    ]);

    // Clear input
    setInput("");

    // Show typing
    setTyping(true);

    setTimeout(() => {
      setTyping(false);

      if (text.includes("canada")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.study_canada,
          },
        ]);
      } else if (text.includes("visa")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.student_visa,
          },
        ]);
      } else if (text.includes("scholar")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.scholarships,
          },
        ]);
      } else if (text.includes("fee")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.fees,
          },
        ]);
      } else if (text.includes("document")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.documents,
          },
        ]);
      } else if (text.includes("ielts") || text.includes("pte")) {
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: flow.ielts,
          },
        ]);
      } else {
        // Unknown question
        setMessages((prev) => [
          ...prev,
          {
            type: "bot",
            node: {
              message:
                "😔 Sorry, I couldn't understand your question.\n\n Please choose one of the topics below.",
              options: [],
            },
          },
          {
            type: "bot",
            node: flow.popular,
          },
        ]);
      }
    }, 700);
  };
  //-------------------------------------------------

  return (
    <>
      {contextHolder}

      <div
        className=" w-70 sm:w-95 md:w-90 h-[85vh] max-h-175  min-h-125  bg-white rounded-3xl   shadow-2xl overflow-hidden flex  flex-col "
      >
        <ChatHeader
          onClose={onClose}
          onReset={resetChat}
        />

        <ChatBody
          messages={messages}
          typing={typing}
          onOptionClick={handleOptionClick}
        />

        <ChatInput
          input={input}
          setInput={setInput}
          onSend={handleSend}
        />
      </div>
    </>
  );
};

export default ChatBot;
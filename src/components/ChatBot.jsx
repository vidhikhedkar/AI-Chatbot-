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
  const [isContactForm, setIsContactForm] = useState(false);
  const [contactStep, setContactStep] = useState(0);
  const [contactData, setContactData] = useState({
    name: "",
    mobile: "",
    email: "",
  });


  const [messages, setMessages] = useState([
    {
      type: "bot",
      node: flow.welcome,
    },
  ]);

  const [input, setInput] = useState("");

  const [typing, setTyping] = useState(false);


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

    // if (option.action === "contact") {
    //   messageApi.success({
    //     content: "Our counselor will contact you shortly.",
    //     duration: 2,
    //   });
    // }

    if (option.action === "contact") {
      setIsContactForm(true);
      setContactStep(1);

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          node: {
            message: "Please enter your Name.",
            options: [],
          },
        },
      ]);
    }

    if (option.action === "apply") {
      messageApi.success({
        content: "Redirecting to application page...",
        duration: 2,
      });

      setTimeout(() => {
        onClose?.(); // 👈 close chatbot first
        navigate("/apply"); // 👈 then navigate
      }, 800);
    }
  };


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


  const saveContact = async (data) => {
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbzCJuTGEGa6xaGaguQ4PUMdbiso4Mf8lvDFlvMO_Ak_WSPm-5TwviI4WbxC8sFlhlVp/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      console.log("Sent successfully");
    } catch (err) {
      console.log(err);
    }
  };




  const handleSend = async () => {
    if (isContactForm) {
      const value = input.trim();

      if (!value) return;

      setMessages((prev) => [
        ...prev,
        {
          type: "user",
          text: value,
        },
      ]);

      setInput("");

      setTyping(true);

      const currentStep = contactStep;

      setTimeout(async () => {
        setTyping(false);

        if (currentStep === 1) {
          setContactData((prev) => ({ ...prev, name: value }));
          setContactStep(2);

          setMessages((prev) => [
            ...prev,
            {
              type: "bot",
              node: {
                message: "Please enter your Mobile Number.",
                options: [],
              },
            },
          ]);
        }

        else if (currentStep === 2) {
          setContactData((prev) => ({ ...prev, mobile: value }));
          setContactStep(3);

          setMessages((prev) => [
            ...prev,
            {
              type: "bot",
              node: {
                message: "Please enter your Email Address.",
                options: [],
              },
            },
          ]);
        }

        // else if (contactStep === 3) {
        //   setContactData((prev) => ({ ...prev, email: value }));

        //   setMessages((prev) => [
        //     ...prev,
        //     {
        //       type: "bot",
        //       node: {
        //         message:
        //           "✅ Thank you! We have received your details.\n\nOur counselor will contact you shortly.",
        //         options: [],
        //       },
        //     },
        //   ]);

        //   setIsContactForm(false);
        //   setContactStep(0);
        // }

        else if (currentStep === 3) {
          const finalData = {
            ...contactData,
            email: value,
          };

          setContactData(finalData);

          // Show thank you immediately
          setMessages((prev) => [
            ...prev,
            {
              type: "bot",
              node: {
                message:
                  "✅ Thank you! We have received your details.\n\nOur counselor will contact you shortly.",
                options: [],
              },
            },
          ]);

          setIsContactForm(false);
          setContactStep(0);

          // Save in background
          saveContact(finalData);
        }
      }, 700);

      return;
    }
    if (!input.trim()) return;
    const text = input.toLowerCase().trim();
    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: input,
      },
    ]);

    setInput("");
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
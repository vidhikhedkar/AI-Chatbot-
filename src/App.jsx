// import { useState } from "react";
// import { BsChatDotsFill } from "react-icons/bs";
// import ChatBot from "./components/ChatBot";

// function App() {
//   const [open, setOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-slate-100 relative">
//       <div className="max-w-6xl mx-auto px-4 py-14">
//         <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
//           Chatbot
//         </h1>

//         <p className="mt-4 text-sm sm:text-base text-gray-600">
//           Welcome to our chatbot.
//         </p>
//       </div>

//       {open && (
//         <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
//           <ChatBot
//             onClose={() => setOpen(false)}
//           />
//         </div>
//       )}

//       {!open && (
//         <button
//           onClick={() => setOpen(true)}
//           className="
//             fixed
//             bottom-4
//             right-4
//             sm:bottom-6
//             sm:right-6
//             z-50
// cursor-pointer
//             flex
//             items-center
//             justify-center

//             w-14
//             h-14
//             sm:w-16
//             sm:h-16

//             rounded-full
//             bg-blue-600
//             text-white
//             shadow-xl

//             hover:bg-blue-700
//             hover:scale-105
//             transition-all
//             duration-300
//           "
//         >
//           <BsChatDotsFill className="text-xl sm:text-2xl" />
//         </button>
//       )}
//     </div>
//   );
// }

// export default App;



import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ApplyPage from "./pages/ApplyPage";
import FloatingChatButton from "./components/FloatingChatButton";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<ApplyPage />} />
      </Routes>
      <FloatingChatButton />
    </>
  );
}

export default App;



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
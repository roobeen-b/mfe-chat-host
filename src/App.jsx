import InquiryPage from "inquiryPage/InquiryPage";
import { Routes, Route } from "react-router";
import { HomePage } from "./pages/Home";
import InquiryDetailPage from "inquiryDetailPage/InquiryDetailPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inquiry" element={<InquiryPage />} />
        <Route path="/inquiry/:id" element={<InquiryDetailPage />} />
      </Routes>
    </>
  );
}

export default App;

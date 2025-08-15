import { Suspense } from "react";
import Inquiry from "chat/Chat";
import { Routes, Route } from "react-router";
import { HomePage } from "./pages/Home";

function App() {
  return (
    <Suspense fallback={<div>Loading remote...</div>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/inquiry/*" element={<Inquiry />} />
      </Routes>
    </Suspense>
  );
}

export default App;

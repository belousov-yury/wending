import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import InvitationPage from "./pages/InvitationPage";
import RSVPPage from "./pages/RSVPPage";
import AdminPage from "./pages/AdminPage";
import TopNav from "./components/TopNav";

export default function App() {
  return (
    <BrowserRouter>
      <TopNav />
      <Routes>
        <Route path="/" element={<InvitationPage />} />
        <Route path="/rsvp" element={<RSVPPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}


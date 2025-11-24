import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import StoreListPage from "./pages/StoreListPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage";
import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import AdminAddStore from "./pages/AdminAddStore.jsx";
import AdminAddUser from "./pages/AdminAddUser.jsx";

const App = () => {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<AdminAddStore />} />
        <Route path="/stores" element={<StoreListPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Role pages */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/owner" element={<OwnerDashboard />} />

        {/* 404 Fallback */}
        <Route path="*" element={<h2 style={{textAlign:"center"}}>Page Not Found</h2>} />
      </Routes>

    </BrowserRouter>
  );
};

export default App;
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Authentication/Login";
import ProtectedRoute from "./ProtectedRoute";
import FormPage from "./Component/FormPage";
import Dashboard from "./Component/Dashboard";

function App() {
    const token = localStorage.getItem("token");

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={token?<Navigate to="/dashboard" />:<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
            <Route path="/form-page" element={<ProtectedRoute><FormPage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

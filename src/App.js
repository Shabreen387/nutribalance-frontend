import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PhysicalInfo from "./pages/PhysicalInfo";
import ActivityLevel from "./pages/ActivityLevel";
import GoalsPreferences from "./pages/GoalsPreferences";

import UserDashboard from "./pages/UserDashboard";
import DietLog from "./pages/DietLog";
import NutritionReport from "./pages/NutritionReport";
import Recommendations from "./pages/Recommendations";

import AdminDashboard from "./pages/AdminDashboard";
import AdminFoodDB from "./pages/AdminFoodDB";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/physical-info" element={<PhysicalInfo />} />
        <Route path="/activity-level" element={<ActivityLevel />} />
        <Route path="/goals" element={<GoalsPreferences />} />

        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/diet-log" element={<DietLog />} />
        <Route path="/report" element={<NutritionReport />} />
        <Route path="/recommend" element={<Recommendations />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-food-db" element={<AdminFoodDB />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
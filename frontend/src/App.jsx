import React from "react";
import Home from "./Home/Home.jsx";
import { Routes, Route, Navigate } from "react-router-dom";
import Courses from "./Courses/Courses.jsx";
import Signup from "./components/Signup.jsx";
import ContactPage from "./Contact/ContactPage.jsx";
import AboutPage from "./About/AboutPage.jsx";
import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/AuthProvider.jsx";
import SearchResult from "./components/SearchResult.jsx";
import CareerPage from "./Career/CareerPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

//Dashboard Pages
import DashboardPage from "./components/DashboardPage.jsx";
import Profile from "./components/Profile.jsx";
import Books from "./components/Books.jsx";
import Settings from "./components/Setting.jsx";

function App() {
  const { authUser } = useAuth(); // ✅ FIXED
  console.log(authUser);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        {/* PROTECTED ROUTE */}
        <Route path="/course" element={<Courses />} />
        <Route path="/search" element={<SearchResult />}></Route>
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/career" element={<CareerPage />} />

        {/* DASHBOARD (PROTECTED) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        >
          <Route index element={<Profile />} />
          <Route path="profile" element={<Profile />} />
          <Route path="books" element={<Books />} />
          <Route path="settings" element={<Settings />} />
        </Route>

      </Routes>

      <Toaster />
    </>
  );
}

export default App;

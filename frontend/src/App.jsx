import React from "react";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import CreateCoursePage from "./pages/CreateCoursePage.jsx";
import CourseDetailPage from "./pages/CourseDetailPage.jsx";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <div>
      <Toaster /> 

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreateCoursePage />} />
        <Route path="/course/:id" element={<CourseDetailPage />} />
      </Routes>
    </div>
  );
};

export default App;
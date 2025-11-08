import React, { useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import Banner from "./pages/banner/Banner";
import Form from "./pages/form/Form";
import Student from "./pages/student/Student";
import Sidebar from "./components/sidebar/Sidebar";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <Form onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Banner />} />
        <Route path="/student" element={<Student />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
};

export default App;
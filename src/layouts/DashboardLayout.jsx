import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const DashboardLayout = ({ children }) => {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="grow">
        <Navbar />
        <div className="container mt-4">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;

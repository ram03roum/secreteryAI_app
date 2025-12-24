import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children}) => {
    return (
        <div>
            <Navbar />
            <div style={{ display: 'flex' }}>
                <Sidebar />
                <main styles={{ flex:1, padding: '20px' }}>
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
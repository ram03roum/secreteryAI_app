import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Clients from "./pages/Clients";

// const Chat = () => <div>Chat Page</div>;
// const Clients = () => <div>Clients Page</div>;

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/clients" element={<Clients />} />
          </Routes>
        </MainLayout>
      </Router>
    </>
  );
}

export default App;

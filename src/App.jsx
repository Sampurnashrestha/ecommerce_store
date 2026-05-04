import React from "react";
import Loginpage from "./pages/auth/Loginpage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/user/Dashboard";
import Background from "./components/Background";
import Layout from "./layout/Layout";

const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Background>
         <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/login" element={<Loginpage />} />
          
        </Routes>
      </Background>
      </BrowserRouter>
    </div>
  );
};

export default App;

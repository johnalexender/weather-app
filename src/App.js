import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./components/dashboard";
import View from "./components/View";
import "./App.css";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/view" element={<View />} />
        
      </Routes>
    </Router>

    
  );
}

export default App;
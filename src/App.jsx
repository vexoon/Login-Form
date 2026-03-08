import { useState } from "react";

import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Success from "./components/Success";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter> {/* Tüm sistem bunun içinde olmalı */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

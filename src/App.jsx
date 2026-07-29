import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Categories from "./pages/Categories";
import MealDetails from "./pages/MealDetails";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <BrowserRouter>
      <div className={darkMode ? "app dark" : "app light"}>
        <header className="navbar">
          <h2>Meal App</h2>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category/:name" element={<Categories />} />
          <Route path="/meal/:id" element={<MealDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
import React, { useState } from "react";
import { Routes, Route } from "react-router";
import Products from "./pages/Products";
import About from "./pages/About";
import Documents from "./pages/Documents";
import Main from "./components/Main/Main";
import LeftSideBar from "./components/LeftSideBar";
import Home from "./pages/Home";
import "../src/globals.css";
import Header from "./components/Header/Header";

const App = () => {
  const [showNav, setShowNav] = useState(false);

  return (
    <div className="App">
      <div className="container">
        <Header showNav={showNav} setShowNav={setShowNav} />
        <LeftSideBar showNav={showNav} setShowNav={setShowNav} />
        <Routes>
          <Route element={<Main />}>
            <Route path="/*" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/documents/*" element={<Documents />} />
          </Route>
        </Routes>
      </div>
    </div>
  );
};

export default App;

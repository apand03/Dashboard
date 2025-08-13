import React from "react";
import { Outlet } from "react-router";
import "./Main.css";

const Main = () => {
  return (
    <main className="main">
      <Outlet />
    </main>
  );
};

export default Main;

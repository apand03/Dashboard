import React from "react";
import "./LeftSideBar.css";
import data from "./Navbar/NavData";
import Navbar from "./Navbar/Navbar";

const LeftSideBar = ({ showNav, setShowNav }) => {
  return (
    <section className={!showNav ? "side-bar isCollapsed" : "side-bar"}>
      <div className="side-bar__container">
        <nav className="side-bar__nav">
          <div className="logo-container">
            <h1 className="side-bar__nav--title">Shadly</h1>
          </div>
          <ul className="side-bar__nav--list">
            {data.map((eachNav, index) => (
              <Navbar key={index} eachNav={eachNav} setShowNav={setShowNav} />
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default LeftSideBar;

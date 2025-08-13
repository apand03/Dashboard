import React from "react";
import { FaAlignLeft, FaTimes } from "react-icons/fa";
import "./Header.css";

const Header = ({ showNav, setShowNav }) => {
  return (
    <header className="header">
      <div className="header__container">
        <div
          className="icon__container"
          onClick={() => setShowNav((showNav) => !showNav)}
        >
          {!showNav ? (
            <FaAlignLeft className="icon hamburger-menu" />
          ) : (
            <FaTimes className="icon" />
          )}
        </div>
        <h1 className="header__title">This is a sample header</h1>
        <div className="header__plaeholder"></div>
      </div>
    </header>
  );
};

export default Header;

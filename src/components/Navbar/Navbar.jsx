import { NavLink } from "react-router";

const Navbar = ({ eachNav, setShowNav }) => {
  return (
    <NavLink
      to={eachNav.navLinkUrl}
      className="side-bar__nav--links"
      onClick={() => setShowNav(false)}
    >
      <span className="side-bar__nav--links-icon">
        <eachNav.navIconText />
      </span>
      <span className="side-bar__nav--links-text">{eachNav.navText}</span>
    </NavLink>
  );
};

export default Navbar;

import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import Btnimage from "../../assets/email.png";
import menu from "../../assets/open-menu.png";
import { Link } from "react-scroll";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div>
      <nav className="navbar">
        <img src={logo} alt="suraj-logo" className="Navlogo"></img>

        <div className="Menulist">
          <Link
            activeClass="active"
            to="Headersection"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="MenuItem"
          >
            Home
          </Link>
          <Link
            activeClass="active"
            to="Aboutinfo"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="MenuItem"
          >
            About
          </Link>
          <Link
            activeClass="active"
            to="Works"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="MenuItem"
          >
            Projects
          </Link>
        </div>

        <button
          className="Contactbtn"
          onClick={() => {
            document
              .getElementById("Contact")
              .scrollIntoView({ behavior: "smooth" });
          }}
        >
          <img src={Btnimage} alt="" className="Btnimage" /> Contact Me
        </button>

        <img
          src={menu}
          alt="menu"
          className="MobMenu"
          onClick={() => setShowMenu(!showMenu)}
        ></img>

        <div
          className="Moblist"
          style={{ display: showMenu ? "flex" : "none" }}
        >
          <Link
            activeClass="active"
            to="Headersection"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            className="MobItem"
            onClick={() => setShowMenu(false)}
          >
            Home
          </Link>
          <Link
            activeClass="active"
            to="Aboutinfo"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="MobItem"
            onClick={() => setShowMenu(false)}
          >
            About
          </Link>
          <Link
            activeClass="active"
            to="Works"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="MobItem"
            onClick={() => setShowMenu(false)}
          >
            Projects
          </Link>
          <Link
            activeClass="active"
            to="Contact"
            spy={true}
            smooth={true}
            offset={-50}
            duration={500}
            className="MobItem"
            onClick={() => setShowMenu(false)}
          >
            Contact
          </Link>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;

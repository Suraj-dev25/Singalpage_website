import React from "react";
import "./Intro.css";
import btnimg from "../../assets/phone-call.png";
import bgimg from "../../assets/bg-img.png";
import { Link } from "react-scroll";

const Intro = () => {
  return (
    <section id="Headersection">
      <div className="headertext">
        <span className="small">Hello,</span>
        <h1 className="title">
          I'm <span className="surajbold">Suraj</span> <br /> UI Developer{" "}
        </h1>
        <p className="para">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Enim
          voluptates adipisci at <br /> Lorem ipsum dolor sit amet. adipisci at
          sequi alias necessitatibus.{" "}
        </p>
        <Link>
          <button className="btn">
            {" "}
            <img src={btnimg} alt="call me" className="btnimg"></img> +91 86259
            39976{" "}
          </button>{" "}
        </Link>
      </div>

      <img src={bgimg} alt="profile" className="bgimg" />
    </section>
  );
};

export default Intro;

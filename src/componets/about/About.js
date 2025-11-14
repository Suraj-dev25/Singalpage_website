import React from "react";
import './About.css';
import Webimg from '../../assets/web.png';
import Uiimg from '../../assets/uiux.png';
import Mainimg from '../../assets/maintence.png';

const About = () => {
  return (
    <section id="Aboutinfo">
      <h1 className="AboutHead">What I Do</h1>
      <p className="AboutDesc">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
        distinctio quo ipsa quas. Sapiente tempora porro aspernatur dolor est
        repellat quod eaque beatae, at consectetur.
      </p>

      <div className="skillbars">
        <div className="SkillBarsction">
          <img src= {Uiimg} alt="UI UX Design" className="Skillimg" />
          <div className="skillsinfo">
            <h2>UI UX Principles</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, similique. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique, est. </p>
          </div>
        </div>

        <div className="SkillBarsction">
          <img src= {Webimg} alt="Website Development" className="Skillimg" />
          <div className="skillsinfo">
            <h2>Website Development</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, similique. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique, est. </p>
          </div>
        </div>

        <div className="SkillBarsction">
          <img src={Mainimg} alt="Website Maintenance" className="Skillimg" />
          <div className="skillsinfo">
            <h2>Website Maintenance</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, similique. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique, est. </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

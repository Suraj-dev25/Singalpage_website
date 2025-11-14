import React, { useRef } from "react";
import "./Contact.css";
import facebook from "../../assets/facebook.png";
import instagram from "../../assets/instagram.png";
import linkedin from "../../assets/linkedin.png";
import twitter from "../../assets/twitter.png";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_norsck8", "template_u7edguh", form.current, {
        publicKey: "1cyzOIZleyS0Gmfg2",
      })
      .then(
        () => {
          console.log("SUCCESS!");
          e.target.reset();
          window.alert("Message Sent");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <section id="Contact">
      <h1 className="ContactHead">Contact Me</h1>
      <p className="ContactDesc">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
        distinctio quo ipsa quas. Sapiente tempora porro aspernatur dolor est
        repellat quod eaque beatae, at consectetur.
      </p>

      <form className="ContactForm" ref={form} onSubmit={sendEmail}>
        <input
          type="text"
          className="name"
          placeholder="Enter Your Name"
          name="from_name"
          required
        ></input>
        <input
          type="email"
          className="email"
          placeholder="Enter Your Email"
          name="from_email"
          required
        ></input>
        <textarea
          name="message"
          rows="5"
          className="msg"
          placeholder="Message"
          required
        ></textarea>
        <button type="submit" value="Send" className="submitbtn">
          Send Message
        </button>
      </form>

      <div className="social">
        <img src={facebook} alt="" className="socialLinks" />
        <img src={instagram} alt="" className="socialLinks" />
        <img src={linkedin} alt="" className="socialLinks" />
        <img src={twitter} alt="" className="socialLinks" />
      </div>
    </section>
  );
};

export default Contact;

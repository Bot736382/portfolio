import React from "react";
import portrait from "../../Main.jpeg";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about-content">
        <img
          className="about-portrait"
          src={portrait}
          alt="Manan Mehta"
        />
        <h2 className="section-title">About Me</h2>
        <div className="about-text">
          <p>
            I am currently a graduate master's student at Carnegie Mellon University, Pittsburgh, PA. I am pursuing the research track in the department of Mechanical Engineering (MSME-R) focussed on Physical Intelligence under the guidance of Professor Katia Sycara, and with interests in mechatronic and systems design, robot learning.
          </p>
          <p>
            I completed my undergraduate studies from IIT Bombay, graduating with a Honors in the Department of Mechanical Engineering. At IITB, I was researcher at the Autonomous Robots & Multi-robot Systems Lab under the guidance of {" "}
            <a
              href="https://www.sc.iitb.ac.in/~asinha/Pages/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Professor Arpita Sinha
            </a>{" "}
            and {" "}
            <a
              href="https://sites.google.com/site/anirbanguha1/home"
              target="_blank"
              rel="noopener noreferrer"
            >
              Late Professor Anirban Guha
            </a>, worked on real-time algorithms for
            autonomous mobile manipulators and decentralised reinforcement
            learning for path planning. 
          </p>
          {/* <p>
            Beyond academics, I am actively involved in student organizations
            including Krittika (Astronomy Club), ELIT mentorship program, and
            E-Cell IIT Bombay. I was also part of IITB Racing, where I worked
            on electrical systems and control algorithms for Formula Student
            competitions.
          </p> */}
          {/* <div className="about-highlights">
            <div className="highlight-item">
              <span className="highlight-number">6+</span>
              <span className="highlight-label">Research Projects</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">99.20</span>
              <span className="highlight-label">JEE Percentile</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">DTU</span>
              <span className="highlight-label">Exchange Semester</span>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default About;

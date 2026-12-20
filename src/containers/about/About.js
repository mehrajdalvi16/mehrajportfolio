import React from "react";
import "../skills/Skills.css";
import { Fade } from "react-reveal";
import { about } from "../../portfolio";

export default function About(props) {
  const theme = props.theme;
  return (
    <div className="main" id="about">
      <div className="skills-header-div">
        <Fade bottom duration={2000} distance="20px">
          <h1 className="skills-header" style={{ color: theme.text }}>
            {about.title}
          </h1>
        </Fade>
      </div>
      <Fade bottom duration={2000} distance="20px">
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 1.5rem" }}>
          {about.paragraphs.map((text) => (
            <p
              key={text}
              className="subTitle skills-text"
              style={{ color: theme.text, textAlign: "left" }}
            >
              {text}
            </p>
          ))}
        </div>
      </Fade>
    </div>
  );
}

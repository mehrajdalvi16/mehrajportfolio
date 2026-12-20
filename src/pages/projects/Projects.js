import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import Button from "../../components/button/Button";
import Badge from "react-bootstrap/Badge";
import TopButton from "../../components/topButton/TopButton";
import { Fade } from "react-reveal";
import { projectsHeader, labsHeader } from "../../portfolio.js";
import { projectcards, labcards } from "../../portfolio";
import { CardColumns, Card } from "react-bootstrap";
import "./Projects.css";
import ProjectsImg from "./ProjectsImg";

const ProjectList = ({ list, theme }) => (
  <CardColumns>
    {list.map((proj) => (
      <Card className="h-100" key={proj.title}>
        {proj.img_path && (
          <Card.Img
            variant="top"
            src={require(`../../assets/projects/${proj.img_path}`)}
          />
        )}
        <Card.Body>
          <Card.Title>
            <h2 style={{ lineHeight: "1.5", marginTop: "0" }}>
              {proj.title}
              {proj.link && (
                <a
                  style={{ color: theme.text }}
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Live demo"
                >
                  <i
                    className={`fas fa-external-link-alt`}
                    style={{ color: proj.linkcolor, marginLeft: "10px" }}
                  ></i>
                </a>
              )}
              {proj.code && (
                <a
                  style={{ color: theme.text }}
                  href={proj.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Source code"
                >
                  <i
                    className={`fab fa-github`}
                    style={{ color: proj.linkcolor, paddingLeft: "10px" }}
                  ></i>
                </a>
              )}
            </h2>
          </Card.Title>
          <div>
            {proj.tags.map((tag) => (
              <Badge
                key={tag.lang}
                style={{ marginRight: "0.5em", backgroundColor: tag.color }}
              >
                {" "}
                {tag.lang}
              </Badge>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: "20px" }}></div>
          <Card.Text>{proj.description}</Card.Text>
        </Card.Body>
      </Card>
    ))}
  </CardColumns>
);

class Projects extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="projects-main">
        <Header theme={theme} />
        <div className="basic-projects">
          <Fade bottom duration={2000} distance="40px">
            <div className="projects-heading-div">
              <div className="projects-heading-img-div">
                <ProjectsImg theme={theme} />
              </div>
              <div className="projects-heading-text-div">
                <h1
                  className="projects-heading-text"
                  style={{ color: theme.orange }}
                >
                  {projectsHeader.title}
                </h1>
                <p
                  className="projects-header-detail-text subTitle"
                  style={{ color: theme.text }}
                >
                  {projectsHeader["description"]}
                </p>
              </div>
            </div>
          </Fade>
        </div>
        <div className="repo-cards-div-main">
          <ProjectList list={projectcards.list} theme={theme} />
        </div>
        <div className="basic-projects">
          <Fade bottom duration={2000} distance="40px">
            <div className="projects-heading-text-div">
              <h1
                className="projects-heading-text"
                style={{ color: theme.orange }}
              >
                {labsHeader.title}
              </h1>
              <p
                className="projects-header-detail-text subTitle"
                style={{ color: theme.text }}
              >
                {labsHeader.description}
              </p>
            </div>
          </Fade>
        </div>
        <div className="repo-cards-div-main">
          <ProjectList list={labcards.list} theme={theme} />
        </div>
        <Button
          text={"More Projects"}
          className="project-button"
          href="https://github.com/mehrajdalvi16"
          newTab={true}
          theme={theme}
        />
        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Projects;

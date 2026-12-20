jest.mock("lottie-web", () => ({ loadAnimation: () => ({ destroy() {}, play() {}, stop() {} }) }));
import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import { history } from "./containers/Main";
import * as d from "./portfolio";

const mount = (path) => {
  history.push(path);
  const div = document.createElement("div");
  document.body.appendChild(div);
  ReactDOM.render(<App />, div);
  return div;
};

it("renders every page without crashing", () => {
  const expected = {
    "/home": ["About Me", "What I Do?", "Cybersecurity Learning"],
    "/education": ["Real-Time Data Monitoring Analyst", "Interspence Solutions LLP", "Completed September 2026", "Achievements", "Certifications"],
    "/projects": ["iDetect", "Cybersecurity Learning & Labs", "SOC Home Lab"],
    "/contact": ["Contact Me", "mehrajdalvi16@gmail.com"],
  };
  Object.keys(expected).forEach((path) => {
    const div = mount(path);
    expected[path].forEach((text) => expect(div.textContent).toContain(text));
    ReactDOM.unmountComponentAtNode(div);
  });
});

it("labels every cybersecurity lab as planned until it has a link", () => {
  d.labcards.list.forEach((l) => {
    const planned = l.tags.some((t) => t.lang === "planned");
    expect(planned || !!l.code || !!l.link).toBe(true);
  });
});

it("never links to someone else's repositories", () => {
  const all = JSON.stringify([d.projectcards, d.labcards, d.socialMediaLinks]);
  expect(all).not.toContain("rohankokkula");
});

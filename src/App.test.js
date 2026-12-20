import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import * as d from "./portfolio";

const sections = ["home", "about", "experience", "skills", "projects", "labs", "education", "certifications", "achievements", "contact"];

it("renders every section with working links", () => {
  window.history.pushState({}, "", "/home");
  const div = document.createElement("div");
  document.body.appendChild(div);
  ReactDOM.render(<App />, div);
  sections.forEach((id) => expect(div.querySelector(`#${id}`)).not.toBeNull());
  expect(div.querySelector(`a[href="mailto:${d.profile.email}"]`)).not.toBeNull();
  expect(div.querySelector(`a[href="${d.profile.github}"]`)).not.toBeNull();
  expect(div.querySelector(`a[href="${d.profile.linkedin}"]`)).not.toBeNull();
  ReactDOM.unmountComponentAtNode(div);
});

it("never labels planned labs as completed", () => {
  d.labs.forEach((l) => expect(["Planned", "In progress"].includes(l.status) || !!l.link).toBe(true));
});

it("keeps the Data Science course marked as completed", () => {
  const c = d.education.find((e) => e.title.startsWith("Data Science"));
  expect(c.dates).toBe("Completed September 2026");
});

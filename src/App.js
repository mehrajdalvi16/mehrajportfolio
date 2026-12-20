import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";
import { Hero, About, Experience, Skills, Projects, Labs, Education, Certifications, Achievements, Contact } from "./components/Sections";
import { profile } from "./portfolio";

const nav = [
  ["about", "About"], ["experience", "Experience"], ["skills", "Skills"], ["projects", "Projects"],
  ["labs", "Cyber labs"], ["education", "Education"], ["contact", "Contact"],
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap nav-in">
        <a className="brand" href="#home">{profile.name}</a>
        <button className="menu" aria-expanded={open} aria-controls="links" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <ul id="links" className={open ? "open" : ""}>
          {nav.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

const Page = () => {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) { const el = document.getElementById(id); if (el) el.scrollIntoView(); }
  }, []);
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Nav />
      <main>
        <Hero /><About /><Experience /><Skills /><Projects /><Labs /><Education /><Certifications /><Achievements /><Contact />
      </main>
      <footer className="footer"><div className="wrap">© {new Date().getFullYear()} {profile.fullName}</div></footer>
    </>
  );
};

// Old routes (/projects, /education, /contact) now jump to the matching section.
const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path={["/", "/home"]} component={Page} />
      {["projects", "education", "contact"].map((s) => (
        <Redirect key={s} from={`/${s}`} to={`/home#${s}`} />
      ))}
      <Redirect to="/home" />
    </Switch>
  </BrowserRouter>
);

export default App;

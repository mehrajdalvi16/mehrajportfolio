import React, { useState } from "react";
import { Icon, Section, Tags, Status, LinkOut } from "./ui";
import * as d from "../portfolio";

const { profile } = d;

export const Hero = () => (
  <header id="home" className="hero">
    <div className="wrap hero-grid">
      <div>
        <h1>{profile.name}</h1>
        <p className="headline">{profile.headline}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn btn-primary" href="#projects">View My Projects</a>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">
            <Icon name="download" /> Download Resume
          </a>
          <a className="btn" href="#contact">Contact Me</a>
        </div>
        <div className="social">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><Icon name="github" /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><Icon name="linkedin" /> LinkedIn</a>
        </div>
      </div>
      <aside className="flow" aria-label="How I work on a monitoring shift">
        <h2 className="flow-title">How a monitoring shift works</h2>
        <ol>
          {d.workflow.map((w) => (
            <li key={w.step}>
              <strong>{w.step}</strong>
              <span>{w.text}</span>
            </li>
          ))}
        </ol>
      </aside>
    </div>
  </header>
);

export const About = () => (
  <Section id="about" title="About me">
    <div className="prose">
      {d.about.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  </Section>
);

export const Experience = () => (
  <Section id="experience" title="Professional experience">
    <ol className="timeline">
      {d.experience.map((e) => (
        <li key={e.company}>
          <div className="tl-head">
            <h3>{e.role || e.company}</h3>
            {e.dates && <span className="dates">{e.dates}</span>}
          </div>
          {e.role && <p className="company">{e.company}</p>}
          <ul className="points">
            {e.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {e.highlight && <p className="callout">{e.highlight}</p>}
        </li>
      ))}
    </ol>
  </Section>
);

export const Skills = () => (
  <Section id="skills" title="Skills & technologies">
    <div className="grid">
      {d.skills.map((g) => (
        <div className="card" key={g.title}>
          <h3>{g.title}</h3>
          <Tags items={g.items} />
        </div>
      ))}
      <div className="card card-dashed">
        <h3>Cybersecurity learning</h3>
        {d.cyberSkills.practised.length ? (
          <Tags items={d.cyberSkills.practised} />
        ) : (
          <p className="muted">Tools will be listed here once I've practised them in a lab.</p>
        )}
        <p className="muted small">Currently studying</p>
        <Tags items={d.cyberSkills.studying} />
      </div>
    </div>
  </Section>
);

export const Projects = () => (
  <Section id="projects" title="Featured projects">
    <div className="grid">
      {d.projects.filter((p) => p.show).map((p) => (
        <article className="card project" key={p.title}>
          {p.image && <img src={p.image} alt={`${p.title} preview`} loading="lazy" />}
          <div className="card-top">
            <h3>{p.title}</h3>
            <Status value={p.status} />
          </div>
          {p.internal && <p className="muted small">Internal company work</p>}
          <p>{p.description}</p>
          <Tags items={p.tech} />
          <div className="links">
            <LinkOut href={p.github} icon="github">Code</LinkOut>
            <LinkOut href={p.demo} icon="external">Live demo</LinkOut>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export const Labs = () => (
  <Section
    id="labs"
    title="Cybersecurity learning & labs"
    lead="I'm working towards a SOC Analyst (L1) role. These are planned projects; each one is marked as completed only when it has a published write-up."
  >
    <div className="grid">
      {d.labs.map((l) => (
        <article className="card card-dashed" key={l.title}>
          <div className="card-top">
            <h3>{l.title}</h3>
            <Status value={l.status} />
          </div>
          <Tags items={l.tech} />
          <div className="links"><LinkOut href={l.link} icon="github">Write-up</LinkOut></div>
        </article>
      ))}
    </div>
  </Section>
);

export const Education = () => (
  <Section id="education" title="Education">
    <ul className="rows">
      {d.education.map((e) => (
        <li key={e.title}>
          <div>
            <h3>{e.title}</h3>
            {e.place && <p className="muted">{e.place}</p>}
          </div>
          <p className="row-meta">{[e.dates, e.note].filter(Boolean).join(" · ")}</p>
        </li>
      ))}
    </ul>
  </Section>
);

export const Certifications = () => (
  <Section id="certifications" title="Certifications">
    <ul className="rows">
      {d.certifications.map((c) => (
        <li key={c.title}>
          <div>
            <h3>{c.title}</h3>
            <p className="muted">{c.issuer}</p>
          </div>
          <p className="row-meta">
            {c.dates}
            {c.link && <> · <LinkOut href={c.link}>View</LinkOut></>}
          </p>
        </li>
      ))}
    </ul>
  </Section>
);

export const Achievements = () => (
  <Section id="achievements" title="Achievements">
    <ul className="points wide">
      {d.achievements.map((a) => (
        <li key={a}>{a}</li>
      ))}
    </ul>
  </Section>
);

const encode = (data) => Object.keys(data).map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`).join("&");

export const Contact = () => {
  const [state, setState] = useState("idle");
  const submit = (e) => {
    e.preventDefault();
    const f = e.target;
    const data = { "form-name": "contact", name: f.name.value, email: f.email.value, message: f.message.value, "bot-field": f["bot-field"].value };
    setState("sending");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: encode(data) })
      .then((r) => { if (!r.ok) throw new Error(r.status); setState("sent"); f.reset(); })
      .catch(() => setState("error"));
  };
  return (
    <Section id="contact" title="Contact" lead="Hiring or want to talk about data and monitoring work? Send a message or email me directly.">
      <div className="contact-grid">
        <div className="prose">
          <p><a className="link-out" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a></p>
          <p><LinkOut href={profile.linkedin} icon="linkedin">LinkedIn</LinkOut></p>
          <p><LinkOut href={profile.github} icon="github">GitHub</LinkOut></p>
          <p className="muted">{profile.location}</p>
        </div>
        <form name="contact" onSubmit={submit} className="form">
          <p hidden><label>Leave empty <input name="bot-field" tabIndex="-1" autoComplete="off" /></label></p>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn btn-primary" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
          <p role="status" className={`form-msg ${state}`}>
            {state === "sent" && "Message sent. I'll reply by email."}
            {state === "error" && `The message could not be sent. Please email ${profile.email} instead.`}
          </p>
        </form>
      </div>
    </Section>
  );
};

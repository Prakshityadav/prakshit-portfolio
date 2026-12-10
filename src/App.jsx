import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import p from "./portfolio.js";

const s = p.socials;
const todo = (v) => !v || String(v).startsWith("TODO");

function useRotating(list) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % list.length), 2400); return () => clearInterval(t); }, [list]);
  return list[i];
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="sec">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Projects() {
  const [repos, setRepos] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!p.useGithubPinned || !s.github) return;
    const loadAllRepos = async () => {
      const all = [];
      let page = 1;
      while (true) {
        const response = await fetch(`https://api.github.com/users/${encodeURIComponent(s.github)}/repos?per_page=100&page=${page}&sort=updated&type=owner`);
        if (!response.ok) throw new Error("GitHub API request failed");
        const batch = await response.json();
        if (!Array.isArray(batch)) throw new Error("Unexpected GitHub response");
        all.push(...batch);
        if (batch.length < 100) break;
        page += 1;
      }
      setRepos(all);
    };
    loadAllRepos().catch(() => setFailed(true));
  }, []);

  const list = repos
    ? repos.map((r) => ({ name: r.name, description: r.description, tech: r.language ? [r.language] : [], url: r.html_url, stars: r.stargazers_count, forks: r.forks_count }))
    : p.projects;

  return (
    <Section id="projects" title="GitHub projects">
      <p className="muted projects-note">
        {repos ? `Showing ${repos.length} public repositories from GitHub.` : failed ? "GitHub repositories couldn't load right now. Showing featured projects instead." : "Loading your public GitHub repositories…"}
        {" "}<a href={`https://github.com/${s.github}?tab=repositories`} target="_blank" rel="noreferrer">View all on GitHub</a>
      </p>
      <div className="grid">
        {list.map((r) => (
          <a key={r.name} className="card proj" href={r.url} target="_blank" rel="noreferrer">
            <h3>{r.name}</h3><p>{r.description || "No description added yet."}</p>
            <small>{[...(r.tech || []), r.stars != null ? `${r.stars} stars` : "", r.forks != null ? `${r.forks} forks` : ""].filter(Boolean).join(" · ")}</small>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Blog() {
  const [posts, setPosts] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`https://medium.com/feed/@${s.medium}`)}`)
      .then((r) => r.json()).then((d) => (d.items?.length ? setPosts(d.items.slice(0, 6)) : setFailed(true))).catch(() => setFailed(true));
  }, []);
  return (
    <Section id="blog" title="Latest writing">
      {failed && <p className="muted">Posts couldn't load. <a href={`https://medium.com/@${s.medium}`}>Read on Medium</a>.</p>}
      {!posts && !failed && <p className="muted">Loading posts…</p>}
      <div className="grid">
        {posts?.map((x) => (
          <a key={x.link} className="card" href={x.link} target="_blank" rel="noreferrer">
            <h3>{x.title}</h3>
            <small>{new Date(x.pubDate).toLocaleDateString("en-IN", { dateStyle: "medium" })}</small>
          </a>
        ))}
      </div>
    </Section>
  );
}

function Timeline() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const sc = document.createElement("script");
    sc.src = "https://platform.twitter.com/widgets.js"; sc.async = true;
    sc.onload = () => setLoaded(true);
    document.body.appendChild(sc);
  }, []);
  return (
    <Section id="twitter" title="On X">
      <a className="twitter-timeline" data-height="500" data-theme={document.documentElement.dataset.mode} href={`https://twitter.com/${s.twitter}`}>Posts by @{s.twitter}</a>
      <p className="muted">If the timeline doesn't appear, X may be blocking embeds. <a href={`https://x.com/${s.twitter}`} target="_blank" rel="noreferrer">Follow @{s.twitter} on X</a>.</p>
    </Section>
  );
}

export default function App() {
  const [mode, setMode] = useState(p.theme.defaultMode);
  useEffect(() => { document.documentElement.dataset.mode = mode; }, [mode]);
  const role = useRotating(p.roles);
  const links = [["GitHub", `https://github.com/${s.github}`], ["LinkedIn", `https://linkedin.com/in/${s.linkedin}`], ["LeetCode", s.leetcode], ["Email", `mailto:${s.email}`],
    s.medium && ["Medium", `https://medium.com/@${s.medium}`], s.twitter && ["X", `https://x.com/${s.twitter}`]].filter(Boolean);

  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">{p.name.split(" ")[0]}</a>
        <nav>
          {["skills", "journey", "projects", "achievements", "contact"].map((x) => <a key={x} href={`#${x}`}>{x}</a>)}
          <button onClick={() => setMode(mode === "dark" ? "light" : "dark")} aria-label="Toggle theme">{mode === "dark" ? "Light" : "Dark"}</button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="hi">{p.greeting}</motion.p>
          <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}>{p.name}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="role"><span key={role}>{role}</span></motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <p className="bio">{p.bio}</p>
            <div className="cta">
              {!todo(p.resume) && <a className="btn" href={p.resume} target="_blank" rel="noreferrer">Download resume</a>}
              <a className="btn ghost" href="#contact">Get in touch</a>
            </div>
          </motion.div>
          {p.photo && <img className="photo" src={p.photo} alt={p.name} />}
        </section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {p.skills.map((g) => (
              <div key={g.title}><h3>{g.title}</h3><ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>
        </Section>

        <Section id="journey" title="Education and experience">
          <div className="two">
            {[["Education", p.education.map((e) => [e.school, e.degree, e.period, e.note])],
              ["Experience", p.experience.map((e) => [e.company, e.role, e.period, e.description])]].map(([h, rows]) => (
              <div key={h}><h3 className="sub">{h}</h3>
                <ol className="tl">{rows.map(([a, b, c, d]) => <li key={a}><b>{a}</b><span>{b}</span><small>{c}</small>{d && <p>{d}</p>}</li>)}</ol>
              </div>
            ))}
          </div>
        </Section>

        <Projects />
        {s.medium && <Blog />}

        <Section id="achievements" title="Achievements and certifications">
          <div className="two">
            <div>{p.achievements.map((a) => <div className="card" key={a.title}><h3>{a.title}</h3><p>{a.detail}</p></div>)}</div>
            <div>{p.certifications.map((c) => (
              <div className="card" key={c.title}><h3>{c.link ? <a href={c.link} target="_blank" rel="noreferrer">{c.title}</a> : c.title}</h3>
                <small>{[c.issuer, c.date].filter(Boolean).join(", ")}</small></div>
            ))}</div>
          </div>
        </Section>

        {s.twitter && <Timeline />}

        <Section id="contact" title="Contact">
          <p className="bio">Open to internships and full-time roles. Based in {p.location}.</p>
          <div className="cta">{links.map(([n, u]) => <a key={n} className="btn ghost" href={u} target="_blank" rel="noreferrer">{n}</a>)}</div>
        </Section>
      </main>
      <footer>© {new Date().getFullYear()} {p.name}</footer>
    </>
  );
}

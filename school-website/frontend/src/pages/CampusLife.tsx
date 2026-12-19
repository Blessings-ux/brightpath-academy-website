import { useState } from "react";
import Img from "../components/Img";
import { Card, PageHero, Section } from "../components/Bits";
import { gallery, clubs } from "../data";

const tabs = ["All", "Sports", "Arts", "Science", "Service", "Academics"];

export default function CampusLife() {
  const [tab, setTab] = useState("All");
  const shown = gallery.filter(([, cat]) => tab === "All" || cat === tab);
  return (
    <>
      <PageHero eyebrow="Campus life" title="Life beyond the classroom" text="Clubs, teams and service projects that build confidence, friendships and character." img="sports.jpg" />
      <section className="section">
        <div className="container">
          <div className="chips">
            {tabs.map((t) => <button key={t} className={`chip ${tab === t ? "on" : ""}`} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          {shown.length === 0 && <p className="lead">Photos for this group are coming soon.</p>}
          <div className="grid-3">
            {shown.map(([t, , img]) => <figure key={t} className="tile"><Img src={img} alt={t} /><figcaption>{t}</figcaption></figure>)}
          </div>
        </div>
      </section>
      <Section eyebrow="Clubs and societies" title="Something for every student" tint>
        <div className="grid-4">{clubs.map(([t, p]) => <Card key={t} title={t} text={p} />)}</div>
      </Section>
    </>
  );
}

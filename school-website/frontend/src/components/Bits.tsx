import { ReactNode } from "react";
import { Notice } from "../data";
import { dateParts } from "../api";

export function PageHero({ eyebrow, title, text, img }: { eyebrow: string; title: string; text: string; img: string }) {
  return (
    <section className="page-hero">
      <div className="container two-col">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
        </div>
        <img className="img hero-img" src={`/images/${img}`} alt="" onError={(e) => (e.currentTarget.style.visibility = "hidden")} />
      </div>
    </section>
  );
}

export function Section({ eyebrow, title, children, tint }: { eyebrow?: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section className={`section ${tint ? "tint" : ""}`}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="card">
      <span className="dot" />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export function NoticeCard({ n, showTag }: { n: Notice; showTag?: boolean }) {
  const { month, day } = dateParts(n.notice_date);
  return (
    <div className="notice">
      <div className="date"><small>{month}</small><b>{day}</b></div>
      <div>
        {showTag && <span className="tag">{n.category}</span>}
        <h3>{n.title}</h3>
        <p>{n.body}</p>
      </div>
    </div>
  );
}

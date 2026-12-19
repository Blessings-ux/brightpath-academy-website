import { Link } from "react-router-dom";
import Img from "../components/Img";
import { Card, PageHero, Section } from "../components/Bits";
import { programs, facilities } from "../data";

export default function Academics() {
  return (
    <>
      <PageHero eyebrow="Academics" title="Programs for every stage" text="A clear path from the first day of nursery to the final year of higher secondary." img="girls.jpg" />
      <section className="section">
        <div className="container">
          {programs.map((p, i) => (
            <div key={p.name} className={`row-feature ${i % 2 ? "flip" : ""}`}>
              <Img src={p.img} alt={p.name} className="side-img short" />
              <div>
                <p className="eyebrow red-text">{p.range}</p>
                <h2>{p.name}</h2>
                <p className="lead">{p.long}</p>
                <Link to="/admissions" className="btn btn-outline">Apply for {p.name.split(" ")[0]}</Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Section eyebrow="Learning environment" title="Facilities that support great teaching" tint>
        <div className="grid-4">{facilities.map(([t, p]) => <Card key={t} title={t} text={p} />)}</div>
      </Section>
    </>
  );
}

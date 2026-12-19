import Img from "../components/Img";
import { Card, PageHero, Section } from "../components/Bits";
import { mission, journey, leaders } from "../data";

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Our story, our values" text="For over 25 years we have helped children grow into confident, capable and caring young people." img="students.jpg" />
      <Section eyebrow="Mission and vision" title="What guides everything we do">
        <div className="grid-4">{mission.map(([t, p]) => <Card key={t} title={t} text={p} />)}</div>
      </Section>
      <section className="section tint">
        <div className="container two-col">
          <Img src="teacher.jpg" alt="Teacher helping students" className="side-img" />
          <div>
            <p className="eyebrow">Message from the principal</p>
            <h2>Every child deserves to be known</h2>
            <p className="lead">Welcome to BrightPath Academy. Great schools are built on strong relationships. Here every student is seen, supported and challenged to do their best.</p>
            <p className="lead">We invite you to visit, meet our teachers and see our school in action.</p>
            <strong className="sign">The Principal</strong>
          </div>
        </div>
      </section>
      <Section eyebrow="Our journey" title="A quarter century of growth">
        <ol className="grid-4 timeline">
          {journey.map(([y, t, p]) => <li key={y}><b>{y}</b><h3>{t}</h3><p>{p}</p></li>)}
        </ol>
      </Section>
      <Section eyebrow="Leadership" title="The people who lead our school" tint>
        <div className="grid-4">
          {leaders.map(([r, s]) => (
            <div key={r} className="card center"><span className="avatar" /><h3>{r}</h3><small className="red-text">{s}</small></div>
          ))}
        </div>
      </Section>
    </>
  );
}

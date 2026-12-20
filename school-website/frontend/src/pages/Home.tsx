import { Link } from "react-router-dom";
import Img from "../components/Img";
import { Card, NoticeCard, Section } from "../components/Bits";
import { features, stats, programs, campusStats, activities } from "../data";
import { useNotices } from "../api";

export default function Home() {
  const notices = useNotices().slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="container two-col">
          <div>
            <p className="eyebrow">Admissions open 2027 – 2028</p>
            <h1 className="big">Learn. Grow. <span>Succeed.</span></h1>
            <p className="lead">At BrightPath Academy we nurture young minds with quality education, moral values and a modern learning environment, so every student can build a brighter tomorrow.</p>
            <div className="actions">
              <Link to="/admissions" className="btn btn-red">Admission Open</Link>
              <Link to="/contact" className="btn btn-outline">Take a Campus Tour</Link>
            </div>
          </div>
          <div className="hero-photo">
            <Img src="hero.jpg" alt="Students at BrightPath Academy" />
            <div className="badge"><b>25+ years</b><small>of academic excellence</small></div>
          </div>
        </div>
      </section>

      <div className="container grid-4 pull-up features">
        {features.map(([t, p]) => <Card key={t} title={t} text={p} />)}
      </div>

      <section className="section">
        <div className="container two-col">
          <Img src="students.jpg" alt="Students" className="side-img" />
          <div>
            <p className="eyebrow">About our school</p>
            <h2>A place where every child can shine</h2>
            <p className="lead">We are committed to high-quality education with a focus on academic excellence, character building and overall development, creating responsible, confident and skilled individuals.</p>
            <div className="grid-2">
              {stats.map(([n, l]) => <div key={l} className="stat"><b>{n}</b><small>{l}</small></div>)}
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Our academic programs" title="Programs designed for every stage">
        <div className="grid-5">
          {programs.map((p) => (
            <div key={p.name} className="program">
              <div className={`program-top ${p.color}`}>{p.range}</div>
              <div className="program-body">
                <h3>{p.name}</h3>
                <p>{p.short}</p>
                <Link to="/admissions" className="link">Enquire →</Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <div className="band">
        <div className="container grid-5">
          {campusStats.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}
        </div>
      </div>

      <Section eyebrow="Beyond the classroom" title="Holistic development through activities">
        <div className="grid-4">
          {activities.map(([t, img]) => (
            <figure key={t} className="tile"><Img src={img} alt={t} /><figcaption>{t}</figcaption></figure>
          ))}
        </div>
      </Section>

      <section className="section tint">
        <div className="container grid-3">
          <div className="panel">
            <p className="eyebrow">What parents say</p>
            <blockquote>“BrightPath Academy has transformed my child. The teachers are supportive and the environment is truly nurturing.”</blockquote>
            <small>Parent of a Class 6 student</small>
          </div>
          <div className="panel">
            <h3>Latest notices</h3>
            {notices.map((n) => <NoticeCard key={n.id} n={n} />)}
          </div>
          <div className="panel red">
            <h3>Schedule a campus tour</h3>
            <p>Visit our campus, meet our teachers and see what a day at BrightPath Academy feels like.</p>
            <Link to="/contact" className="btn btn-white">Book your visit</Link>
          </div>
        </div>
      </section>

      <div className="cta">
        <div className="container row">
          <div>
            <h2>Begin your child's journey with us</h2>
            <p>Admissions are open for all classes. Our team replies within two working days.</p>
          </div>
          <Link to="/admissions" className="btn btn-white">Apply for admission</Link>
        </div>
      </div>
    </>
  );
}

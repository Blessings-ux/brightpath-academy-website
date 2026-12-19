import { FormEvent, useState } from "react";
import { PageHero, Section } from "../components/Bits";
import { steps, faqs } from "../data";
import { send } from "../api";

export default function Admissions() {
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = await send("/api/enquiries", Object.fromEntries(new FormData(form)));
    setStatus(ok ? "Thank you! We will reply within two working days." : "Something went wrong. Check your details and try again.");
    if (ok) form.reset();
  }

  return (
    <>
      <PageHero eyebrow="Admissions 2027 – 2028" title="Join our school family" text="Applying is simple. Here is how it works and what to prepare." img="walk.jpg" />
      <Section eyebrow="How to apply" title="Four simple steps" tint>
        <ol className="grid-4">
          {steps.map(([t, p], i) => (
            <li key={t} className="card"><span className="num">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>
          ))}
        </ol>
      </Section>
      <section className="section">
        <div className="container two-col top">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2>Frequently asked questions</h2>
            {faqs.map(([q, a]) => (
              <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
          <form className="form" onSubmit={onSubmit}>
            <h3>Enquire or book a tour</h3>
            <small>Our admissions team replies within two working days.</small>
            <label>Parent / guardian name<input name="parent_name" required /></label>
            <label>Phone<input name="phone" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Class applying for<input name="class_applying" required /></label>
            <button className="btn btn-red" type="submit">Submit enquiry</button>
            {status && <p role="status" className="status">{status}</p>}
          </form>
        </div>
      </section>
    </>
  );
}

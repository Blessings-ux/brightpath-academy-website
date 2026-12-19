import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Card, PageHero } from "../components/Bits";
import { send } from "../api";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const ok = await send("/api/messages", Object.fromEntries(new FormData(form)));
    setStatus(ok ? "Message sent. We reply within one working day." : "Something went wrong. Check your details and try again.");
    if (ok) form.reset();
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title="We would love to hear from you" text="Questions about the school? Send us a message or visit us on campus." img="students.jpg" />
      <section className="section">
        <div className="container grid-4">
          <Card title="Visit us" text="BrightPath Academy, Kutus, Kenya" />
          <Card title="Call us" text="+254 1234 567 890" />
          <Card title="Email" text="info@brightpathacademy.edu" />
          <Card title="Office hours" text="Sun – Thu, 8:00 am – 4:00 pm" />
        </div>
      </section>
      <section className="section tint">
        <div className="container two-col top">
          <form className="form" onSubmit={onSubmit}>
            <h3>Send a message</h3>
            <small>We reply within one working day.</small>
            <label>Your name<input name="name" required /></label>
            <label>Email<input name="email" type="email" required /></label>
            <label>Message<textarea name="message" rows={4} required /></label>
            <button className="btn btn-red" type="submit">Send message</button>
            {status && <p role="status" className="status">{status}</p>}
          </form>
          <div className="panel navy">
            <h3>Come and see us</h3>
            <p>Book a campus tour and see classrooms, labs and playing fields for yourself. Meet the teachers who will know your child by name.</p>
            <Link to="/admissions" className="btn btn-white">Book a tour</Link>
          </div>
        </div>
      </section>
    </>
  );
}

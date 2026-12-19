import { useState } from "react";
import { NoticeCard, PageHero } from "../components/Bits";
import { useNotices } from "../api";

const tabs = ["All", "Admission", "Event", "Academic"];

export default function Notices() {
  const notices = useNotices();
  const [tab, setTab] = useState("All");
  const shown = notices.filter((n) => tab === "All" || n.category === tab);
  return (
    <>
      <PageHero eyebrow="Latest updates" title="News and notices" text="Stay informed about events, deadlines and announcements." img="girls.jpg" />
      <section className="section">
        <div className="container">
          <div className="chips">
            {tabs.map((t) => <button key={t} className={`chip ${tab === t ? "on" : ""}`} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          <div className="grid-2">
            {shown.map((n) => <NoticeCard key={n.id} n={n} showTag />)}
          </div>
        </div>
      </section>
    </>
  );
}

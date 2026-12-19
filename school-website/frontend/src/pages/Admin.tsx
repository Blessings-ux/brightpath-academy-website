import { FormEvent, useEffect, useState } from "react";
import { API } from "../api";

type Row = Record<string, any>;
const KEY = "admin_token";

async function call(path: string, token: string, method = "GET", body?: object) {
  const r = await fetch(API + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 401) throw new Error("401");
  if (!r.ok) throw new Error(String(r.status));
  return r.status === 204 ? null : r.json();
}

export default function Admin() {
  const [token, setToken] = useState(sessionStorage.getItem(KEY) ?? "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("enquiries");
  const [enquiries, setEnquiries] = useState<Row[]>([]);
  const [messages, setMessages] = useState<Row[]>([]);
  const [notices, setNotices] = useState<Row[]>([]);

  function logout() {
    sessionStorage.removeItem(KEY);
    setToken("");
  }

  async function load(t: string) {
    try {
      setEnquiries(await call("/api/admin/enquiries", t));
      setMessages(await call("/api/admin/messages", t));
      const n = await fetch(API + "/api/notices", { headers: { Accept: "application/json" } });
      setNotices(await n.json());
    } catch (e) {
      if ((e as Error).message === "401") logout();
      else setError("Could not load data. Try again.");
    }
  }

  useEffect(() => {
    if (token) load(token);
  }, [token]);

  async function login(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const r = await fetch(API + "/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!r.ok) {
        setError(r.status === 429 ? "Too many tries. Wait a minute." : "Wrong email or password.");
        return;
      }
      const data = await r.json();
      sessionStorage.setItem(KEY, data.token);
      setPassword("");
      setToken(data.token);
    } catch {
      setError("Cannot reach the server. If it was asleep, wait a minute and try again.");
    }
  }

  async function addNotice(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      await call("/api/admin/notices", token, "POST", Object.fromEntries(new FormData(form)));
      form.reset();
      load(token);
    } catch {
      setError("Could not add the notice. Check every box is filled in.");
    }
  }

  async function removeNotice(id: number) {
    if (!window.confirm("Delete this notice?")) return;
    try {
      await call(`/api/admin/notices/${id}`, token, "DELETE");
      load(token);
    } catch {
      setError("Could not delete the notice.");
    }
  }

  const box = { maxWidth: 900, margin: "40px auto", padding: 16 } as const;

  if (!token) {
    return (
      <div style={{ ...box, maxWidth: 380 }}>
        <h2>Admin login</h2>
        <form onSubmit={login}>
          <p><input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%" }} /></p>
          <p><input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: "100%" }} /></p>
          <button type="submit">Sign in</button>
        </form>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
      </div>
    );
  }

  return (
    <div style={box}>
      <p style={{ textAlign: "right" }}><button onClick={logout}>Log out</button></p>
      <h2>Admin</h2>
      <p>
        {["enquiries", "messages", "notices"].map((t) => (
          <button key={t} onClick={() => setTab(t)} style={{ marginRight: 8, fontWeight: tab === t ? "bold" : "normal" }}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </p>
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {tab === "enquiries" && (
        <table cellPadding={6} border={1} style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead><tr><th>Date</th><th>Parent</th><th>Phone</th><th>Email</th><th>Class</th></tr></thead>
          <tbody>
            {enquiries.map((r) => (
              <tr key={r.id}>
                <td>{String(r.created_at).slice(0, 10)}</td><td>{r.parent_name}</td><td>{r.phone}</td><td>{r.email}</td><td>{r.class_applying}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "messages" && (
        <table cellPadding={6} border={1} style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead><tr><th>Date</th><th>Name</th><th>Email</th><th>Message</th></tr></thead>
          <tbody>
            {messages.map((r) => (
              <tr key={r.id}>
                <td>{String(r.created_at).slice(0, 10)}</td><td>{r.name}</td><td>{r.email}</td><td>{r.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === "notices" && (
        <>
          <form onSubmit={addNotice} style={{ marginBottom: 24 }}>
            <p><input name="notice_date" type="date" required /></p>
            <p>
              <select name="category" required defaultValue="Event">
                <option>Admission</option><option>Event</option><option>Academic</option>
              </select>
            </p>
            <p><input name="title" placeholder="Title" required maxLength={255} style={{ width: "100%" }} /></p>
            <p><input name="body" placeholder="Short text" required maxLength={255} style={{ width: "100%" }} /></p>
            <button type="submit">Add notice</button>
          </form>
          <table cellPadding={6} border={1} style={{ borderCollapse: "collapse", width: "100%" }}>
            <thead><tr><th>Date</th><th>Category</th><th>Title</th><th></th></tr></thead>
            <tbody>
              {notices.map((r) => (
                <tr key={r.id}>
                  <td>{r.notice_date}</td><td>{r.category}</td><td>{r.title}</td>
                  <td><button onClick={() => removeNotice(r.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
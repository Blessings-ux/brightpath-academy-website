import { useEffect, useState } from "react";
import { Notice, fallbackNotices } from "./data";

export const API = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";
const headers = { "Content-Type": "application/json", Accept: "application/json", "ngrok-skip-browser-warning": "1" };

// Ask Laravel for notices. If it is not running, show the sample notices.
export function useNotices() {
  const [notices, setNotices] = useState<Notice[]>(fallbackNotices);
  useEffect(() => {
    fetch(API +"/api/notices", { headers })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data: Notice[]) => data.length && setNotices(data))
      .catch(() => {});
  }, []);
  return notices;
}

// Send a form to Laravel. Returns true if it worked.
export async function send(path: string, data: object): Promise<boolean> {
  try {
    const r = await fetch(API + path, { method: "POST", headers, body: JSON.stringify(data) });
    return r.ok;
  } catch {
    return false;
  }
}

export function dateParts(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return {
    month: d.toLocaleString("en", { month: "short" }).toUpperCase(),
    day: String(d.getDate()).padStart(2, "0"),
  };
}

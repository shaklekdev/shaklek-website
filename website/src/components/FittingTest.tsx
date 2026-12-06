"use client";

import { useEffect, useState } from "react";
import OnlineFitting, { type OnlineFittingResult } from "@/components/OnlineFitting";

// See app/dashboard/fitting-test/page.tsx. In-memory only: closing the tab
// forgets every result, by design (these are other people's body numbers).
const ROWS: { key: string; label: string }[] = [
  { key: "bust", label: "Bust" },
  { key: "waist", label: "Waist" },
  { key: "hip", label: "Hip" },
  { key: "shoulder", label: "Shoulders" },
  { key: "sleeve", label: "Arm length" },
  { key: "upperArm", label: "Upper arm" },
  { key: "outseam", label: "Waist to floor" },
  { key: "inseam", label: "Inside leg" },
];

type Run = { who: string; height: number; est: Record<string, number>; tape: Record<string, string> };

export default function FittingTest() {
  const [who, setWho] = useState("");
  const [open, setOpen] = useState(false);
  // Kept in sessionStorage (this tab, this phone only) so a reload does not
  // lose a session: mobile Safari often reloads the page while the photo
  // picker is open. Never sent anywhere; cleared when the tab closes or with
  // "Start over".
  const KEY = "shaklek-fitting-test";
  const [runs, setRuns] = useState<Run[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setRuns(saved);
    } catch {
      // ignore a corrupt entry
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(runs));
    } catch {
      // storage full or blocked: the page still works, it just will not survive a reload
    }
  }, [runs, loaded]);
  const [copied, setCopied] = useState(false);

  function done(r: OnlineFittingResult) {
    setOpen(false);
    const est = r.estimate as unknown as Record<string, number>;
    setRuns((rs) => [...rs, { who: who.trim() || `Person ${rs.length + 1}`, height: est.height, est, tape: {} }]);
    setWho("");
  }

  function setTape(i: number, key: string, v: string) {
    setRuns((rs) => rs.map((r, j) => (j === i ? { ...r, tape: { ...r.tape, [key]: v } } : r)));
  }

  function csv() {
    const head = ["who", "height", ...ROWS.flatMap((r) => [`${r.key}_est`, `${r.key}_tape`])].join(",");
    const lines = runs.map((r) =>
      [r.who.replace(/,/g, " "), r.height, ...ROWS.flatMap((row) => [r.est[row.key] ?? "", r.tape[row.key] ?? ""])].join(","),
    );
    return [head, ...lines].join("\n");
  }

  // SHARE FIRST, then copy, then show the text. "Copy all results" did not
  // work on the founder's phone (2026-12-06): mobile browsers often refuse
  // the clipboard. The phone's share sheet (WhatsApp, Notes, Mail) always
  // works, and the text box below is the last resort: select all, copy.
  const [showText, setShowText] = useState(false);
  async function copy() {
    const text = csv();
    try {
      if (navigator.share) {
        await navigator.share({ title: "Fitting test", text });
        return;
      }
    } catch {
      // cancelled or refused: fall through to the clipboard
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setShowText(true);
    }
  }

  const btn = "flex min-h-11 items-center justify-center bg-text px-5 text-sm text-white";

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-10">
      <h1 className="text-xl font-semibold">Fitting test</h1>
      <p className="mt-2 text-sm text-text-2">
        Run the online fitting, keep the numbers as they come (do not edit them), then type the tape
        measurement next to each one. Results stay on this phone until you close the tab; send them before closing.
      </p>

      <div className="mt-6 flex gap-2">
        <input
          value={who}
          onChange={(e) => setWho(e.target.value)}
          placeholder="Initials (optional)"
          className="min-h-11 flex-1 border border-border-strong px-3 text-sm"
        />
        <button type="button" className={btn} onClick={() => setOpen(true)}>
          Start
        </button>
      </div>

      {runs.map((r, i) => (
        <div key={i} className="mt-8">
          <p className="text-sm font-medium">
            {r.who} · {r.height} cm
          </p>
          <table className="mt-2 w-full text-sm">
            <thead>
              <tr className="text-left text-text-3">
                <th className="py-1 font-normal">Measurement</th>
                <th className="py-1 font-normal">Tool</th>
                <th className="py-1 font-normal">Tape</th>
                <th className="py-1 font-normal">Gap</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const e = r.est[row.key];
                const t = Number(r.tape[row.key]);
                const gap = r.tape[row.key] && Number.isFinite(t) && e ? t - e : null;
                return (
                  <tr key={row.key} className="border-t border-border">
                    <td className="py-1.5">{row.label}</td>
                    <td className="py-1.5">{e ? `${e}` : "–"}</td>
                    <td className="py-1.5">
                      <input
                        inputMode="decimal"
                        value={r.tape[row.key] ?? ""}
                        onChange={(ev) => setTape(i, row.key, ev.target.value)}
                        className="w-20 border border-border-strong px-2 py-1 text-base"
                      />
                    </td>
                    <td className={`py-1.5 ${gap !== null && Math.abs(gap) > 3 ? "font-medium text-[#8a1c1c]" : ""}`}>
                      {gap === null ? "" : `${gap > 0 ? "+" : ""}${gap.toFixed(1)}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}

      {runs.length > 0 && (
        <button type="button" className={`${btn} mt-8 w-full`} onClick={copy}>
          {copied ? "Copied" : "Send the results"}
        </button>
      )}
      {runs.length > 0 && (
        <button type="button" className="mt-3 w-full text-center text-xs text-text-3 underline" onClick={() => setShowText((v) => !v)}>
          {showText ? "Hide the text" : "Show the results as text"}
        </button>
      )}
      {runs.length > 0 && (
        <button
          type="button"
          className="mt-6 w-full text-center text-xs text-text-3 underline"
          onClick={() => {
            if (window.confirm("Clear every result on this page?")) setRuns([]);
          }}
        >
          Start over
        </button>
      )}
      {showText && (
        <textarea readOnly value={csv()} rows={8} className="mt-2 w-full border border-border-strong p-2 font-mono text-xs" onFocus={(e) => e.currentTarget.select()} />
      )}

      {open ? <OnlineFitting onDone={done} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}

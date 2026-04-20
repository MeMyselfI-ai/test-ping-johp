"use client";

import { useState } from "react";

type PingResult = {
  status: string;
  message: string;
  timestamp: string;
  latencyMs: number;
};

export default function Home() {
  const [result, setResult] = useState<PingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function sendPing() {
    setLoading(true);
    setError(null);
    const start = performance.now();
    try {
      const res = await fetch("/api/ping", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as Omit<PingResult, "latencyMs">;
      const latencyMs = Math.round(performance.now() - start);
      setResult({ ...data, latencyMs });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        padding: "2rem",
      }}
    >
      <h1 style={{ fontSize: "2rem", fontWeight: 600 }}>Test Ping</h1>
      <p style={{ opacity: 0.7 }}>Click the button to ping the API.</p>
      <button
        onClick={sendPing}
        disabled={loading}
        style={{
          padding: "0.75rem 1.5rem",
          fontSize: "1rem",
          fontWeight: 500,
          background: loading ? "#444" : "#fff",
          color: loading ? "#aaa" : "#0a0a0a",
          border: "none",
          borderRadius: "0.5rem",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "background 0.15s ease",
        }}
      >
        {loading ? "Pinging…" : "Ping"}
      </button>
      {result && (
        <pre
          style={{
            background: "#171717",
            padding: "1rem",
            borderRadius: "0.5rem",
            border: "1px solid #262626",
            fontSize: "0.875rem",
            maxWidth: "32rem",
            width: "100%",
            overflowX: "auto",
          }}
        >
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
      {error && (
        <p style={{ color: "#f87171" }}>Error: {error}</p>
      )}
    </main>
  );
}

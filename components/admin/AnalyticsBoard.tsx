"use client";

import { useEffect, useState } from "react";
import type { AnalyticsSnapshot } from "@/lib/analytics";

const blank: AnalyticsSnapshot = {
  configured: false,
  live: 0,
  ranges: {
    today: { views: 0, uniques: 0 },
    d7: { views: 0, uniques: 0 },
    d30: { views: 0, uniques: 0 },
  },
  topPages: [],
  topCountries: [],
  topCities: [],
  topReferrers: [],
};

function List({ title, rows }: { title: string; rows: { name: string; views: number; extra?: string }[] }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {rows.length === 0 ? (
        <p>No visits yet.</p>
      ) : (
        <ol>
          {rows.map((row) => (
            <li key={row.name}>
              <span>
                {row.name}
                {row.extra ? <small> · {row.extra}</small> : null}
              </span>
              <strong>{row.views}</strong>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default function AnalyticsBoard() {
  const [data, setData] = useState<AnalyticsSnapshot>(blank);
  const [updated, setUpdated] = useState<string>("");

  useEffect(() => {
    let stop = false;
    const load = async () => {
      const response = await fetch("/api/admin/analytics", { cache: "no-store" });
      if (response.status === 401) {
        window.location.href = "/admin/login";
        return;
      }
      const json = (await response.json()) as AnalyticsSnapshot;
      if (!stop) {
        setData(json);
        setUpdated(new Date().toLocaleTimeString());
      }
    };
    load();
    const id = window.setInterval(load, 15000);
    return () => {
      stop = true;
      window.clearInterval(id);
    };
  }, []);

  return (
    <>
      <h1>Visitors</h1>
      <p className="admin__lede">
        First-party page views. Live means the last 5 minutes. Today is Bangladesh time.
        {updated ? ` Updated ${updated}.` : ""} Refreshes every 15 seconds.
      </p>
      {!data.configured ? (
        <p className="admin-error">Connect Postgres (POSTGRES_URL or DATABASE_URL) to store visits.</p>
      ) : null}
      <div className="stats">
        <article className="stat">
          <span>Live visitors</span>
          <strong>{data.live}</strong>
          <small>last 5 minutes</small>
        </article>
        <article className="stat">
          <span>Today</span>
          <strong>{data.ranges.today.views}</strong>
          <small>{data.ranges.today.uniques} unique</small>
        </article>
        <article className="stat">
          <span>7 days</span>
          <strong>{data.ranges.d7.views}</strong>
          <small>{data.ranges.d7.uniques} unique</small>
        </article>
        <article className="stat">
          <span>30 days</span>
          <strong>{data.ranges.d30.views}</strong>
          <small>{data.ranges.d30.uniques} unique</small>
        </article>
      </div>
      <div className="admin-grid">
        <List
          title="Top pages"
          rows={data.topPages.map((row) => ({ name: row.path, views: row.views, extra: `${row.uniques} unique` }))}
        />
        <List title="Countries" rows={data.topCountries} />
        <List title="Cities" rows={data.topCities} />
        <List title="Referrers" rows={data.topReferrers} />
      </div>
    </>
  );
}

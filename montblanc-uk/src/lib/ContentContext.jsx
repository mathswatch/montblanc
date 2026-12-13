import React, { createContext, useContext, useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [map, setMap] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    base44.entities.Content
      .list()
      .then((rows) => {
        if (!active) return;
        const m = {};
        rows.forEach((r) => { m[r.key] = r.value; });
        setMap(m);
      })
      .catch(() => {})
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  const get = (key, fallback) => {
    const v = map[key];
    return v != null && v !== "" ? v : fallback;
  };
  const getJSON = (key, fallback) => {
    const raw = map[key];
    if (raw == null || raw === "") return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  };

  return (
    <ContentContext.Provider value={{ get, getJSON, loaded, map }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) return { get: (_k, f) => f, getJSON: (_k, f) => f, loaded: true, map: {} };
  return ctx;
}
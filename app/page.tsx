"use client";

import { useMemo, useState } from "react";
import { categories, filterTools } from "@/lib/tools";

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const results = useMemo(() => filterTools(query, category), [query, category]);

  return (
    <main className="wrap">
      <header className="hero">
        <h1>AI Hub Gratuito</h1>
        <p>Discover free and freemium AI tools, all in one place.</p>
      </header>

      <div className="controls">
        <input
          className="search"
          type="search"
          placeholder="Search tools, e.g. image, chat, transcribe..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search AI tools"
        />
        <div className="chips">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${c === category ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="count" data-testid="result-count">
        Showing {results.length} tool{results.length === 1 ? "" : "s"}
      </p>

      {results.length === 0 ? (
        <div className="empty">No tools match your search. Try another term.</div>
      ) : (
        <div className="grid">
          {results.map((tool) => (
            <a
              key={tool.id}
              className="card"
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="card-head">
                <h3>{tool.name}</h3>
                <span className={`badge ${tool.free}`}>{tool.free}</span>
              </div>
              <p>{tool.description}</p>
              <span className="cat">{tool.category}</span>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}

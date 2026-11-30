import React, { useState } from "react";
import { wedding, formatDate } from "../content";
import "./Hero.css";

export default function Hero({ onOpen }) {
  const [phase, setPhase] = useState("closed");
  function finish(event) {
    if (event.animationName !== "swing-right") return;
    setPhase("open");
    onOpen();
  }
  return (
    <section
      id="invitation"
      className="hero"
      data-phase={phase}
      aria-label="Wedding invitation"
    >
      <img
        className="ceremony"
        src="/photos/ceremony.jpg"
        fetchPriority="high"
        alt={
          phase === "open"
            ? "Indian wedding ceremony under a flower-covered mandap"
            : ""
        }
      />
      {phase === "open" && (
        <div className="inscription">
          <p className="salutation">Together with our families</p>
          <h1>
            {wedding.first} <i>&amp;</i> {wedding.second}
          </h1>
          <p className="invited">invite you to celebrate our wedding</p>
          <time dateTime={wedding.date}>{formatDate(wedding.date)}</time>
        </div>
      )}
      {phase !== "open" && (
        <button
          className="doors"
          aria-label="Open invitation"
          aria-disabled={phase === "opening"}
          onClick={() => setPhase("opening")}
        >
          <span className="door left-door" aria-hidden="true" />
          <span
            className="door right-door"
            aria-hidden="true"
            onAnimationEnd={finish}
          />
          {phase === "closed" && (
            <span className="door-seal">Open invitation</span>
          )}
        </button>
      )}
    </section>
  );
}

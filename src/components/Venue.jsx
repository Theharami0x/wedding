import React from "react";
import { wedding, formatDate } from "../content";
import "./Venue.css";

export default function Venue() {
  const query = encodeURIComponent(wedding.mapQuery);
  return (
    <section className="venue" id="venue" aria-labelledby="venue-title">
      <div>
        <p className="overline">The wedding venue</p>
        <h2 id="venue-title">{wedding.venue}</h2>
        <p>{wedding.address}</p>
        <p>
          <time dateTime={wedding.date}>{formatDate(wedding.date)}</time> ·{" "}
          {new Intl.DateTimeFormat("en-IN", {
            hour: "numeric",
            minute: "2-digit",
            timeZone: "Asia/Kolkata",
          }).format(
            new Date(wedding.date + "T" + wedding.localTime + ":00+05:30"),
          )}
        </p>
        {wedding.demo && <small>Sample venue &amp; schedule</small>}
        <a
          href={"https://www.google.com/maps/dir/?api=1&destination=" + query}
          target="_blank"
          rel="noreferrer"
        >
          Get Directions
        </a>
      </div>
      <img
        className="palace-exterior"
        src="/photos/samode-palace.jpg"
        loading="lazy"
        alt="Samode Palace overlooking its formal garden"
      />
      <iframe
        title={"Google Map of " + wedding.venue}
        src={"https://maps.google.com/maps?q=" + query + "&z=15&output=embed"}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  );
}

import React, { useRef, useState } from "react";
import { formatDate, wedding } from "../content";
import "./CardDeck.css";

export default function CardDeck({ id, collection }) {
  const { title, introduction, cards } = collection;
  const track = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);

  function slideSpacing() {
    const [first, second] = track.current.children;
    return second ? second.offsetLeft - first.offsetLeft : 1;
  }

  function show(index) {
    const target = Math.max(0, Math.min(cards.length - 1, index));
    track.current.scrollTo({
      left: slideSpacing() * target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  // Touch and trackpads use native horizontal scrolling. Add the same drag on desktop.
  function beginDrag(event) {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const element = event.currentTarget;
    drag.current = {
      x: event.clientX,
      left: element.scrollLeft,
      index: active,
    };
    element.dataset.dragging = "true";
    element.setPointerCapture(event.pointerId);
  }
  function moveDrag(event) {
    if (drag.current)
      track.current.scrollLeft =
        drag.current.left + drag.current.x - event.clientX;
  }
  function finishDrag(event) {
    const start = drag.current;
    if (!start) return;
    drag.current = null;
    delete track.current.dataset.dragging;
    const delta = start.x - event.clientX;
    show(start.index + (Math.abs(delta) > 35 ? Math.sign(delta) : 0));
  }

  return (
    <section className="gallery" id={id} aria-labelledby={id + "-title"}>
      <div className="gallery-heading">
        <span className="floral" aria-hidden="true">
          ❦
        </span>
        <h2 id={id + "-title"}>{title}</h2>
        <p>{introduction}</p>
      </div>
      <div className="album">
        <div
          className="slide-track"
          ref={track}
          tabIndex={0}
          role="region"
          aria-label={title + " photographs"}
          onScroll={(event) => {
            const el = event.currentTarget;
            setActive(
              Math.max(
                0,
                Math.min(
                  cards.length - 1,
                  Math.round(el.scrollLeft / slideSpacing()),
                ),
              ),
            );
          }}
          onPointerDown={beginDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onLostPointerCapture={() => {
            drag.current = null;
            delete track.current.dataset.dragging;
          }}
          onKeyDown={(event) => {
            if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
              event.preventDefault();
              show(active + (event.key === "ArrowRight" ? 1 : -1));
            }
          }}
        >
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="slide"
              data-active={index === active}
            >
              <img
                src={"/photos/" + card.image + ".jpg"}
                alt={card.alt}
                loading="lazy"
                draggable={false}
              />
              <div className="caption">
                <h3>{card.title}</h3>
                {card.date && (
                  <time dateTime={card.date}>
                    {formatDate(card.date)} · {card.time}
                  </time>
                )}
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="gallery-controls">
          <button
            aria-label={"Previous " + title + " photo"}
            disabled={active === 0}
            onClick={() => show(active - 1)}
          >
            ←
          </button>
          <span aria-live="polite">
            {active + 1} / {cards.length}
          </span>
          <button
            aria-label={"Next " + title + " photo"}
            disabled={active >= cards.length - 1}
            onClick={() => show(active + 1)}
          >
            →
          </button>
        </div>
      </div>
      {id === "festivities" && wedding.demo && (
        <small>Sample celebration dates</small>
      )}
    </section>
  );
}

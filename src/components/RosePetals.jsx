import React from "react";
import "./RosePetals.css";

export default function RosePetals() {
  return (
    <div className="rose-rain" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <span
          key={index}
          style={{
            left: ((index * 37 + 3) % 100) + "%",
            "--fall": 11 + (index % 6) + "s",
            "--delay": -(index * 4.3) + "s",
            "--drift": (index % 2 ? 1 : -1) * (22 + index * 2) + "px",
            "--size": 8 + (index % 7) + "px",
          }}
        >
          <i />
        </span>
      ))}
    </div>
  );
}

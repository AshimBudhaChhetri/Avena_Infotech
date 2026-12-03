import React from "react";
import "./Loader.scss";

// SVG parts
import avenaWord from "../../assets/logoparts/avena.svg";   // "Avena" text
import curve1    from "../../assets/logoparts/curve1.svg";  // outer teal arc
import curve2    from "../../assets/logoparts/curve2.svg";  // dark crescent
import curve3    from "../../assets/logoparts/curve3.svg";  // bottom teal smile

/**
 * Static layout for alignment. No animations.
 * Tweak scale and offsets in the style objects below.
 */
export default function Loader() {
  return (
    <div className="avena-loader avena-loader--static">
      <div className="avena-loader__inner" role="img" aria-label="Logo layout">
        {/* optional grid for alignment */}
        <div className="align-grid" aria-hidden="true" />

        {/* Curves (order matters for stacking) */}
        <img
          src={curve1}
          alt=""
          className="part part--curve1"
          style={{
            // tweak here
            width: "56%",
            top: "18%",
            left: "22%",
            transform: "translate(-50%, -50%) rotate(0deg)",
          }}
          draggable="false"
        />
        <img
          src={curve2}
          alt=""
          className="part part--curve2"
          style={{
            width: "58%",
            top: "46%",
            left: "38%",
            transform: "translate(-50%, -50%) rotate(0deg)",
          }}
          draggable="false"
        />
        <img
          src={curve3}
          alt=""
          className="part part--curve3"
          style={{
            width: "52%",
            top: "64%",
            left: "52%",
            transform: "translate(-50%, -50%) rotate(0deg)",
          }}
          draggable="false"
        />

        {/* Wordmark */}
        <img
          src={avenaWord}
          alt="Avena"
          className="wordmark"
          style={{
            width: "50%",
            bottom: "12%",
          }}
          draggable="false"
        />
      </div>
    </div>
  );
}

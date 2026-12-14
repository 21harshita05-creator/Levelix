import React from "react";
import "./Loader.css";

export default function Loader({ label = "Loading...", size = "medium", fullPage = false }) {
  return (
    <div className={`lx-loader ${fullPage ? "lx-loader-full" : ""}`} role="status" aria-live="polite">
      <span className={`lx-loader-spinner lx-loader-${size}`} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

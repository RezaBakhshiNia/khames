"use client";
import { useState } from "react";

export default function CardNumber({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <span className="card-no-wrap">
      <span className="card-no">{value}</span>
      <button
        type="button"
        className={`copy-btn ${copied ? "copied" : ""}`}
        onClick={copy}
        aria-label="کپی شماره کارت"
      >
        {copied ? "کپی شد ✓" : "کپی"}
      </button>
    </span>
  );
}

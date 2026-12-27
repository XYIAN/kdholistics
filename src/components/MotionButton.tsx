"use client";

import { useEffect } from "react";
import { controls } from "@/content/every-page";
import { followMotion, toggleMotion } from "@/lib/motion";

/** Stills everything that moves, on every page. */
export default function MotionButton() {
  useEffect(followMotion, []);
  return (
    <button type="button" className="button-quiet needs-script" onClick={toggleMotion}>
      <span className="when-moving">{controls.stopMotion}</span>
      <span className="when-still">{controls.allowMotion}</span>
    </button>
  );
}

"use client";

import { useEffect } from "react";
import { followMotion, toggleMotion } from "@/lib/motion";

/** Stills everything that moves, on every page. */
export default function MotionButton() {
  useEffect(followMotion, []);
  return (
    <button type="button" className="button-quiet needs-script" onClick={toggleMotion}>
      <span className="when-moving">Stop all motion</span>
      <span className="when-still">Turn motion on</span>
    </button>
  );
}

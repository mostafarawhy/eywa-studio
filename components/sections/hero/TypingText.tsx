"use client";

import React from "react";

export default function TypingText() {
  const words = ["Eywa", "Brand", "Motion", "Eywa"];
  const [index, setIndex] = React.useState(0);
  const [displayed, setDisplayed] = React.useState("");
  const [deleting, setDeleting] = React.useState(false);

  React.useEffect(() => {
    const target = words[index % words.length];
    if (!deleting && displayed.length < target.length) {
      const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 120);
      return () => clearTimeout(t);
    } else if (!deleting && displayed.length === target.length) {
      const t = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length > 0) {
      const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 80);
      return () => clearTimeout(t);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex(i => i + 1);
    }
  }, [displayed, deleting, index]);

  return <span>{displayed}</span>;
}

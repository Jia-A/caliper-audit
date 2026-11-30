"use client";
// Copies text: the install command on the landing page, and each code block in the docs.
import { useState } from "react";

export default function CopyButton({ text, label = "Copy the install command" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard blocked: the text stays selectable
    }
  }

  return (
    <button type="button" className="copy" onClick={copy} aria-label={label}>
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

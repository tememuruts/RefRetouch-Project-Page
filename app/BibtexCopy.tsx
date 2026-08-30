"use client";

import { useState } from "react";

export function BibtexCopy({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCitation() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="bibtex-card">
      <div className="bibtex-toolbar">
        <span>BibTeX</span>
        <button type="button" onClick={copyCitation} aria-live="polite">
          {copied ? "Copied" : "Copy citation"}
        </button>
      </div>
      <pre><code>{value}</code></pre>
    </div>
  );
}

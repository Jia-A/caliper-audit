// A code block: the <pre> shiki rendered at build time (rehype-docs), a language label, and the
// site's copy button. The only browser code here is the button.
import CopyButton from "../../copy-button.js";

const LABELS = { sh: "Terminal", js: "JavaScript", jsonc: "JSONC", mermaid: "Mermaid" };

export default function CodeBlock({ lang, code, children }) {
  return (
    <figure className="code">
      <figcaption>
        <span>{LABELS[lang] ?? "Output"}</span>
        <CopyButton text={code} label="Copy code" />
      </figcaption>
      {children}
    </figure>
  );
}

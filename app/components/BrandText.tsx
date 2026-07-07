import { Fragment } from "react";

/**
 * Highlights company names in body text with their brand colors —
 * "ServiceNow" in ServiceNow teal, "Armis" in Armis purple. Pass a plain
 * string; it splits on the brand words and wraps each occurrence in a
 * colored span, leaving the rest untouched.
 */
export default function BrandText({ children }: { children: string }) {
  const parts = children.split(/(ServiceNow|Armis)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part === "ServiceNow")
          return (
            <span key={i} className="text-servicenow font-medium">
              {part}
            </span>
          );
        if (part === "Armis")
          return (
            <span key={i} className="text-armis-text font-medium">
              {part}
            </span>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

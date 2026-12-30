import { createElement, Fragment, type ReactNode } from "react";
import "./RichText.css";

const blockedTags = new Set([
  "audio",
  "base",
  "button",
  "embed",
  "form",
  "iframe",
  "input",
  "link",
  "math",
  "meta",
  "object",
  "script",
  "select",
  "source",
  "style",
  "svg",
  "textarea",
  "video",
]);

function safeHref(href: string | null): string | null {
  const value = href?.trim();
  if (!value) return null;

  try {
    const protocol = new URL(value, "https://rich-text.invalid").protocol;
    return ["http:", "https:", "mailto:", "tel:"].includes(protocol) ? value : null;
  } catch {
    return null;
  }
}

function renderTextNode(text: string, key: string): ReactNode {
  const lines = text.split(/\r?\n/);
  const rendered: ReactNode[] = [];
  let plainText: string[] = [];

  const flushPlainText = () => {
    if (plainText.length > 0) {
      rendered.push(plainText.join("\n"));
      plainText = [];
    }
  };

  lines.forEach((line, index) => {
    const heading = /^[ \t]{0,3}(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/.exec(line);
    if (!heading) {
      plainText.push(line);
      return;
    }

    flushPlainText();
    const level = heading[1].length;
    rendered.push(createElement(`h${level}`, { key: `${key}.${index}` }, heading[2].trim()));
  });

  flushPlainText();
  if (rendered.length === 0) return text;
  return <Fragment key={key}>{rendered}</Fragment>;
}

function renderNode(node: Node, key: string, parseMarkdownHeadings = true): ReactNode {
  if (node.nodeType === Node.TEXT_NODE) {
    const text = node.textContent ?? "";
    return parseMarkdownHeadings ? renderTextNode(text, key) : text;
  }
  if (!(node instanceof Element)) return null;

  const tag = node.tagName.toLowerCase();
  if (blockedTags.has(tag)) return null;

  const paragraphHeading = tag === "p"
    ? /^#{1,6}[ \t]+(.+?)\s*$/.exec(node.textContent?.trim() ?? "")
    : null;
  if (paragraphHeading) {
    const level = /^#+/.exec(node.textContent?.trim() ?? "")?.[0].length ?? 1;
    return createElement(`h${level}`, { key }, paragraphHeading[1].trim());
  }
  if (tag === "p" && !node.textContent?.trim()) return null;

  const parseChildrenHeadings = !["a", "b", "strong", "em", "i", "code", "pre", "li", "blockquote", "p"].includes(tag);
  const children = Array.from(node.childNodes).map((child, index) =>
    renderNode(child, `${key}.${index}`, parseChildrenHeadings),
  );

  switch (tag) {
    case "a": {
      const href = safeHref(node.getAttribute("href"));
      return href
        ? <a key={key} href={href} rel="noreferrer">{children}</a>
        : <Fragment key={key}>{children}</Fragment>;
    }
    case "b":
    case "strong":
      return <strong key={key}>{children}</strong>;
    case "blockquote":
      return <blockquote key={key}>{children}</blockquote>;
    case "br":
      return <br key={key} />;
    case "code":
      return <code key={key}>{children}</code>;
    case "del":
    case "s":
      return <del key={key}>{children}</del>;
    case "em":
    case "i":
      return <em key={key}>{children}</em>;
    case "h1":
      return <h1 key={key}>{children}</h1>;
    case "h2":
      return <h2 key={key}>{children}</h2>;
    case "h3":
      return <h3 key={key}>{children}</h3>;
    case "h4":
      return <h4 key={key}>{children}</h4>;
    case "h5":
      return <h5 key={key}>{children}</h5>;
    case "h6":
      return <h6 key={key}>{children}</h6>;
    case "li":
      return <li key={key}>{children}</li>;
    case "ol":
      return <ol key={key}>{children}</ol>;
    case "p":
      return <p key={key}>{children}</p>;
    case "pre":
      return <pre key={key}>{children}</pre>;
    case "u":
      return <u key={key}>{children}</u>;
    case "ul":
      return <ul key={key}>{children}</ul>;
    default:
      return <Fragment key={key}>{children}</Fragment>;
  }
}

export default function RichText({ content, className = "" }: { content: string; className?: string }) {
  const parsed = new DOMParser().parseFromString(content, "text/html");
  const children = Array.from(parsed.body.childNodes).map((node, index) =>
    renderNode(node, String(index)),
  );

  return <div className={`rich-text ${className}`.trim()}>{children}</div>;
}

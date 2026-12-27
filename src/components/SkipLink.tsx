"use client";

/**
 * The first thing the Tab key reaches. It moves the focus itself: followed as a plain link it leaves an entry in
 * the browser's history that Next.js does not know, and the Back button would change the address but not the page.
 */
export default function SkipLink() {
  return (
    <a
      className="skip-link"
      href="#content"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById("content")?.focus();
      }}
    >
      Skip to content
    </a>
  );
}

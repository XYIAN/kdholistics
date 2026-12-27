"use client";

import { Accordion, AccordionTab } from "primereact/accordion";

interface Topic {
  title: string;
  text: string;
  prompts: string[];
}

/** PrimeReact takes closed topics out of the page. They stay, hidden by _accordion.scss, so that search engines read them. */
const keepClosed = { transition: { unmountOnExit: false, timeout: 300 } };

/** Topics that open and close. */
export default function JournalingTopics({ topics }: { topics: Topic[] }) {
  // Without an id PrimeReact makes one up in the browser, and leaves the whole list out of the page until then.
  return (
    <Accordion id="journaling">
      {topics.map(({ title, text, prompts }) => (
        <AccordionTab key={title} header={title} pt={keepClosed}>
          <p>{text}</p>
          <ul>
            {prompts.map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
        </AccordionTab>
      ))}
    </Accordion>
  );
}

import { Fragment, useRef } from "react";
import useReveal from "../../hooks/useReveal";

// shows any [PLACEHOLDER: ...] text highlighted so it is easy to find and replace later
function Paragraph({ text }) {
  const parts = text.split(/(\[PLACEHOLDER[^\]]*\])/);

  return (
    <p className="mt-4">
      {parts.map((part, index) =>
        part.startsWith("[PLACEHOLDER") ? (
          <mark key={index} className="rounded-box bg-cream px-1.5 py-0.5 text-ink">
            {part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

// renders one block of a section: a paragraph, a bullet list or an outside link
function Block({ block }) {
  if (block.type === "list") {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6">
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.type === "link") {
    return (
      <p className="mt-4">
        {block.label}{" "}
        <a href={block.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4 hover:text-tan">
          {block.text}
        </a>
      </p>
    );
  }

  return <Paragraph text={block.text} />;
}

function LegalPage({ content }) {
  const sectionRef = useRef(null);
  useReveal(sectionRef, "[data-reveal]", { y: 30, stagger: 0.06 });
  const { label, title, subtitle, intro, sections } = content;

  return (
    <section ref={sectionRef} aria-labelledby="legal-heading" className="page-width-small section-space lg:px-[80px]">
      <div>
        <div className="text-center">
          <p data-reveal className="label">
            {label}
          </p>
          <h1 id="legal-heading" data-reveal className="mt-4 md:whitespace-nowrap">
            {title}
          </h1>
          <p data-reveal className="text-lead mt-5 text-ink">
            {subtitle}
          </p>
        </div>

        <div data-reveal className="mt-8">
          {(Array.isArray(intro) ? intro : [intro]).map((text, index) => (
            <p key={text} className={index > 0 ? "mt-4" : ""}>
              {text}
            </p>
          ))}
        </div>

        <div className="mt-10 xl:mt-14">
          {sections.map((section) => (
            <div key={section.title} data-reveal className="border-t-[1.5px] border-tan/50 py-8 last:border-b-[1.5px]">
              <h2 className="text-2xl">{section.title}</h2>
              {section.content
                ? section.content.map((block, index) => <Block key={index} block={block} />)
                : section.paragraphs.map((text) => <Paragraph key={text} text={text} />)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LegalPage;

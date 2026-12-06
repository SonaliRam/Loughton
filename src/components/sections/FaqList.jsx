import { useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { faqCategories, faqs } from "../../data/faqs";
import useReveal from "../../hooks/useReveal";
function FaqItem({ item, id, initiallyOpen }) {
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <article>
      <h3 className="font-body">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={() => setOpen((value) => !value)}
          className="group flex w-full items-center justify-between gap-5 py-6 text-left"
        >
          <span className="font-heading text-[length:var(--fs-lead)] leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1.5">
            {item.question}
          </span>
          <span
            aria-hidden="true"
            className={`relative h-9 w-9 shrink-0 rounded-full border-[1.5px] border-tan transition-all duration-300 ${
              open ? "rotate-180 bg-tan" : ""
            }`}
          >
            <span
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-3 -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${
                open ? "bg-white" : "bg-tan"
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-[1.5px] w-3 -translate-x-1/2 -translate-y-1/2 rotate-90 transition-all duration-300 ${
                open ? "bg-white opacity-0" : "bg-tan"
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-answer`}
        role="region"
        aria-label={item.question}
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-6 pr-14 text-muted">
            {item.answer}
            {item.link && (
              <Link to={item.link.to} tabIndex={open ? undefined : -1} className="mt-2 block w-fit text-ink underline decoration-tan underline-offset-4 hover:decoration-ink">
                {item.link.label}
              </Link>
            )}
          </p>
        </div>
      </div>
    </article>
  );
}
function FaqList() {
  const { hash } = useLocation();
  const sectionRef = useRef(null);
  const [category, setCategory] = useState("all");
  useReveal(sectionRef, "[data-reveal]", { y: 30, stagger: 0.08 });
  const visible =
    category === "all"
      ? faqs
      : faqs.filter((item) => item.category === category);
  const tabs = [{ id: "all", label: "All" }, ...faqCategories];
  return (
    <section
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="page-width-small section-space"
    >
      <div className="text-center">
        <h1 id="faq-heading" data-reveal className="mt-4">
          Frequently Asked Questions
        </h1>
        <div
          data-reveal
          className="relative mx-auto mt-8 max-w-[24rem] text-left md:hidden"
        >
          <label htmlFor="faq-category" className="sr-only">
            Question categories
          </label>
          <select
            id="faq-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="form-control cursor-pointer !bg-white text-ui"
          >
            {tabs.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-tan"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
        <div
          data-reveal
          role="group"
          aria-label="Question categories"
          className="mt-8 hidden flex-wrap justify-center gap-2.5 md:flex"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={category === tab.id}
              onClick={() => setCategory(tab.id)}
              className={`text-ui rounded-box border-[1.5px] border-tan px-5 py-2 transition-colors duration-300 ${
                category === tab.id
                  ? "bg-tan !text-white"
                  : "text-muted hover:bg-cream"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-[52rem] xl:mt-14">
        {visible.map((item) => (
          <div
            key={item.question}
            id={item.id}
            data-reveal
            className="scroll-mt-36 border-t-[1.5px] border-tan/50 last:border-b-[1.5px]"
          >
            <FaqItem
              key={`${item.id === "fees" && hash === "#fees"}`}
              item={item}
              id={`faq-${faqs.indexOf(item)}`}
              initiallyOpen={item.id === "fees" && hash === "#fees"}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
export default FaqList;

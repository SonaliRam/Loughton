import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import BookButton from "../ui/BookButton";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import ImageSize from "../ui/ImageSize";

// one service: an image on one side and the text on the other. flip puts the text first
function ServiceSplit({ service }) {
  const { id, number, title, pill, paragraphs, quote, paragraphsAfter = [], chips, flip, image, dark } = service;
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef.current);

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop } = context.conditions;
        const scrub = { trigger: sectionRef.current, start: "top 80%", end: "top 15%", scrub: true };

        // the image opens up from a small rounded shape to the full rectangle
        gsap.fromTo(
          "[data-split='frame']",
          {
            clipPath: desktop
              ? "inset(16% 14% 16% 14% round 220px)"
              : "inset(10% 8% 10% 8% round 90px)",
          },
          { clipPath: "inset(0% 0% 0% 0% round 6px)", ease: "none", scrollTrigger: scrub }
        );
        gsap.fromTo("[data-split='inner']", { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: scrub });

        // the image drifts slowly while the section passes
        gsap.fromTo(
          "[data-split='drift']",
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-split='frame']",
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        // title words rise out of a mask
        gsap.from("[data-split='word']", {
          yPercent: 115,
          duration: 1,
          ease: "power4.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: "[data-split='title']",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from("[data-split='intro']", {
          autoAlpha: 0,
          y: 20,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-split='intro']",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        // each block of text fades up on its own while scrolling
        gsap.utils.toArray("[data-split='text']").forEach((block) => {
          gsap.from(block, {
            autoAlpha: 0,
            y: 40,
            ease: "none",
            scrollTrigger: { trigger: block, start: "top 92%", end: "top 68%", scrub: true },
          });
        });

        gsap.from("[data-split='chip']", {
          autoAlpha: 0,
          x: -20,
          stagger: 0.08,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "[data-split='chips']",
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 service-section xl:scroll-mt-32 ${dark ? "bg-[#231e1b]" : "bg-white"}`}
    >
      {/* mobile order: header, image, body. desktop: header and body share one column, the image sits beside them */}
      <div
        className={`page-width-small grid gap-8 md:grid-rows-[auto_1fr] md:items-start md:gap-x-16 md:gap-y-0 xl:gap-x-24 ${
          flip ? "md:grid-cols-2 xl:grid-cols-[7fr_5fr]" : "md:grid-cols-2 xl:grid-cols-[5fr_7fr]"
        }`}
      >
        <div className={`md:row-start-1 ${flip ? "md:col-start-1" : "md:col-start-2"}`}>
          <p data-split="intro" className="label mb-5">
            {number} / Service
          </p>

          <h2 id={`${id}-heading`} data-split="title" className={dark ? "!text-white" : ""}>
            {title.split(" ").map((word, index) => (
              <span key={`${word}-${index}`} className="mr-[0.25em] inline-block overflow-hidden align-bottom last:mr-0">
                <span data-split="word" className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h2>

          <p data-split="intro" className="mt-4">
            <span className="inline-block rounded-box bg-tan px-4 py-1 text-small text-white">
              {pill}
            </span>
          </p>
        </div>

        <div className={`md:sticky md:top-32 md:row-span-2 md:row-start-1 md:self-start ${flip ? "md:col-start-2" : "md:col-start-1"}`}>
          <div
            data-split="frame"
            className="service-image"
          >
            <div data-split="inner" className="absolute inset-0">
              <div data-split="drift" className="absolute -inset-[12%]">
                {image ? <ImagePlaceholder src={image} alt="" /> : null}
              </div>
            </div>
            {image ? null : <ImageSize sizes={[{ device: "All devices", size: "1140 × 1425 px" }]} />}
          </div>
        </div>

        <div className={`md:row-start-2 ${flip ? "md:col-start-1" : "md:col-start-2"}`}>
          <div className="space-y-4 md:mt-7">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 24)} data-split="text" className={dark ? "!text-[#c9bdad]" : "text-muted"}>
                {text}
              </p>
            ))}

            {quote ? (
              <blockquote
                data-split="text"
                className="border-l-[1.5px] border-tan pl-5 font-heading text-xl leading-snug text-ink"
              >
                {quote}
              </blockquote>
            ) : null}

            {paragraphsAfter.map((text) => (
              <p key={text.slice(0, 24)} data-split="text" className="text-muted">
                {text}
              </p>
            ))}
          </div>

          <ul data-split="chips" className="mt-7 flex flex-col gap-2 md:flex-row md:flex-wrap">
            {chips.map((chip) => (
              <li
                key={chip}
                data-split="chip"
                className={`rounded-box border-[1.5px] px-3.5 py-2 text-center text-small md:py-1 ${dark ? "border-tan/50 !text-[#d8cbb9]" : "border-tan/50 text-muted"}`}
              >
                {chip}
              </li>
            ))}
          </ul>
          <BookButton booking={service.booking} serviceTitle={service.title} />
        </div>
      </div>
    </section>
  );
}

export default ServiceSplit;

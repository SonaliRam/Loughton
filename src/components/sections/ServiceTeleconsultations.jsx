import { useLayoutEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import BookButton from "../ui/BookButton";
import { teleconsultations } from "../../data/servicePage";
import ImagePlaceholder from "../ui/ImagePlaceholder";
import ImageSize from "../ui/ImageSize";

// light section, text on the left and a rectangle image that rises and straightens
function ServiceTeleconsultations() {
  const { id, number, title, pill, paragraphs, chips, image } =
    teleconsultations;
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef.current);

    mm.add(
      {
        desktop:
          "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile:
          "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { desktop } = context.conditions;

        gsap.from("[data-tele='word']", {
          yPercent: 115,
          duration: 1,
          ease: "power4.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: "[data-tele='title']",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.from("[data-tele='text']", {
          autoAlpha: 0,
          y: 30,
          ease: "none",
          stagger: 0.2,
          scrollTrigger: {
            trigger: "[data-tele='body']",
            start: "top 92%",
            end: "top 55%",
            scrub: true,
          },
        });

        gsap.fromTo(
          "[data-tele='image']",
          { y: desktop ? 200 : 120, rotate: 8, scale: 0.84 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "[data-tele='image']",
              start: "top 95%",
              end: "top 40%",
              scrub: true,
            },
          },
        );
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 overflow-clip bg-white service-section xl:scroll-mt-32"
    >
      {/* mobile order: header, image, body. on desktop the text wrapper becomes a normal column again */}
      <div className="page-width-small flex flex-col gap-10 md:grid md:grid-cols-2 md:items-center md:gap-16 xl:gap-20">
        <div className="contents md:block">
          <div className="order-1">
          <p className="label mb-5">{number} / Service</p>

          <h2 id={`${id}-heading`} data-tele="title">
            {title.split(" ").map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="mr-[0.25em] inline-block overflow-hidden align-bottom last:mr-0"
              >
                <span data-tele="word" className="inline-block">
                  {word}
                  {" "}
                </span>
              </span>
            ))}
          </h2>

          <p className="mt-4">
            <span className="inline-block rounded-box bg-tan px-4 py-1 text-small text-white">
              {pill}
            </span>
          </p>
          </div>

          <div className="order-3">
          <div data-tele="body" className="space-y-4 md:mt-7">
            {paragraphs.map((text) => (
              <p
                key={text.slice(0, 24)}
                data-tele="text"
                className="text-muted"
              >
                {text}
              </p>
            ))}
          </div>

          <ul className="mt-7 flex flex-col gap-2 md:flex-row md:flex-wrap">
            {chips.map((chip) => (
              <li
                key={chip}
                className="rounded-box border-[1.5px] border-tan/50 px-3.5 py-2 text-center text-small text-muted md:py-1"
              >
                {chip}
              </li>
            ))}
          </ul>
          <BookButton booking={teleconsultations.booking} serviceTitle={teleconsultations.title} />
          </div>
        </div>

        <div data-tele="image" className="service-image order-2 md:order-none">
          {image ? (
            <ImagePlaceholder src={image} alt="" className="object-cover" />
          ) : (
            <ImageSize
              sizes={[{ device: "All devices", size: "920 × 1150 px" }]}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default ServiceTeleconsultations;

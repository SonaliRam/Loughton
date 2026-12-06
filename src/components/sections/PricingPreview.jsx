import { useRef } from "react";
import useReveal from "../../hooks/useReveal";
import Button from "../ui/Button";

function PricingPreview() {
  const sectionRef = useRef(null);
  useReveal(sectionRef, "[data-reveal]", { y: 24, stagger: 0.1 });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="home-pricing-heading"
      className="border-y-[1.5px] border-tan/50 bg-cream/60"
    >
      <div className="page-width-small flex flex-col items-start gap-5 py-10 sm:flex-row sm:items-center sm:justify-between md:py-14">
        <div data-reveal>
          <h2 id="home-pricing-heading">Appointment pricing</h2>
          <p className="mt-2">
            See appointment fees, durations and any additional costs before you
            book.
          </p>
        </div>
        <div data-reveal className="shrink-0">
          <Button to="/pricing">View all prices</Button>
        </div>
      </div>
    </section>
  );
}

export default PricingPreview;

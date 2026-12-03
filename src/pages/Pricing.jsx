import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/ui/Icons";
import { pricingGroups } from "../data/pricing";
import useReveal from "../hooks/useReveal";

function Pricing() {
  const sectionRef = useRef(null);
  useReveal(sectionRef, "[data-reveal]", { y: 24, stagger: 0.09 });
  return (
    <section
      ref={sectionRef}
      className="page-width-small section-space"
      aria-labelledby="pricing-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h1 id="pricing-heading" data-reveal>
          Pricing
        </h1>
        <p data-reveal className="text-lead mt-4 max-w-xl">
          Compare appointment fees and durations. Select a service to learn more
          and book.
        </p>

        <div
          data-reveal
          className="mt-8 overflow-hidden rounded-box border border-tan/40 md:mt-10"
        >
          <table className="w-full table-fixed border-collapse text-left text-sm md:text-base">
            <caption className="sr-only">
              Loughton Private GP appointment fees
            </caption>
            <colgroup>
              <col className="w-[45%] sm:w-[52%]" />
              <col className="w-[22%] sm:w-[17%]" />
              <col />
            </colgroup>
            <thead className="bg-[#231e1b] text-white">
              <tr>
                <th scope="col" className="px-3 py-3.5 font-medium sm:px-5">
                  Appointment
                </th>
                <th scope="col" className="px-2 py-3.5 font-medium sm:px-4">
                  Duration
                </th>
                <th scope="col" className="px-2 py-3.5 font-medium sm:px-4">
                  Fee
                </th>
              </tr>
            </thead>
            {pricingGroups.map(({ id, title, rows }) => (
              <tbody key={id}>
                <tr>
                  <th
                    id={id}
                   
                    scope="rowgroup"
                    colSpan={3}
                    className="scroll-mt-28 xl:scroll-mt-36 border-y border-tan/35 bg-cream px-3 py-2.5 font-heading font-normal text-ink sm:px-5"
                  >
                    {title}
                  </th>
                </tr>
                {rows.map(({ name, service, duration, fee, note }) => (
                  <tr key={name} className="border-t border-tan/25 align-top">
                    <th
                      scope="row"
                      className="px-3 py-3.5 font-medium text-ink sm:px-5"
                    >
                      <Link
                        to={`/services#${service}`}
                        className="underline decoration-tan underline-offset-4 hover:decoration-ink"
                      >
                        {name}
                      </Link>
                    </th>
                    <td className="px-2 py-3.5 text-muted sm:px-4">
                      {duration ?? <span aria-label="Duration varies">—</span>}
                    </td>
                    <td className="px-2 py-3.5 sm:px-4">
                      <span className="font-semibold text-ink">{fee}</span>
                      {note && (
                        <span className="mt-0.5 block text-xs leading-snug text-muted sm:text-sm">
                          {note}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}

export default Pricing;

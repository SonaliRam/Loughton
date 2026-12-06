import { healthChecks } from "../../data/servicePage";
import BookButton from "../ui/BookButton";

// Core vs Well Man / Well Woman comparison boxes, shown under the Preventive Health Checks section
function ServiceHealthChecks() {
  const { plans, bloodTitle, bloodText, bloodProfile } = healthChecks;

  return (
    <section
      aria-labelledby="health-checks-compare-heading"
      className="bg-white pb-16 md:pb-24"
    >
      <div className="page-width-small">
        <h3 id="health-checks-compare-heading" className="sr-only">
          Compare our health checks
        </h3>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {plans.map((plan) => (
            // both plans are white boxes with the same tan border
            <article
              key={plan.id}
              className="flex min-w-0 flex-col break-words rounded-box border-[1.5px] border-tan bg-white p-5 sm:p-6 md:p-8"
            >
              <p className="label">{plan.eyebrow}</p>
              <h4
                className={`mt-3 font-heading text-2xl leading-snug text-ink`}
              >
                {plan.title}
              </h4>
              <p className={`mt-2 text-muted`}>{plan.tagline}</p>

              <p className={`mt-5 font-heading text-4xl text-ink`}>
                {plan.price}
              </p>
              <ul className={`mt-3 space-y-1 text-small text-muted`}>
                {plan.times.map((time) => (
                  <li key={time}>{time}</li>
                ))}
              </ul>

              <p className={`mt-5 text-muted`}>{plan.text}</p>

              <div className="mt-6 space-y-6">
                {plan.groups.map((group) => (
                  <div key={group.title}>
                    <p className={`font-medium text-ink`}>{group.title}</p>
                    <ul className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className={`flex gap-3 text-small text-muted`}
                        >
                          <span aria-hidden="true" className="text-tan">
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <BookButton
                booking={plan.booking}
                serviceTitle={plan.title}
                className="!mt-auto pt-8 [&_a]:w-full [&_a]:!whitespace-normal [&_a]:text-center sm:[&_a]:w-auto"
              />
            </article>
          ))}
        </div>

        <div className="mt-14 md:mt-20">
          <h3 className="font-heading text-2xl text-ink">{bloodTitle}</h3>
          <p className="mt-3 text-muted">{bloodText}</p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
            {bloodProfile.map((item) => (
              <li
                key={item.title}
                className="min-w-0 break-words rounded-box border-[1.5px] border-tan p-4 sm:p-5"
              >
                <p className="font-medium text-ink">{item.title}</p>
                <p className="mt-2 text-small text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ServiceHealthChecks;

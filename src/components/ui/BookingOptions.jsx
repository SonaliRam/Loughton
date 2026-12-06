import { useEffect, useRef, useState } from "react";
import { bookingOptions } from "../../data/booking";
import { ArrowRightIcon, CalendarIcon, CheckCircleIcon, HeartCircleIcon, HeartIcon, ShieldIcon } from "./Icons";

const patientTypes = [
  { label: "New patient", description: "This is my first appointment with Loughton Private GP.", icon: CalendarIcon },
  { label: "Existing patient", description: "I have registered with Loughton Private GP before.", icon: CheckCircleIcon },
];

const appointmentIcons = {
  "GP Consultation": HeartCircleIcon,
  "Health Check": ShieldIcon,
  "Weight Management": CalendarIcon,
  "Menopause & Women’s Health": HeartIcon,
};

const choiceClass = "flex w-full cursor-pointer items-start gap-4 rounded-box border-[1.5px] border-tan bg-white p-4 text-left transition-colors hover:border-ink hover:bg-cream/50 sm:p-5";

function BookingOptions({ preselectedAppointment }) {
  const [patientType, setPatientType] = useState(null);
  const [selectedAppointment, setAppointment] = useState(null);
  const appointment = patientType ? preselectedAppointment ?? selectedAppointment : null;
  const stepCount = preselectedAppointment ? 2 : 3;
  const step = appointment ? stepCount : patientType ? 2 : 1;
  const headingRef = useRef(null);
  const previousStep = useRef(step);

  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus();
  }, [step]);

  return (
    <section data-booking-form={appointment ? "" : undefined} aria-labelledby="booking-step-heading" className={appointment ? "overflow-hidden rounded-box border-[1.5px] border-tan bg-white" : undefined}>
      <div className={appointment ? "px-5 pt-4 pb-4 sm:px-7" : "pb-2"}>
        <div className="mb-4 flex min-h-8 items-center justify-between gap-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                if (selectedAppointment) setAppointment(null);
                else setPatientType(null);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-box px-2 py-1.5 font-medium hover:bg-cream"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
              Back
            </button>
          ) : (
            <span className="label">Book online</span>
          )}
          <span className="text-small text-muted">Step {step} of {stepCount}</span>
        </div>

        <h3 id="booking-step-heading" ref={headingRef} tabIndex={-1} className="scroll-mt-32 !text-2xl">
          {appointment ? `Book ${appointment.title}` : patientType ? "Choose an appointment" : "Are you a new or existing patient?"}
        </h3>
        {patientType && <p className="text-small mt-2 text-muted">{patientType}</p>}
        {!patientType && preselectedAppointment && (
          <p className="text-small mt-2 text-muted">{preselectedAppointment.title}</p>
        )}

        {step === 1 && (
          <ul className="mt-5 grid gap-3">
            {patientTypes.map(({ label, description, icon: Icon }) => (
              <li key={label}>
                <button type="button" onClick={() => setPatientType(label)} className={choiceClass}>
                  <Icon className="h-6 w-6 shrink-0 text-[#76634d]" />
                  <span className="flex-1">
                    <span className="block font-semibold text-ink">{label}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{description}</span>
                  </span>
                  <ArrowRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#76634d]" />
                </button>
              </li>
            ))}
          </ul>
        )}

        {patientType && !appointment && (
          <ul className="mt-5 grid gap-3 min-[1200px]:grid-cols-2">
            {bookingOptions.map((option) => {
              const Icon = appointmentIcons[option.title] || CalendarIcon;
              return (
                <li key={option.url}>
                  <button type="button" onClick={() => setAppointment(option)} className={`${choiceClass} h-full`}>
                    <Icon className="h-6 w-6 shrink-0 text-[#76634d]" />
                    <span className="flex-1">
                      <span className="block font-semibold text-ink">{option.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{option.text}</span>
                    </span>
                    <ArrowRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#76634d]" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {appointment && (
        <>
          <div className="booking-form-viewport border-y-[1.5px] border-tan/50">
            <iframe
              title={`Semble booking for ${appointment.title}`}
              src={appointment.url}
              allow="payment"
              className="block border-0 bg-white"
            />
          </div>
          <p className="text-small px-5 py-4 sm:px-8">
            Trouble loading the form?{" "}
            <a href={appointment.url} className="font-medium underline underline-offset-4">Continue on Semble</a>
          </p>
        </>
      )}
    </section>
  );
}

export default BookingOptions;

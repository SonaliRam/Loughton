import { useLayoutEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "../ui/Button";
import { gsap } from "../../lib/gsap";
import { bookingBenefits, bookingOptions } from "../../data/booking";
import { siteInfo } from "../../data/site";
import useReveal from "../../hooks/useReveal";
import BookingOptions from "../ui/BookingOptions";
import { CheckCircleIcon } from "../ui/Icons";

function Booking() {
  const [searchParams] = useSearchParams();
  const selectedService = searchParams.get("service");
  const preselectedAppointment = bookingOptions.find(({ id }) => id === selectedService);
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const backgroundRef = useRef(null);

  useReveal(panelRef, "[data-reveal]", { y: 30, stagger: 0.1 });

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef.current);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(backgroundRef.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="booking" aria-labelledby="booking-heading" className="page-width-whole booking-layout">
      <div className="grid lg:grid-cols-[2fr_3fr]">
        <div ref={panelRef} className="relative">
          <div ref={backgroundRef} data-panel aria-hidden="true" className="absolute inset-0 bg-[#231e1b]" />

          <div className="relative px-5 py-12 md:px-10 md:py-16 xl:px-20 xl:py-24">
            <p data-reveal className="label">Booking</p>
            <h1
              id="booking-heading"
              data-reveal
              className="mt-6 max-w-[19ch] !leading-[1.15] !text-white xl:mt-10"
            >
              Healthcare, delivered with the time &amp; attention it deserves.
            </h1>
            <p data-reveal className="text-lead mt-5 max-w-[29rem] !text-[#e6ddd2]">
              Book online to see live availability, or contact our team by phone or WhatsApp for help choosing an appointment.
            </p>

            <ul className="mt-8 grid max-w-[29rem] gap-6 xl:mt-10">
              {bookingBenefits.map(({ title, text }) => (
                <li key={title} data-reveal className="flex items-start gap-3">
                  <CheckCircleIcon className="h-10 w-10 shrink-0 text-tan" />
                  <div>
                    <p className="font-medium !text-white">{title}</p>
                    <p className="text-small mt-0.5 !text-[#d6c7b6]">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-8 xl:mt-10">
              <p className="label">Need help booking?</p>
              <p className="mt-3 !text-white">
                Call: <a href={siteInfo.phoneLink} className="underline-offset-4 hover:underline">{siteInfo.phone}</a>
              </p>
              <p className="mt-1 !text-white">
                Email: <a href={`mailto:${siteInfo.email}`} className="break-words underline-offset-4 hover:underline">{siteInfo.email}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="booking-main min-w-0">
          <div className="booking-main-content px-5 py-10 md:px-10 md:py-14 xl:px-20 xl:py-16">
            <BookingOptions key={preselectedAppointment?.id ?? "all"} preselectedAppointment={preselectedAppointment} />
            <div className="booking-home-visit mt-4 flex flex-col gap-3 rounded-box border-[1.5px] border-tan p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="!font-body !text-lg">Home visit</h2>
                <p className="text-small mt-1">Contact the practice to arrange a visit.</p>
              </div>
              <Button to="/contact" variant="outline" className="w-fit shrink-0">Enquire now</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Booking;

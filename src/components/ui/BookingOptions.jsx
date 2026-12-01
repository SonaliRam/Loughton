import { bookingOptions } from "../../data/booking";
import Button from "./Button";

// online booking choices, each opens the clinic's Semble booking page in a new tab
function BookingOptions() {
  return (
    <div>
      <p className="label">Book online</p>
      <h3 className="mt-4">Choose your appointment</h3>
      <p className="mt-4">
        Select the type of appointment below to see live availability and book securely through our online booking system.
      </p>

      <ul className="mt-8 grid gap-4">
        {bookingOptions.map((option) => {
          const isExternal = option.url.startsWith("http");

          return (
            <li
              key={option.title}
              className="flex flex-col gap-4 rounded-box border border-tan/40 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6"
            >
              <div>
                <p className="text-lead text-ink">{option.title}</p>
                <p className="text-small mt-1">{option.text}</p>
              </div>
              {isExternal ? (
                <Button
                  href={option.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${option.label}: ${option.title} (opens in a new tab)`}
                  className="shrink-0"
                >
                  {option.label}
                </Button>
              ) : (
                <Button to={option.url} variant="outline" aria-label={`${option.label}: ${option.title}`} className="shrink-0">
                  {option.label}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BookingOptions;

import Button from "./Button";

// booking button under each service on the Services page, full width on mobile to match the chips
// Semble links open in a new tab, an internal page (like /contact) opens normally
function BookButton({ booking, serviceTitle, className = "" }) {
  if (!booking) return null;

  const label = booking.label || "Book now";
  const isExternal = booking.url.startsWith("http");

  return (
    <div className={`mt-8 [&>*]:w-full md:[&>*]:w-auto ${className}`}>
      {isExternal ? (
        <Button
          href={booking.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${serviceTitle} (opens in a new tab)`}
        >
          {label}
        </Button>
      ) : (
        <Button to={booking.url} aria-label={`${label}: ${serviceTitle}`}>
          {label}
        </Button>
      )}
    </div>
  );
}

export default BookButton;

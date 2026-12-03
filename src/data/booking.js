// Semble forms used by the embedded booking flow
export const bookingLinks = {
  gp: "https://online-booking.semble.io/?token=9dc11d8254fadf1ddc4b7c50554b11333dd78dfe",
  weight: "https://online-booking.semble.io/?token=9e0f014aa167a706ef91a12327ccf69b2e5156f6",
  menopause: "https://online-booking.semble.io/?token=2984fae3174aa82d2e7070b4d5dae3c27739427c",
  healthCheck: "https://online-booking.semble.io/?token=671d779769717f71c7c8bfd0550194e48d4dae0f",
};

// booking choices shown on the Booking page
export const bookingOptions = [
  {
    id: "gp",
    title: "GP Consultation",
    text: "Face-to-face, child, telephone and video consultations, plus blood tests, joint injections and scans.",
    url: bookingLinks.gp,
  },
  {
    id: "health-check",
    title: "Health Check",
    text: "Core health checks and Well Man and Well Woman health screens.",
    url: bookingLinks.healthCheck,
  },
  {
    id: "weight-management",
    title: "Weight Management",
    text: "Doctor-led weight management consultations and follow-ups.",
    url: bookingLinks.weight,
  },
  {
    id: "menopause",
    title: "Menopause & Women’s Health",
    text: "Menopause assessments, women’s health appointments and follow-ups.",
    url: bookingLinks.menopause,
  },
];

export const bookingPageLinks = Object.fromEntries(
  bookingOptions.map(({ id }) => [id, `/booking?service=${id}`]),
);

export const bookingBenefits = [
  { title: "30-minute consultations", text: "Time to discuss your concerns properly." },
  { title: "Flexible appointment options", text: "In-clinic and teleconsultation appointments." },
];

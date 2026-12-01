// Semble online booking links from the client, also used by the buttons on the Services page
export const bookingLinks = {
  gp: "https://online-booking.semble.io/?token=9dc11d8254fadf1ddc4b7c50554b11333dd78dfe",
  weight: "https://online-booking.semble.io/?token=9e0f014aa167a706ef91a12327ccf69b2e5156f6",
  menopause: "https://online-booking.semble.io/?token=2984fae3174aa82d2e7070b4d5dae3c27739427c",
  healthCheck: "https://online-booking.semble.io/?token=671d779769717f71c7c8bfd0550194e48d4dae0f",
};

// booking choices shown on the Booking page
export const bookingOptions = [
  {
    title: "GP Consultation",
    text: "Face-to-face, child, telephone and video consultations, plus blood tests, joint injections and scans.",
    label: "Book now",
    url: bookingLinks.gp,
  },
  {
    title: "Health Check",
    text: "Core health checks and Well Man and Well Woman health screens.",
    label: "Book now",
    url: bookingLinks.healthCheck,
  },
  {
    title: "Weight Management",
    text: "Doctor-led weight management consultations and follow-ups.",
    label: "Book now",
    url: bookingLinks.weight,
  },
  {
    title: "Menopause & Women’s Health",
    text: "Menopause assessments, women’s health appointments and follow-ups.",
    label: "Book now",
    url: bookingLinks.menopause,
  },
  {
    title: "Home Visit",
    text: "Available on request within our local area. Contact us to arrange a visit.",
    label: "Enquire now",
    url: "/contact",
  },
];

export const bookingBenefits = [
  { title: "30-minute consultations", text: "Time to discuss your concerns properly." },
  { title: "Flexible appointment options", text: "In-clinic and teleconsultation appointments." },
];

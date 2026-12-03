import bloodTestsImage from "../assets/images/Blood Tests & Investigations.webp";
import gpConsultationImage from "../assets/images/GPConsultations920x400.webp";
import preventiveHealthImage from "../assets/images/Preventive Health Checks.webp";
import teleconsultationImage from "../assets/images/Teleconsultations.webp";
import weightManagementImage from "../assets/images/Weight-Management.webp";
import womensHealthImage from "../assets/images/Women’s Health.webp";
import diagnosticsImage from "../assets/images/Diagnosticsservice.webp";
import childHealthImage from "../assets/images/Child Health newimage.webp";
import jointInjectionsImage from "../assets/images/Joint Injectionsservice.webp";
import homeVisitsImage from "../assets/images/Home Visitsservice.webp";

// Ear Wax Removal is removed for now, the client will offer it later in the year
export const mainServices = [
  {
    title: "GP Consultations",
    to: "/services#gp-consultations",
    price: "New consultations £120",
    image: gpConsultationImage,
    text: "Fast, personal access to an experienced doctor, often on the same day. We assess and treat a wide range of conditions, provide private prescriptions, arrange investigations, and refer on to specialists when needed. Ideal for anyone who wants prompt, thorough care without a long wait.",
  },
  {
    title: "Preventive Health Checks",
    to: "/services#preventive-health-checks",
    image: preventiveHealthImage,
    text: "Prevention is at the heart of how we practise medicine. Rather than waiting for symptoms to appear, our health checks are designed to catch potential issues early and build a genuine, evidence-based picture of your current health, covering everything from cardiovascular risk to lifestyle factors that affect long-term wellbeing.",
  },
  {
    title: "Blood Tests & Investigations",
    to: "/services#blood-tests",
    image: bloodTestsImage,
    text: "We offer a comprehensive range of blood tests and investigations with swift turnaround times. Results are reviewed by your GP and discussed with you personally. Venepuncture is £30, with laboratory costs for your blood tests charged separately.",
  },
  {
    title: "Diagnostics",
    to: "/services#diagnostics",
    image: diagnosticsImage,
    text: "Following a GP consultation, we can arrange private diagnostic imaging, including MRI, CT, ultrasound and X-ray, through our referral pathway with Vista Health, with prompt access to appointments and results.",
  },
  {
    title: "Teleconsultations",
    to: "/services#teleconsultations",
    image: teleconsultationImage,
    price: "£90",
    text: "Not every appointment needs to be in person. Secure telephone and video consultations are available for follow-ups, prescription reviews and non-urgent concerns. Remote consultations are 20 minutes and priced at £90.",
  },
];

export const moreServices = [
  {
    title: "Women’s Health",
    to: "/services#womens-health",
    image: womensHealthImage,
    text: "From menstrual health, contraception and pelvic pain to menopause and postnatal wellbeing, we offer compassionate support. Dr Rai holds the British Menopause Society Certificate in Menopause Care. Menopause assessments are 45 minutes; women's health appointments are 30 minutes.",
  },
  {
    title: "Weight Management",
    to: "/services#weight-management",
    image: weightManagementImage,
    price: "From £150",
    text: "Our doctor-led weight management service includes clinical assessment, body composition review and personalised planning. Initial consultations start from £150, with blood tests included in the £270 option. Medication costs are confirmed separately.",
  },
  {
    title: "Child Health",
    to: "/services#child-health",
    image: childHealthImage,
    text: "Timely, compassionate and personalised care for children aged 0–18. Same-day appointments are available, subject to availability, for fevers, coughs and infections, with longer appointments to discuss development and wellbeing.",
  },
  {
    title: "Joint Injections",
    to: "/services#joint-injections",
    image: jointInjectionsImage,
    text: "GP-led corticosteroid injections, provided by Dr Mansimran Cheema, to help reduce joint pain, swelling and stiffness and improve mobility. An initial GP consultation is required to assess whether an injection is right for you. Joint injections are £120 plus the cost of the steroid injection.",
  },
  {
    title: "Home Visits",
    to: "/services#home-visits",
    image: homeVisitsImage,
    text: "Personalised GP care in the comfort of your own home, within a 3-mile radius of our practice. Our GP can carry out a full assessment and, where appropriate, arrange tests, prescriptions and referrals. Home visits start from £250, depending on location.",
  },
];

export const additionalServices = {
  title: "Additional services",
  list: "ECGs · phlebotomy · private prescriptions · referrals · letters",
};

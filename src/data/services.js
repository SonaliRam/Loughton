import bloodTestsImage from "../assets/images/Blood Tests & Investigations.webp";
import chronicDiseaseImage from "../assets/images/Chronic Disease Management.webp";
import gpConsultationImage from "../assets/images/GPConsultations920x400.webp";
import preventiveHealthImage from "../assets/images/Preventive Health Checks.webp";
import teleconsultationImage from "../assets/images/Teleconsultations.webp";
import weightManagementImage from "../assets/images/Weight-Management.webp";
import womensHealthImage from "../assets/images/Women’s Health.webp";
import diagnosticsImage from "../assets/images/Diagnosticsservice.webp";
import childHealthImage from "../assets/images/Child Healthservice.webp";
import jointInjectionsImage from "../assets/images/Joint Injectionsservice.webp";
import homeVisitsImage from "../assets/images/Home Visitsservice.webp";

// Joint Injections has no text until the client sends its description
// Ear Wax Removal is removed for now, the client will offer it later in the year
export const mainServices = [
  {
    title: "GP Consultations",
    to: "/services#gp-consultations",
    price: "From £120",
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
    text: "Following a consultation with one of our GPs, we can arrange private diagnostic imaging, including MRI, ultrasound and CT scans, where clinically appropriate, through Vista Health in Stratford or a private specialist consultant.",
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
    title: "Chronic Disease Management",
    to: "/services#chronic-disease-management",
    image: chronicDiseaseImage,
    text: "Living with a long-term condition such as diabetes, hypertension or high cholesterol requires consistent, informed support. Our GPs will work with you to develop a structured, proactive management plan, reviewing your condition regularly and adjusting your care as your needs evolve.",
  },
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
    text: "Our doctor-led weight management service includes clinical assessment, baseline blood tests, body composition review and personalised planning. Initial consultations start from £150, with medication costs confirmed separately.",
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
    text: "",
  },
  {
    title: "Home Visits",
    to: "/services#home-visits",
    image: homeVisitsImage,
    text: "Personalised GP care in the comfort of your own home, including a full clinical assessment, examination and, where appropriate, investigations and referrals. Available on request within our local area, subject to clinician availability.",
  },
];

export const additionalServices = {
  title: "Additional services",
  list: "ECGs · phlebotomy · private prescriptions · referrals · letters",
};

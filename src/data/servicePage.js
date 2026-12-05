import { bookingPageLinks } from "./booking";
import preventiveHealthPageImage from "../assets/images/service-page-Preventive Health Checks.webp";
import bloodTestsMobileImage from "../assets/images/service-page-Mobile 800 × 500 px Blood Tests & Investigations.webp";
import bloodTestsDesktopImage from "../assets/images/service-page-Tablet & desktop 2560 × 1280 px Blood Tests & Investigations.webp";
import womensHealthPageImage from "../assets/images/service-page-780 × 1040 px -Womens Health.webp";
import weightManagementPageImage from "../assets/images/service-page-Weight Management1140X1425.webp";
import teleconsultationsPageImage from "../assets/images/service-page-All devices 920 × 1150 px copy_Teleconsultations.webp";
import diagnosticsPageImage from "../assets/images/Diagnosticshome.webp";
import childHealthPageImage from "../assets/images/Child Health newimage2.webp";
import jointInjectionsPageImage from "../assets/images/JointInjectionshome.webp";
import homeVisitsPageImage from "../assets/images/HomeVisitshomepage.webp";
import gpConsultationsPageImage from "../assets/images/GPConsultationsnewimg.webp";
// every service on the Services page; the id is used for the anchor links from the home page cards
// Semble booking links come from booking.js so they are only stored once
const bookGp = bookingPageLinks.gp;
const bookWeight = bookingPageLinks["weight-management"];
const bookMenopause = bookingPageLinks.menopause;
const bookHealthCheck = bookingPageLinks["health-check"];

export const serviceTicker = [
  "GP Consultations",
  "Preventive Health Checks",
  "Blood Tests & Investigations",
  "Diagnostics",
  "Teleconsultations",
  "Weight Management",
  "Women’s Health",
  "Child Health",
  "Joint Injections",
  "Home Visits",
];

export const serviceSplits = [
  {
    id: "gp-consultations",
    booking: { url: bookGp },
    number: "01",
    title: "GP Consultations",
    pill: "New consultations £120",
    paragraphs: [
      "Fast, personal access to an experienced doctor, often on the same day. We assess and treat a wide range of conditions, provide private prescriptions, arrange investigations, and refer on to specialists when needed. Ideal for anyone who wants prompt, thorough care without a long wait.",
      "Whether it’s a new symptom, an ongoing concern, or something you simply haven’t had time to get checked, our GP consultations give you the space to be properly heard. Your doctor will take a full history, examine you thoroughly, and talk you through next steps in plain, unhurried terms, no 10-minute clock running in the background.",
      "You’ll leave with a clear plan, whether that’s a prescription, a referral, further tests, or simply reassurance. And because continuity of care matters to us, you can choose to see the same GP at every visit, so your doctor builds a real picture of your health over time.",
    ],
    chips: [
      "New consultations £120 / 30 min",
      "Follow-ups £90 / 20 min",
      "Same-day access where possible",
    ],
    flip: false,
    image: gpConsultationsPageImage,
  },
  {
    id: "preventive-health-checks",
    booking: { url: bookHealthCheck },
    number: "02",
    title: "Preventive Health Checks",
    pill: "From £360",
    paragraphs: [
      "Prevention is at the heart of how we practise medicine. Our GP-led health checks are designed to identify potential health concerns early, assess individual risk factors and provide a comprehensive, evidence-based understanding of your health. From cardiovascular health to lifestyle and long-term wellbeing, we take a proactive, personalised approach to help you make informed decisions about your health, both now and in the future.",
    ],
    chips: [
      "Core Health Check £360",
      "Well Man / Well Woman £560",
      "Results follow-up included",
    ],
    // dark background so this section stands out on the Services page
    dark: true,
    flip: true,
    image: preventiveHealthPageImage,
  },
  {
    id: "weight-management",
    booking: { url: bookWeight },
    number: "06",
    title: "Weight Management",
    pill: "From £150",
    paragraphs: [
      "Our doctor-led weight management service includes clinical assessment, body composition review and personalised planning. Medication costs are confirmed separately.",
      "Sustainable weight management starts with understanding what’s actually driving the numbers, not just prescribing a quick fix. Your initial consultation includes a full clinical assessment. The 60-minute option includes blood tests.",
      "At your follow-up, your GP will review your results and agree a structured, personalised plan together, whether that involves lifestyle changes, medical treatment, or a combination of both, with ongoing support as your journey progresses.",
      "We take a whole-person approach rather than focusing on the number on the scale alone, considering factors such as sleep, stress, hormonal health and existing medical conditions that may be affecting your progress. Ongoing follow-up ensures your plan evolves with you, rather than being a one-off intervention.",
    ],
    chips: [
      "Initial £150 / 45 min",
      "Initial with bloods £270 / 60 min",
      "Follow-ups £80 / 20 min",
    ],
    flip: false,
    image: weightManagementPageImage,
  },
];

export const bloodTests = {
  id: "blood-tests",
  booking: { url: bookGp },
  number: "03",
  title: "Blood Tests & Investigations",
  pill: "Swift turnaround",
  paragraphs: [
    "We offer a comprehensive range of blood tests and investigations with swift turnaround times. Results are reviewed by your GP and discussed with you personally.",
    "Whether you need a specific test arranged by your own GP or want a broader panel as part of a proactive check-up, we make the process quick and straightforward, with results turned around fast and no impersonal automated letters.",
  ],
  priceFrom: 30,
  priceTo: 30,
  priceText:
    "Venepuncture is £30, with laboratory costs for your blood tests charged separately. We arrange blood tests after an initial consultation, so only the tests that are right for your symptoms are done.",
  reviewText:
    "Every result is reviewed by a doctor, not just flagged as “normal” or “abnormal”, and talked through with you so you understand what it actually means for your health. Where follow-up action is needed, we’ll agree a clear next step together.",
  diagnosticsText:
    "We can also arrange investigations beyond standard bloods, including ECGs and other diagnostics, so that most of your assessment can happen in one place without being passed between different providers. This joined-up approach means fewer delays and a doctor who has the full picture when discussing your results with you.",
  chips: [
    "GP-reviewed results",
    "Fast turnaround",
    "Venepuncture £30",
    "ECG £50 + initial consultation",
  ],
  image: bloodTestsDesktopImage,
  mobileImage: bloodTestsMobileImage,
};

export const womensHealth = {
  id: "womens-health",
  booking: { url: bookMenopause },
  number: "07",
  title: "Women’s Health",
  pill: "Compassionate support",
  left: [
    "From menstrual health, contraception and pelvic pain to menopause and postnatal wellbeing, we offer compassionate support. Dr Rai holds the British Menopause Society Certificate in Menopause Care.",
    "Women’s health needs change across every stage of life, and too often those conversations get rushed or overlooked. Our appointments are designed to give these topics the time and sensitivity they deserve, whether you’re navigating contraception choices, unexplained symptoms, or the impact of hormonal change.",
  ],
  right: [
    "Dr Rai’s training in menopause care means you can expect an assessment that goes beyond a quick prescription, looking at your full symptom picture, lifestyle, and long-term wellbeing to build a plan that actually works for you.",
    "We also understand that these appointments can feel deeply personal, so our approach is always unhurried, private and led by you. Whether you simply want a second opinion, a longer conversation than a routine appointment allows, or ongoing support through a particular life stage, our GPs are here to listen without judgement.",
  ],
  chips: [
    "Menopause assessment £150 / 45 min",
    "Menopause follow-up £90 / 20 min",
    "Women’s health 30-minute appointments",
  ],
  image: womensHealthPageImage,
};


// uses the old Ear Wax Removal layout
export const diagnostics = {
  id: "diagnostics",
  booking: { url: bookGp, label: "Book a GP consultation" },
  number: "04",
  title: "Private Scans & Diagnostic Imaging",
  pill: "Scans & imaging",
  paragraphs: [
    "At Loughton Private GP, we understand that waiting for diagnostic investigations can be a source of worry and uncertainty. We aim to provide timely access to private diagnostic imaging, helping you receive the answers you need without unnecessary delays.",
    "Through our referral pathway with Vista Health, an independent diagnostic imaging provider, we can arrange access to a range of investigations, including MRI, CT, ultrasound and X-ray, where clinically appropriate.",
    "An initial GP consultation is required to assess your symptoms, review your medical history and determine which investigations are most appropriate for you. Our GP will then arrange a referral, with prompt access to appointments and a rapid turnaround of results, subject to availability.",
    "Once your results are received, we can review the findings with you, discuss the next steps and arrange any further treatment or specialist referrals as required. Our aim is to provide a seamless journey from initial assessment through to diagnosis and ongoing care, giving you clarity and peace of mind.",
    "Pricing: diagnostic imaging and any subsequent GP follow-up consultations are charged separately from your initial GP consultation. Imaging costs will vary depending on the type of investigation required.",
  ],
  chips: ["MRI, CT, ultrasound and X-ray", "Referral through Vista Health", "Imaging costs vary by scan"],
  image: diagnosticsPageImage,
};

// use the GP Consultations and Preventive Health Checks layouts
export const childHealth = {
  id: "child-health",
  booking: { url: bookGp },
  number: "08",
  title: "Child Health",
  pill: "£120 · Ages 0–18",
  paragraphs: [
    "As parents, we understand how worrying it can be when your child is unwell. At Loughton Private GP, we offer timely, compassionate and personalised healthcare for children, giving you the reassurance and support you need.",
    "We offer same-day appointments, subject to availability, for acute illnesses such as fevers, coughs, infections and other health concerns. We also provide routine and extended appointments, allowing you the time and space to discuss any ongoing concerns about your child's health, development and wellbeing.",
    "Our experienced GPs can arrange further investigations, onward specialist referrals and follow-up appointments where needed. We are passionate about building trusted relationships with families and providing continuity of care as your child grows.",
  ],
  chips: ["30-minute appointments", "Same-day appointments where possible", "Ages 0–18"],
  flip: false,
  image: childHealthPageImage,
};

// the description is empty until the client sends the text
export const jointInjections = {
  id: "joint-injections",
  booking: { url: bookGp },
  number: "09",
  title: "Joint Injections",
  pill: "£120 + cost of steroid injection",
  paragraphs: [
    "Helping you move more freely and live more comfortably. We understand how joint pain and stiffness can impact your everyday life, from carrying out simple daily activities to exercising and maintaining your independence. Our GP-led joint injection service offers a personalised, evidence-based approach to managing pain and improving mobility.",
    "Corticosteroid injections, sometimes referred to as steroid injections, involve administering an anti-inflammatory medication directly into an affected joint or surrounding soft tissue. By targeting the area of inflammation, injections can help reduce pain, swelling and stiffness. They can be particularly beneficial when symptoms have not improved with other treatments, such as pain relief, activity modification or physiotherapy.",
    "Benefits can include a reduction in joint pain and inflammation, improved mobility and range of movement, greater comfort during everyday activities, support with physiotherapy and rehabilitation, and reduced reliance on oral pain relief in some patients.",
    "Our joint injection service is provided by Dr Mansimran Cheema. An initial GP consultation is required to explore the underlying cause of your symptoms, review your medical history and carry out a detailed physical examination. Further investigations, such as an X-ray or ultrasound scan, may be recommended to help establish a diagnosis and guide treatment.",
    "If a joint injection is clinically appropriate, we will discuss the expected benefits, potential risks and alternative treatment options with you. Depending on the outcome of your assessment, the injection may be performed during the same appointment or arranged for a later date.",
  ],
  chips: ["30-minute appointment", "Provided by Dr Mansimran Cheema", "Initial GP consultation required", "Steroid injection cost charged separately"],
  flip: true,
  image: jointInjectionsPageImage,
};

// uses the Women’s Health layout
export const homeVisits = {
  id: "home-visits",
  booking: { url: "/contact", label: "Enquire now" },
  number: "10",
  title: "Home Visits",
  pill: "From £250",
  left: [
    "At Loughton Private GP, we understand that attending the practice in person may not always be possible. Our home visit service allows you to receive high-quality, personalised medical care in the comfort of your own home.",
    "We offer home visits within a 1-mile radius of our practice, subject to clinical suitability and GP availability.",
  ],
  right: [
    "During your visit, our GP can carry out a comprehensive clinical assessment, physical examination and, where appropriate, arrange blood tests, urine tests, swabs, prescriptions and onward specialist referrals.",
    "Please contact us directly to discuss your requirements, location and appointment availability. Please note that our home visit service is not an emergency service. In a medical emergency, please call 999.",
  ],
  chips: ["Within 1 mile", "From £250 / 30 min, depending on location", "Not an emergency service"],
  image: homeVisitsPageImage,
};

export const teleconsultations = {
  id: "teleconsultations",
  booking: { url: bookGp },
  number: "05",
  title: "Teleconsultations",
  pill: "£90",
  paragraphs: [
    "Not every appointment needs to be in person. Secure telephone and video consultations are available for follow-ups, prescription reviews and non-urgent concerns.",
    "We know life doesn’t always allow for an in-person visit, whether you’re at work, travelling, or simply prefer to speak from home. Our teleconsultations offer the same unhurried, personal attention as a face-to-face appointment, just delivered remotely.",
    "These appointments are ideal for reviewing progress, discussing results, renewing prescriptions, or talking through a non-urgent concern. If your GP feels an in-person examination is needed, they’ll let you know and help arrange it promptly.",
    "All remote appointments are conducted through a secure, confidential platform, giving you the same standard of privacy and care as an in-person visit. It’s a particularly convenient option for patients managing busy schedules, ongoing conditions, or those who simply feel more comfortable speaking from a familiar environment.",
  ],
  chips: ["£90 / 20 min", "Phone & video", "Ideal for follow-ups"],
  image: teleconsultationsPageImage,
};

export const serviceCta = {
  eyebrow: "Need help choosing?",
  title: "Not sure which service is right for you?",
  text: "Get in touch and our team will help guide you to the right appointment. No referral is required, and new patients of all ages are welcome.",
  button: "Request appointment",
  visit: "110 High Road, Loughton, IG10 4HJ",
  // put the GIF in the public folder and set its path here, for example "/cta.gif"; empty shows a placeholder
  media: "/videos/Thinking%20face%20(1).mp4",
};

// Preventive Health Checks comparison boxes and the blood profile shared by both checks
export const healthChecks = {
  plans: [
    {
      id: "core",
      eyebrow: "Essential preventative care",
      title: "Core Health Check",
      tagline: "An essential insight into your health",
      price: "£360",
      times: ["45-minute initial consultation", "30-minute follow-up consultation"],
      text: "A detailed assessment of your general health, designed to identify key health risks and establish a foundation for long-term wellbeing.",
      groups: [
        {
          title: "What’s included:",
          items: [
            "Detailed medical and lifestyle assessment",
            "Comprehensive physical examination",
            "Extensive blood profile*",
            "Cardiovascular risk assessment",
            "Urine analysis",
            "Dedicated results and follow-up consultation",
            "Personalised health and wellbeing plan",
          ],
        },
      ],
      booking: { url: bookHealthCheck, label: "Book Core Health Check" },
    },
    {
      id: "well",
      featured: true,
      eyebrow: "Our most comprehensive assessment",
      title: "Well Man / Well Woman Health Check",
      tagline: "A deeper understanding of your health",
      price: "£560",
      times: ["60-minute initial consultation", "30-minute follow-up consultation"],
      text: "Our flagship health assessment, combining enhanced investigations with a targeted approach to men’s and women’s health and long-term wellbeing.",
      groups: [
        {
          title: "Everything in Core, plus:",
          items: [
            "Extended initial GP consultation",
            "Resting ECG – heart rhythm assessment",
            "Body composition analysis",
            "FIT bowel test",
          ],
        },
        {
          title: "Well Man – targeted men’s health",
          items: [
            "Prostate health and cancer risk assessment",
            "PSA (Prostate-Specific Antigen) blood profiling",
            "Testosterone blood profiling",
            "Testicular examination",
            "Prostate examination (if clinically indicated)",
          ],
        },
        {
          title: "Well Woman – targeted women’s health",
          items: [
            "Breast health assessment and examination",
            "CA125 Ovarian Cancer Marker blood profiling",
            "Pelvic examination (if clinically indicated)",
          ],
        },
      ],
      booking: { url: bookHealthCheck, label: "Book Well Man / Well Woman Health Check" },
    },
  ],
  bloodTitle: "*Extensive blood profile – included in both health checks",
  bloodText: "Our extensive blood profile provides valuable insights into key areas of your health.",
  bloodProfile: [
    { title: "Full blood count", text: "Anaemia and blood cell assessment." },
    { title: "Cholesterol and lipid profile", text: "Total cholesterol, HDL, LDL and triglycerides." },
    { title: "Diabetes assessment", text: "Fasting blood glucose and HbA1c." },
    { title: "Liver function", text: "Assessment of liver health and function." },
    { title: "Kidney function", text: "Urea, creatinine and eGFR." },
    { title: "Thyroid function", text: "TSH and free T4." },
    { title: "Vitamin profile", text: "Vitamin D, vitamin B12 and folate." },
    { title: "Iron profile", text: "Iron studies and ferritin." },
    { title: "Bone and mineral profile", text: "Bone profile, calcium and magnesium." },
    { title: "Uric acid", text: "Uric acid levels associated with gout." },
  ],
};

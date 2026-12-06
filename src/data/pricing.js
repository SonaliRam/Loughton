export const pricingGroups = [
  {
    id: "gp-appointments",
    title: "GP appointments",
    rows: [
      { name: "New face-to-face GP consultation", service: "gp-consultations", duration: "30 min", fee: "£120" },
      { name: "Face-to-face GP follow-up", service: "gp-consultations", duration: "20 min", fee: "£90" },
      { name: "Child consultation", service: "child-health", duration: "30 min", fee: "£120" },
      { name: "Telephone consultation", service: "teleconsultations", duration: "20 min", fee: "£90" },
      { name: "Video consultation", service: "teleconsultations", duration: "20 min", fee: "£90" },
    ],
  },
  {
    id: "health-checks",
    title: "Health checks",
    rows: [
      { name: "Core health check", service: "preventive-health-checks", duration: "45 min", fee: "£360" },
      { name: "Well Man health check", service: "preventive-health-checks", duration: "60 min", fee: "£560" },
      { name: "Well Woman health check", service: "preventive-health-checks", duration: "60 min", fee: "£560" },
    ],
  },
  {
    id: "weight-management",
    title: "Weight management",
    rows: [
      { name: "Initial consultation", service: "weight-management", duration: "45 min", fee: "£150" },
      { name: "Initial consultation with blood tests", service: "weight-management", duration: "60 min", fee: "£270" },
      { name: "Weight management follow-up", service: "weight-management", duration: "20 min", fee: "£80" },
    ],
  },
  {
    id: "menopause-care",
    title: "Menopause care",
    rows: [
      { name: "Menopause assessment", service: "womens-health", duration: "45 min", fee: "£150" },
      { name: "Menopause follow-up", service: "womens-health", duration: "20 min", fee: "£90" },
    ],
  },
  {
    id: "tests-and-procedures",
    title: "Tests and procedures",
    rows: [
      { name: "Joint injection", service: "joint-injections", duration: "30 min", fee: "£120", note: "Plus steroid injection cost" },
      { name: "Blood sample collection (venepuncture)", service: "blood-tests", fee: "£35", note: "Plus laboratory costs" },
      { name: "ECG", service: "blood-tests", fee: "£50", note: "Plus initial consultation" },
      { name: "Private scans and imaging", service: "diagnostics", fee: "Varies by scan", note: "Separate from the GP consultation" },
    ],
  },
  {
    id: "home-visits",
    title: "Home visits",
    rows: [
      { name: "Home visit within one mile", service: "home-visits", duration: "30 min", fee: "From £250", note: "Depending on location" },
    ],
  },
];

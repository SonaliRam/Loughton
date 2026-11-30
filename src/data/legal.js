// placeholder text is written as [PLACEHOLDER: ...] and is highlighted on the page until the client sends the real details
export const privacyPolicy = {
  label: "Legal",
  title: "Privacy Policy",
  subtitle: "Your privacy matters to us.",
  intro:
    "Loughton Private GP is committed to protecting your privacy and handling your personal data responsibly. This policy explains what information we collect, how we use it, and your rights regarding your data.",
  sections: [
    {
      title: "How We Use Your Information",
      paragraphs: [
        "We use your personal data to provide safe, appropriate clinical care, manage appointments and communications, process payments, and meet our legal and professional obligations as a healthcare provider. We do not use your data for marketing without your explicit consent.",
      ],
    },
    {
      title: "Sharing Your Information",
      paragraphs: [
        "We will not share your personal data with third parties without your consent, except where required by law or in a medical emergency, in line with General Medical Council guidance. With your consent, we may share consultation summaries or test results with your NHS GP, or refer you to specialists and laboratories as part of your care.",
      ],
    },
    {
      title: "How We Store Your Information",
      paragraphs: [
        "Your data is stored securely using GDPR-compliant systems, with access limited to those directly involved in your care. [PLACEHOLDER: name of practice management/records system, e.g. Semble]",
      ],
    },
    {
      title: "Our Registration",
      paragraphs: [
        "Loughton Private GP is registered with the Care Quality Commission (CQC registration number: [PLACEHOLDER]) and with the Information Commissioner’s Office (ICO registration number: [PLACEHOLDER]).",
      ],
    },
    {
      title: "Your Rights",
      paragraphs: [
        "Under UK GDPR, you have the right to access, correct, or request deletion of your personal data, and to withdraw consent for data sharing at any time. To exercise these rights, please contact us directly.",
      ],
    },
    {
      title: "Data Retention",
      paragraphs: [
        "We retain medical records in line with current guidance for private healthcare providers. [PLACEHOLDER: confirm retention period, typically 8–10 years for adults, longer for children]",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        "If you have questions about this policy or how your data is handled, please contact our Data Protection Officer at [PLACEHOLDER: DPO name/email].",
      ],
    },
  ],
};

// a section can use "paragraphs", or "content" when it mixes paragraphs, bullet lists and links in order
export const complaintsProcedure = {
  label: "Legal",
  title: "Complaints Policy",
  subtitle: "Feedback and Complaints",
  intro: [
    "At Loughton Private GP, we are committed to providing high-quality, personalised care in a safe, welcoming and supportive environment. Your experience matters to us, and we welcome feedback to help us continually improve our services.",
    "We recognise that there may be occasions when we do not meet your expectations. If you are unhappy with any aspect of your care or experience, we encourage you to let us know so that we have the opportunity to address your concerns and put things right.",
  ],
  sections: [
    {
      title: "How to make a complaint",
      paragraphs: [
        "You can raise a concern or complaint by speaking directly to a member of our practice team or contacting us via our enquiries email address.",
        "All formal complaints will be directed to our Registered Manager, Dr Mansimran Cheema, who will oversee the complaints process and ensure that your concerns are appropriately addressed.",
      ],
    },
    {
      title: "What happens next?",
      content: [
        { type: "paragraph", text: "We take all complaints seriously and are committed to handling them fairly, sensitively and confidentially." },
        {
          type: "list",
          items: [
            "We will acknowledge receipt of your complaint within 3 days.",
            "We aim to complete a full investigation and provide a formal written response within 21 days.",
            "If additional time is required due to the complexity of your complaint, we will keep you informed of the progress and expected response date.",
            "We will explain the findings of our investigation and any actions taken as a result.",
          ],
        },
        { type: "paragraph", text: "Raising a complaint will not adversely affect your current or future care with us." },
      ],
    },
    {
      title: "Further concerns",
      content: [
        { type: "paragraph", text: "If you remain dissatisfied with the outcome of your complaint, you may request a further review by the practice." },
        {
          type: "paragraph",
          text: "You can also share concerns regarding the quality or safety of our services with the Care Quality Commission (CQC), the independent regulator of health and social care services in England.",
        },
        { type: "link", label: "Website:", text: "www.cqc.org.uk", url: "https://www.cqc.org.uk" },
        {
          type: "paragraph",
          text: "Please note that the CQC does not investigate or resolve individual complaints but uses feedback to inform its monitoring and regulation of healthcare services.",
        },
      ],
    },
    {
      title: "Our commitment to continuous improvement",
      paragraphs: [
        "We value your feedback and use it as an opportunity to learn, reflect and improve the quality of care we provide to our patients.",
        "A copy of our full Complaints Policy is available upon request. If you require any assistance in making a complaint or accessing our policy, please contact our team.",
      ],
    },
  ],
};

// consent text is a placeholder until the client sends it, the chaperone line comes from the client feedback doc
export const importantInformation = {
  label: "Patient information",
  title: "Important Information",
  subtitle: "What to know before your appointment",
  intro: "Please take a moment to read the information below before your visit to Loughton Private GP.",
  sections: [
    {
      title: "Consent",
      paragraphs: ["[PLACEHOLDER: consent text to be provided by the client]"],
    },
    {
      title: "Chaperones",
      paragraphs: ["Should you require a chaperone, please give us at least 24 hours to arrange."],
    },
  ],
};

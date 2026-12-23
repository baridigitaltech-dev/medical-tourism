export const medicalWhatsAppMessage =
  "Hello, I would like to explore medical treatment options in India. Please guide me through the initial coordination process.";

export const medicalSeo = {
  title: "Explore Treatment Options in India | Bari Digital",
  description:
    "Bari Digital helps international patients explore treatment options in India through organised coordination, hospital quotations, and patient support. The initial conversation is not a medical consultation.",
};

export const specialties = [
  {
    id: "eye-care",
    title: "Eye Care & Vision Correction",
    items: ["LASIK", "SMILE", "PRK", "ICL"],
    body: "For patients exploring elective vision correction and wanting a clear explanation of what a provider would need to review.",
  },
  {
    id: "dental-care",
    title: "Dental Care",
    items: ["Dental Implants", "Full Mouth Rehabilitation", "Crowns and Bridges", "Cosmetic Dentistry"],
    body: "For private-pay dental restoration, including implants and full-mouth work, after a dentist has assessed the case.",
  },
  {
    id: "orthopaedics",
    title: "Orthopaedics",
    items: ["Knee Replacement", "Hip Replacement", "Sports Injury Procedures", "Spine Surgery"],
    body: "For patients exploring joint, sports-injury, or spine procedures. Suitability is decided only by a qualified specialist.",
  },
  {
    id: "cardiology",
    title: "Cardiology",
    items: ["Cardiac Consultations", "Angioplasty", "Bypass Surgery", "Specialist Cardiac Procedures"],
    body: "For specialist cardiac conversations. This page does not assess urgency, diagnosis, or whether travel is safe.",
  },
  {
    id: "fertility",
    title: "Fertility & IVF",
    items: ["Fertility Consultations", "IVF", "Fertility Treatment Coordination"],
    body: "For patients and families exploring fertility consultations and IVF coordination, subject to clinic review and local rules.",
  },
  {
    id: "other-specialities",
    title: "Other Specialities",
    items: ["Oncology", "Urology", "Gynaecology", "Gastroenterology", "Bariatric Surgery"],
    body: "Enquiry topics only. A speciality is discussed further only when a verified provider can review it. Nothing here confirms availability.",
  },
] as const;

export const markets = [
  {
    id: "canada",
    name: "Canada",
    body: "Canada’s publicly funded system covers many medically necessary hospital and physician services for eligible residents. This page is for people exploring private-pay or elective options, such as dental implants, fertility treatment, LASIK, SMILE or ICL, a second opinion, or another self-pay arrangement. Check what your provincial or private plan covers, excludes, and whether approval is needed before you travel.",
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    body: "Patients and families in the UAE can use this page to ask how coordination works, what a hospital quotation should include, and which documents are usually needed. Any cost comparison has to use equivalent inclusions. A lower figure is not assumed.",
  },
  {
    id: "saudi",
    name: "Saudi Arabia",
    body: "Families coordinating care from Saudi Arabia can share the treatment interest and preferred contact method. Hospital review, travel timing, and companion arrangements are confirmed only after a provider responds. This page does not promise a saving or a treatment result.",
  },
  {
    id: "qatar",
    name: "Qatar",
    body: "Patients in Qatar can request an initial coordination conversation about exploring care in India. Quotations, visa steps, and follow-up depend on the hospital and on the patient’s own clinicians. Nothing on this page is a confirmed package.",
  },
] as const;

export const journey = [
  {
    title: "Share Your Requirements",
    body: "You send the treatment area you want to explore and your contact details. Please do not send medical records or a detailed history through this form.",
  },
  {
    title: "Initial Coordination",
    body: "The coordination team reviews the enquiry and tells you what information a provider would need next. This review is administrative. It is not a diagnosis.",
  },
  {
    title: "Hospital & Specialist Coordination",
    body: "Where a verified provider is available and agrees to review the enquiry, we help arrange that specialist review. A partnership is named only after it is formally established.",
  },
  {
    title: "Treatment Estimate",
    body: "If a hospital issues a quotation, we help you read the inclusions, exclusions, and what is still unknown. An estimate is not a confirmed bill.",
  },
  {
    title: "Travel & Treatment Coordination",
    body: "Subject to availability and written agreements, we can help coordinate travel and accommodation questions. Clinical decisions stay with qualified professionals.",
  },
  {
    title: "Follow-up Coordination",
    body: "We help organise follow-up communication and records according to the provider’s agreed protocol. We do not interpret results or recommend further treatment.",
  },
] as const;

export const faqs = [
  {
    question: "Is the initial consultation a medical consultation?",
    answer:
      "No. The initial conversation is with the coordination team. It helps you understand the next administrative step. It is not a consultation with a doctor, and it is not a diagnosis or a treatment recommendation.",
  },
  {
    question: "Are hospital partnerships already confirmed?",
    answer:
      "No hospital or doctor is named on this page. A provider is introduced only after verification and a written agreement. Until then, the page uses placeholders rather than partnership claims.",
  },
  {
    question: "Will you tell me which treatment I need?",
    answer:
      "No. Bari Digital does not diagnose, prescribe, or decide which procedure or doctor is clinically suitable. Those decisions stay with qualified healthcare professionals.",
  },
  {
    question: "Do you publish treatment prices or savings?",
    answer:
      "No. This page does not show prices, discounts, or savings. A figure is useful only when a hospital issues a quotation that states inclusions and exclusions. Planning estimates are not confirmed quotations.",
  },
  {
    question: "I live in Canada. Is this only for private care?",
    answer:
      "Not every Canadian patient needs private healthcare. Eligible residents often receive medically necessary care through provincial or territorial coverage. This page is aimed at private-pay and elective questions, such as dental, fertility, or vision correction, and at people who have checked their own coverage.",
  },
  {
    question: "Can I send medical reports through the form?",
    answer:
      "No. The form asks only for contact details and the speciality you want to explore. If documents are needed later, they should be shared through a secured, consent-based process arranged for that purpose.",
  },
  {
    question: "Do you arrange transplants or organ donation?",
    answer:
      "No. This page does not offer transplant coordination, organ procurement, or any arrangement involving an organ donor.",
  },
  {
    question: "Can you help with travel and accommodation?",
    answer:
      "Travel and accommodation help is subject to availability and to agreements in place at the time. It is not included automatically, and it is not a medical service.",
  },
  {
    question: "How is my information used?",
    answer:
      "Contact details and the speciality you select are used to reply to your enquiry. They are not sold. This site uses analytics and the Meta Pixel, and treatment details are not sent to advertising analytics.",
  },
] as const;

export const specialtyOptions = specialties.map((item) => item.title);

export const countryOptions = ["Canada", "United Arab Emirates", "Saudi Arabia", "Qatar", "Other"] as const;

export const contactMethods = ["WhatsApp", "Email", "Phone call"] as const;

export const timeOptions = [
  "Morning",
  "Afternoon",
  "Evening",
  "Flexible",
] as const;

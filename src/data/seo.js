export const hospitalSeoKeywordList = [
  "Multispeciality Hospital in Kunjirwadi",
  "Best Hospital in Kunjirwadi",
  "Hospital in Kunjirwadi",
  "Best Hospital in Loni Kalbhor",
  "Multispeciality Hospital near Loni Kalbhor",
  "Hospital near Uruli Kanchan",
  "Hospital near me",
  "Multispeciality Hospital near me",
  "Hospital on Pune Solapur Highway",
  "Best Multispeciality Hospital in Pune",
  "24 Hours Hospital near me",
  "Emergency Hospital near me",
  "ICU Hospital near Loni Kalbhor",
  "Accident and Trauma Hospital near me",
  "Cashless Hospital in Kunjirwadi",
  "General Physician in Kunjirwadi",
  "Specialist Doctors in Kunjirwadi",
  "Affordable Hospital near Loni Kalbhor",
  "Health Checkup near me",
  "Morya Plus Hospital Kunjirwadi",
  "कुंजीरवाडी मधील हॉस्पिटल",
  "लोणी काळभोर येथील हॉस्पिटल",
  "उरुळी कांचन मधील हॉस्पिटल",
  "जवळचे हॉस्पिटल",
  "२४ तास उपलब्ध हॉस्पिटल",
  "अपघात उपचार रुग्णालय",
  "हाडांचे डॉक्टर",
  "लहान मुलांचे डॉक्टर",
  "मोरया प्लस हॉस्पिटल",
  "पुणे सोलापूर रोडवरील हॉस्पिटल",
];

export const hospitalSeoKeywords = hospitalSeoKeywordList.join(", ");

export const departmentSeoKeywords = {
  "general-medicine": "General physician near me, MD physician in Kunjirwadi",
  orthopaedics: "Orthopedic doctor near me, bone specialist near Loni Kalbhor",
  cardiology: "Heart specialist near me, cardiologist near Kunjirwadi",
  gynaecology: "Gynecologist near me, maternity hospital near Loni Kalbhor",
  paediatrics: "Child specialist near me, children's hospital near Kunjirwadi",
  "general-surgery": "General surgeon near me, surgical hospital in Kunjirwadi",
  "neurology-neuro-surgery": "Neurologist near me, brain specialist near Loni Kalbhor",
  "urology-nephrology": "Urologist near me, kidney stone treatment near Kunjirwadi",
  gastroenterology: "Gastroenterologist near me, stomach specialist near Loni Kalbhor",
  ent: "ENT specialist near me, ENT doctor in Kunjirwadi",
  dermatology: "Skin specialist near me, dermatologist near Loni Kalbhor",
  "emergency-care": "24/7 emergency hospital, accident hospital on Pune Solapur Road",
  "icu-care": "ICU hospital near me, critical care hospital near Kunjirwadi",
};

export const allDepartmentSeoKeywords = Object.values(departmentSeoKeywords).join(", ");

export function getDepartmentSeoKeywords(slug, fallbackName = "") {
  const targetedKeywords = departmentSeoKeywords[slug];
  const genericKeywords = fallbackName
    ? `${fallbackName} in Kunjirwadi, ${fallbackName} hospital Pune, ${fallbackName} near Pune Solapur Highway, Morya Plus Hospital ${fallbackName}, specialist hospital Kunjirwadi`
    : "";

  return [targetedKeywords, genericKeywords].filter(Boolean).join(", ");
}

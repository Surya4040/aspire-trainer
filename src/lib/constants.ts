export const CONTACT_INFO = {
  brandName: "Aspire Info",
  domain: "https://www.aspireinfoedu.in",
  email: "aspireinfo.edu@gmail.com",
  secondaryEmail: "surya@aspireinfoedu.in",
  notificationRecipients: ["aspireinfo.edu@gmail.com", "surya@aspireinfoedu.in"],
  phoneDisplay: "+91 82209 24040",
  phoneHref: "tel:+918220924040",
  whatsappNumber: "918220924040",
  locationUrl: "https://share.google/K2tk7WqErcGum90bn",
  locationLabel: "Coimbatore, Tamil Nadu, India",
} as const;

export type EnquiryChannel =
  | "college-training"
  | "trainer-services"
  | "app-development"
  | "online-courses"
  | "general";

const WHATSAPP_MESSAGES: Record<EnquiryChannel, string> = {
  "college-training":
    "Hello Aspire Info, we would like to discuss organizing a college-based technical training / workshop program for our students.",
  "trainer-services":
    "Hello Aspire Info, we have a requirement for a technical trainer for our institution/organization. Please share available trainer details.",
  "app-development":
    "Hello Aspire Info, we would like to discuss a website or custom web application development project.",
  "online-courses":
    "Hello Aspire Info, I would like to enquire about enrolling in your online technical courses.",
  general:
    "Hello Aspire Info, we would like to discuss a collaboration with your team.",
};

/**
 * Generates a prefilled WhatsApp inquiry link for a specific Aspire Info service channel.
 */
export function getWhatsAppUrl(channel: EnquiryChannel, customSubject?: string): string {
  const baseMessage = customSubject
    ? `${WHATSAPP_MESSAGES[channel]} (${customSubject})`
    : WHATSAPP_MESSAGES[channel];
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(baseMessage)}`;
}

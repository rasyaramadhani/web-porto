import { FaGithub, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";

const email = "rasyaramadhani136@gmail.com";
const github = "rasyaramadhani";
const instagram = "rasyarm4_";

export const contacts = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    url: "https://wa.me/6285134903600",
    displayText: "Scan QR code",
    icon: FaWhatsapp,
    brandColor: "#25D366",
    type: "QR",
    actionLabel: "Open WhatsApp",
  },
  {
    id: "instagram",
    name: "Instagram",
    url: `https://www.instagram.com/${instagram}/`,
    displayText: `@${instagram}`,
    icon: FaInstagram,
    brandColor: "linear-gradient(35deg, #ffdc80, #f77737 22%, #e1306c 50%, #833ab4 82%, #405de6)",
    type: "QR",
    actionLabel: "Open Instagram",
  },
  {
    id: "email",
    name: "Email",
    url: `mailto:${email}`,
    displayText: email,
    icon: Mail,
    brandColor: "var(--color-champagne)",
    type: "text",
    actionLabel: "Send Email",
    copyLabel: "Copy Email",
    hint: "View email address",
  },
  {
    id: "github",
    name: "GitHub",
    url: `https://github.com/${github}`,
    displayText: github,
    icon: FaGithub,
    brandColor: "var(--color-ivory)",
    type: "text",
    actionLabel: "Visit GitHub",
    copyLabel: "Copy Link",
    hint: "View profile",
  },
];

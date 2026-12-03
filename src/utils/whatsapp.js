import { WHATSAPP_NUMBER } from "../data/siteConfig";

export const buildWhatsAppUrl = (message = "") => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;


export const openWhatsApp = (message) => {
    window.open(buildWhatsAppUrl(message), "_blank", "noopener, noreferrer");
}
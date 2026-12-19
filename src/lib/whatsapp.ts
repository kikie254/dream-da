import { WHATSAPP_NUMBER } from './constants';
const base = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export const vehicleWhatsAppUrl = (vehicleName: string) => base(`Hello DreamDaze, I would like to enquire about hiring ${vehicleName}. Please share availability, rates and booking requirements.`);
export const tourWhatsAppUrl = (tourName: string) => base(`Hello DreamDaze, I would like to plan a trip: ${tourName}. Please share available options, itinerary details and a quotation.`);
export const generalWhatsAppUrl = () => base('Hello DreamDaze, I found your website and would like help arranging car hire or a trip. Please assist me with the available options.');
export const serviceWhatsAppUrl = (service: string) => base(`Hello DreamDaze, I am enquiring about ${service}. Please share the available options, requirements and pricing.`);